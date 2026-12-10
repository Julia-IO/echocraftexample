"""Decide which English articles x markets to rewrite.

push:              English articles ADDED between BEFORE and AFTER (plus MODIFIED if
                   config.includeModified). Markets that already have a file are skipped
                   (config.skipExistingOnPush), so hand-made versions are never overwritten.
workflow_dispatch: INPUT_BLOCKS (comma-separated slugs or paths, required) x INPUT_MARKETS
                   (comma-separated locales, empty = all). Existing market files ARE rewritten,
                   unless INPUT_SKIP_EXISTING=true (set by the automatic hand-over from a push).

Outputs (GITHUB_OUTPUT): matrix, slugs, has_work
"""
import json
import os
import re
import subprocess

from common import ROOT, load_config, set_output, target_path

ZERO = "0" * 40


def git(*args):
    return subprocess.check_output(["git"] + list(args), cwd=ROOT, text=True)


def slug_of(path):
    m = re.search(r"([^/]+)\.html$", path.strip())
    return m.group(1) if m else None


def main():
    cfg = load_config()
    event = os.environ.get("EVENT_NAME", "push")
    markets = cfg["markets"]
    skip_existing = False

    if event == "workflow_dispatch":
        raw = [b for b in re.split(r"[,\s]+", os.environ.get("INPUT_BLOCKS", "")) if b]
        if not raw:
            raise SystemExit("workflow_dispatch needs the 'blocks' input (article slugs, comma-separated)")
        slugs = [slug_of(b) if b.endswith(".html") else b for b in raw]
        skip_existing = os.environ.get("INPUT_SKIP_EXISTING", "").lower() == "true"
        wanted = [m.strip().lower() for m in os.environ.get("INPUT_MARKETS", "").split(",") if m.strip()]
        if wanted:
            markets = [m for m in markets if m["locale"].lower() in wanted]
            if len(markets) != len(wanted):
                raise SystemExit("Unknown market in %r; configured: %s" % (wanted, [m["locale"] for m in cfg["markets"]]))
    else:
        before, after = os.environ.get("BEFORE", ""), os.environ.get("AFTER", "HEAD")
        if not before or before == ZERO:
            before = after + "~1"
        statuses = "AM" if cfg.get("includeModified") else "A"
        out = git("diff", "--name-status", "--no-renames", "--diff-filter=" + statuses, before, after, "--", cfg["sourceDir"])
        slugs = [slug_of(line.split("\t")[-1]) for line in out.splitlines() if line.strip().endswith(".html")]
        skip_existing = cfg.get("skipExistingOnPush", True)

    include, skipped = [], []
    for slug in sorted(set(s for s in slugs if s)):
        if not os.path.exists(os.path.join(ROOT, cfg["sourceDir"], slug + ".html")):
            raise SystemExit("English source not found for %r" % slug)
        for m in markets:
            if skip_existing and os.path.exists(os.path.join(ROOT, target_path(cfg, m["locale"], slug))):
                skipped.append("%s/%s" % (m["locale"], slug))
                continue
            include.append({"slug": slug, "locale": m["locale"], "blackIceLocale": m["blackIceLocale"]})

    if skipped:
        print("Skipped (market file already exists): " + ", ".join(skipped))
    print("Work: " + (", ".join("%s/%s" % (i["locale"], i["slug"]) for i in include) or "none"))
    set_output("matrix", json.dumps({"include": include}))
    set_output("slugs", json.dumps(sorted(set(i["slug"] for i in include))))
    set_output("has_work", "true" if include else "false")


if __name__ == "__main__":
    main()
