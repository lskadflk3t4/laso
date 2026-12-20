#!/usr/bin/env python3
"""Write plain-language introductions (lesson.simple) into chapters.
Usage: python3 tools/add_simple.py <file.json>   with {"<doc id>": [{"fr","en","de"}, ...], ...}
Only lesson.simple is touched; then run tools/build.py."""
import json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
data = json.load(open(sys.argv[1], encoding="utf-8"))
for doc, paras in data.items():
    p = os.path.join(ROOT, "content", "docs", doc + ".json")
    d = json.load(open(p, encoding="utf-8"))
    d["lesson"]["simple"] = paras
    json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("simple →", doc, len(paras))
