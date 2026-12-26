#!/usr/bin/env python3
"""Daily Fable generation via Gemini. Requires GEMINI_API_KEY secret.
Idempotent: if today's story exists, do nothing. Validates schema before writing."""
import json, os, sys, urllib.request, datetime, pathlib
ROOT=pathlib.Path(__file__).resolve().parent.parent
KEY=os.environ.get("GEMINI_API_KEY","")
MODEL=os.environ.get("GEMINI_MODEL","gemini-3.5-flash-lite")
today=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8))).date().isoformat()
data=json.loads((ROOT/"data/stories.json").read_text())
if data["stories"] and data["stories"][0].get("date")==today:
    print("already generated",today); sys.exit(0)
if not KEY:
    print("::error::Missing GEMINI_API_KEY secret"); sys.exit(1)
used=[s.get("i18n",{}).get("zh",{}).get("reveal",{}).get("concept","") for s in data["stories"]]
spec=(ROOT/"BOT_SPEC.md").read_text() if (ROOT/"BOT_SPEC.md").exists() else ""
prompt=f"""Follow BOT_SPEC exactly. Output ONLY one JSON story object, no markdown.
Date={today}, issue={max([s.get('issue',0) for s in data['stories']],default=0)+1}
Avoid concepts: {used}
BOT_SPEC:\n{spec[:12000]}"""
body=json.dumps({"contents":[{"parts":[{"text":prompt}]}],"generationConfig":{"responseMimeType":"application/json","temperature":0.8}}).encode()
req=urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",data=body,headers={"Content-Type":"application/json","x-goog-api-key":KEY})
with urllib.request.urlopen(req,timeout=180) as r: resp=json.load(r)
text=resp["candidates"][0]["content"]["parts"][0]["text"]
story=json.loads(text)
# validate
for lang in ("zh","en","ja"):
    i=story["i18n"][lang]
    for f in ("title","subtitle","hook","story","guess","quiz","reveal"): assert i.get(f), (lang,f)
    assert len(i["guess"]["options"])==3 and len(i["quiz"]["options"])==3
assert story["difficulty"] in ("intro","advanced")
story["date"]=today
data["stories"].insert(0,story)
(ROOT/"data/stories.json").write_text(json.dumps(data,ensure_ascii=False,indent=2)+"\n")
print("generated",today,story["i18n"]["zh"]["reveal"]["concept"])
