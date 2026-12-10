"""Prepare one article x market: work dir, structural skeleton, rendered prompt.

Usage: prepare.py <slug> <locale> [--fix]
--fix renders the fix-up prompt (used after a failed validation).
Writes the prompt to GITHUB_OUTPUT as 'prompt'.
"""
import json
import os
import sys
import uuid

from common import ROOT, load_config, market, parse_article, skeleton, target_path, work_dir


def main():
    slug, locale = sys.argv[1], sys.argv[2]
    fix = "--fix" in sys.argv
    cfg = load_config()
    m = market(cfg, locale)
    wd = work_dir(slug, locale)
    os.makedirs(wd, exist_ok=True)

    source = os.path.join(cfg["sourceDir"], slug + ".html")
    with open(os.path.join(ROOT, source), encoding="utf-8") as f:
        skel = skeleton(parse_article(f.read()))
    with open(os.path.join(wd, "skeleton.json"), "w", encoding="utf-8") as f:
        json.dump(skel, f, indent=2, ensure_ascii=False)

    name = "market-rewrite-fix.md" if fix else "market-rewrite.md"
    with open(os.path.join(ROOT, ".github", "prompts", name), encoding="utf-8") as f:
        prompt = f.read()
    values = {
        "SLUG": slug,
        "LOCALE": m["locale"],
        "BLACK_ICE_LOCALE": m["blackIceLocale"],
        "MARKET_NAME": m["name"],
        "SOURCE_PATH": source,
        "OUTPUT_PATH": target_path(cfg, m["locale"], slug),
        "WORK_DIR": os.path.relpath(wd, ROOT),
    }
    for k, v in values.items():
        prompt = prompt.replace("{{%s}}" % k, v)

    out = os.environ.get("GITHUB_OUTPUT")
    if out:
        delim = "PROMPT_" + uuid.uuid4().hex
        with open(out, "a", encoding="utf-8") as f:
            f.write("prompt<<%s\n%s\n%s\n" % (delim, prompt, delim))
    else:
        print(prompt)


if __name__ == "__main__":
    main()
