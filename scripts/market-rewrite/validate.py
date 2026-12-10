"""Validate one market version of an article. Deterministic: no model involved.

Usage: validate.py <slug> <locale> [--offline]
--offline skips the Black Ice checks (local testing only).

Checks (any failure fails the market):
  structure     same elements, order and fixed attributes as the English source; no emptied text
  slug          same filename and data-slug; <html lang> is the market locale
  reports       intent-map.json, seo.json and report.json exist and parse
  availability  no plan/feature/add-on that Black Ice marks not_available for the market
  terminology   Black Ice validate_translation reports no forbidden variants
  leftovers     no source-market reference listed in the intent map is still in the text
Writes <work dir>/validation.json and GITHUB_OUTPUT passed=true|false. Exit code is 0 unless --strict.
"""
import json
import os
import re
import sys

from common import (ROOT, BlackIce, find, load_config, market, parse_article, set_output,
                    skeleton, target_path, visible_text, work_dir)


def contains(text, phrase):
    phrase = phrase.strip()
    if not phrase:
        return False
    if re.fullmatch(r"[\x00-\x7f]+", phrase):
        return re.search(r"(?<![\w])%s(?![\w])" % re.escape(phrase), text, re.IGNORECASE) is not None
    return phrase.lower() in text.lower()


def load_json(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def main():
    slug, locale = sys.argv[1], sys.argv[2]
    offline = "--offline" in sys.argv
    cfg = load_config()
    m = market(cfg, locale)
    wd = work_dir(slug, locale)
    os.makedirs(wd, exist_ok=True)
    checks, warnings = [], []

    def check(name, problems):
        checks.append({"name": name, "passed": not problems, "problems": problems})

    src_path = os.path.join(ROOT, cfg["sourceDir"], slug + ".html")
    out_rel = target_path(cfg, m["locale"], slug)
    out_path = os.path.join(ROOT, out_rel)
    with open(src_path, encoding="utf-8") as f:
        src = parse_article(f.read())

    if not os.path.exists(out_path):
        check("structure", ["Output file %s was not written" % out_rel])
        return finish(wd, checks, warnings)
    with open(out_path, encoding="utf-8") as f:
        out = parse_article(f.read())

    # structure
    a, b = skeleton(src), skeleton(out)
    problems = []
    for i in range(max(len(a), len(b))):
        x = a[i] if i < len(a) else None
        y = b[i] if i < len(b) else None
        if x is None:
            problems.append("Extra element %s" % y["path"])
        elif y is None:
            problems.append("Missing element %s" % x["path"])
        elif (x["path"], x["attrs"]) != (y["path"], y["attrs"]):
            problems.append("Expected %s %s, found %s %s" % (x["path"], x["attrs"], y["path"], y["attrs"]))
        elif x["hasText"] and not y["hasText"]:
            problems.append("Text removed from %s" % x["path"])
        if len(problems) >= 10:
            problems.append("(stopping after 10 differences)")
            break
    check("structure", problems)

    # slug / lang
    problems = []
    art_src, art_out = find(src, "article"), find(out, "article")
    if art_out is None or art_out["attrs"].get("data-slug") != art_src["attrs"].get("data-slug"):
        problems.append("data-slug must stay %r" % art_src["attrs"].get("data-slug"))
    html = find(out, "html")
    if html is None or html["attrs"].get("lang") != m["locale"]:
        problems.append("<html lang> must be %r" % m["locale"])
    check("slug", problems)

    # reports written by the model
    reports, problems = {}, []
    for name in ("intent-map.json", "seo.json", "report.json"):
        p = os.path.join(wd, name)
        try:
            reports[name] = load_json(p)
        except (OSError, ValueError) as e:
            problems.append("%s missing or invalid: %s" % (name, e))
    check("reports", problems)

    text = visible_text(out)

    # leftover source-market references
    problems = []
    for sec in (reports.get("intent-map.json") or {}).get("sections", []):
        for ref in sec.get("sourceMarketReferences", []):
            if ref.get("keep"):
                continue
            if contains(text, ref.get("text", "")):
                problems.append("Source-market reference still present: %r" % ref.get("text"))
    check("leftovers", problems)

    if offline:
        warnings.append("Black Ice checks skipped (--offline)")
        return finish(wd, checks, warnings)

    bi = BlackIce()

    # availability: scan the text for every not_available concept, plus every concept the model says it used
    problems = []
    concepts = bi.call("list_concepts", locale=m["blackIceLocale"])
    unavailable = [c for c in concepts if c.get("availability") == "not_available"]
    for c in unavailable:
        for name in {c.get("conceptName") or "", c.get("term") or ""}:
            if name and contains(text, name):
                problems.append("%s (%s, %s) is not available in %s but the text mentions %r"
                                % (c["conceptName"], c["className"], c["conceptId"], m["locale"], name))
    for used in (reports.get("report.json") or {}).get("conceptsUsed", []):
        ref = used.get("conceptId") or used.get("sourceName")
        if not ref:
            continue
        try:
            r = bi.call("check_market_availability", concept=ref, locale=m["blackIceLocale"])
        except RuntimeError as e:
            warnings.append("Could not check availability of %r: %s" % (ref, e))
            continue
        if isinstance(r, dict) and r.get("availability") not in (None, "available"):
            problems.append("%s is %s in %s (reported as used)" % (r.get("conceptName", ref), r.get("availability"), m["locale"]))
    check("availability", sorted(set(problems)))

    # terminology
    problems = []
    res = bi.call("validate_translation", text=text, locale=m["blackIceLocale"])
    for flag in (res.get("flags", []) if isinstance(res, dict) else []):
        line = "%s: %s" % (flag.get("severity"), json.dumps(flag, ensure_ascii=False))
        if flag.get("severity") == "forbidden":
            problems.append(line)
        else:
            warnings.append(line)
    check("terminology", problems)

    return finish(wd, checks, warnings)


def finish(wd, checks, warnings):
    passed = all(c["passed"] for c in checks)
    with open(os.path.join(wd, "validation.json"), "w", encoding="utf-8") as f:
        json.dump({"passed": passed, "checks": checks, "warnings": warnings}, f, indent=2, ensure_ascii=False)
    for c in checks:
        print("%s %s" % ("PASS" if c["passed"] else "FAIL", c["name"]))
        for p in c["problems"]:
            print("     - " + p)
    for w in warnings:
        print("WARN " + w)
    set_output("passed", "true" if passed else "false")
    if "--strict" in sys.argv and not passed:
        sys.exit(1)


if __name__ == "__main__":
    main()
