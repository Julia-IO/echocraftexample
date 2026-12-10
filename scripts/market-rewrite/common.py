"""Shared helpers for the market-rewrite workflow (stdlib only, Python 3.9+).

- parse_article(): reads a blog article file into a small element tree
- skeleton(): the structural contract (tags, attributes, order); text is excluded
- BlackIce: minimal MCP (streamable HTTP) client used for deterministic validation
"""
import json
import os
import urllib.error
import urllib.request
from html.parser import HTMLParser

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
CONFIG_PATH = os.path.join(ROOT, ".github", "market-rewrite.config.json")
MCP_CONFIG_PATH = os.path.join(ROOT, ".github", "mcp", "black-ice.json")
WORK_ROOT = os.path.join(ROOT, "market-rewrite-work")

VOID_TAGS = {"meta", "br", "img", "link", "hr", "input", "source"}
# Attributes allowed to differ between the English source and a market version
MUTABLE_ATTRS = {("html", "lang")}


def load_config():
    with open(CONFIG_PATH, encoding="utf-8") as f:
        return json.load(f)


def market(config, locale):
    for m in config["markets"]:
        if m["locale"].lower() == locale.lower():
            return m
    raise SystemExit("Unknown market %r (not in %s)" % (locale, CONFIG_PATH))


def target_path(config, locale, slug):
    return config["targetPathTemplate"].format(locale=locale, slug=slug)


def work_dir(slug, locale):
    return os.path.join(WORK_ROOT, slug, locale)


def set_output(name, value):
    path = os.environ.get("GITHUB_OUTPUT")
    line = "%s=%s\n" % (name, value)
    if path:
        with open(path, "a", encoding="utf-8") as f:
            f.write(line)
    else:
        print("[output] " + line.strip())


# ---------- HTML structure ----------

class _TreeBuilder(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = {"tag": "#root", "attrs": {}, "children": [], "text": ""}
        self.stack = [self.root]

    def handle_starttag(self, tag, attrs):
        node = {"tag": tag, "attrs": dict(attrs), "children": [], "text": ""}
        self.stack[-1]["children"].append(node)
        if tag not in VOID_TAGS:
            self.stack.append(node)

    def handle_startendtag(self, tag, attrs):
        self.stack[-1]["children"].append({"tag": tag, "attrs": dict(attrs), "children": [], "text": ""})

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, 0, -1):
            if self.stack[i]["tag"] == tag:
                del self.stack[i:]
                return

    def handle_data(self, data):
        self.stack[-1]["text"] += data


def parse_article(html):
    b = _TreeBuilder()
    b.feed(html)
    b.close()
    return b.root


def find(node, tag):
    if node["tag"] == tag:
        return node
    for c in node["children"]:
        r = find(c, tag)
        if r:
            return r
    return None


def text_of(node):
    return (node["text"] + "".join(text_of(c) for c in node["children"])).strip()


def skeleton(tree):
    """Document-order list of elements: path, tag, fixed attributes, and whether it carries text."""
    out = []

    def walk(node, path):
        counts = {}
        for c in node["children"]:
            counts[c["tag"]] = counts.get(c["tag"], 0) + 1
            p = "%s>%s[%d]" % (path, c["tag"], counts[c["tag"]]) if path else "%s[%d]" % (c["tag"], counts[c["tag"]])
            attrs = {k: v for k, v in sorted(c["attrs"].items()) if (c["tag"], k) not in MUTABLE_ATTRS}
            out.append({"path": p, "tag": c["tag"], "attrs": attrs, "hasText": bool(c["text"].strip())})
            walk(c, p)

    walk(tree, "")
    return out


def visible_text(tree):
    """Text a reader or search engine sees: the <title> plus everything inside <article>."""
    parts = []
    t = find(tree, "title")
    if t:
        parts.append(text_of(t))

    def walk(node):
        if node["text"].strip():
            parts.append(node["text"].strip())
        for c in node["children"]:
            walk(c)

    a = find(tree, "article")
    if a:
        walk(a)
    return "\n".join(parts)


# ---------- Black Ice MCP client ----------

class BlackIce:
    def __init__(self):
        key = os.environ.get("BLACK_ICE_API_KEY")
        if not key:
            raise SystemExit("BLACK_ICE_API_KEY is not set")
        with open(MCP_CONFIG_PATH, encoding="utf-8") as f:
            server = json.load(f)["mcpServers"]["black-ice"]
        self.url = server["url"]
        self.headers = {k: v.replace("${BLACK_ICE_API_KEY}", key) for k, v in server.get("headers", {}).items()}
        self.session = None
        self.protocol = "2025-06-18"
        self._id = 0
        self._initialize()

    def _post(self, payload):
        # A named User-Agent is required: Black Ice's Cloudflare blocks Python's default one (error 1010)
        headers = {"Content-Type": "application/json", "Accept": "application/json, text/event-stream",
                   "User-Agent": "echocraft-market-rewrite-validator/1.0"}
        headers.update(self.headers)
        if self.session:
            headers["Mcp-Session-Id"] = self.session
            headers["MCP-Protocol-Version"] = self.protocol
        req = urllib.request.Request(self.url, data=json.dumps(payload).encode("utf-8"), headers=headers, method="POST")
        try:
            resp = urllib.request.urlopen(req, timeout=60)
        except urllib.error.HTTPError as e:
            raise RuntimeError("Black Ice HTTP %s: %s" % (e.code, e.read()[:300].decode("utf-8", "replace")))
        with resp:
            sid = resp.headers.get("Mcp-Session-Id")
            if sid:
                self.session = sid
            body = resp.read().decode("utf-8")
            ctype = resp.headers.get("Content-Type", "")
        if "id" not in payload or not body.strip():
            return None
        if "text/event-stream" in ctype:
            for line in body.splitlines():
                if line.startswith("data:"):
                    msg = json.loads(line[5:].strip())
                    if msg.get("id") == payload["id"]:
                        return msg
            raise RuntimeError("No response for request %s in event stream" % payload["id"])
        return json.loads(body)

    def _rpc(self, method, params):
        self._id += 1
        msg = self._post({"jsonrpc": "2.0", "id": self._id, "method": method, "params": params})
        if "error" in msg:
            raise RuntimeError("Black Ice %s failed: %s" % (method, msg["error"]))
        return msg["result"]

    def _initialize(self):
        res = self._rpc("initialize", {
            "protocolVersion": self.protocol,
            "capabilities": {},
            "clientInfo": {"name": "market-rewrite-validator", "version": "1.0"},
        })
        self.protocol = res.get("protocolVersion", self.protocol)
        self._post({"jsonrpc": "2.0", "method": "notifications/initialized"})

    def call(self, tool, **args):
        res = self._rpc("tools/call", {"name": tool, "arguments": args})
        text = "".join(c.get("text", "") for c in res.get("content", []) if c.get("type") == "text")
        if res.get("isError"):
            raise RuntimeError("Black Ice %s error: %s" % (tool, text))
        try:
            return json.loads(text)
        except ValueError:
            return text
