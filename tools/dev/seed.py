"""Test users for every role + sample data in the local test copy (tools/dev/dev.sh seed [big]).
Users: adm1 admin, mgr1 manager, asst1 assistant, sup1 supervisor (of staffa), staffa and staffb staff.
Their password is made up at random and saved in tools/dev/.pb/users.json. "big" adds about 400 tasks,
6000 work logs and 1500 comments, roughly a 10-person team over 6 months, to test speed."""
import json, os, sys, random, secrets, datetime, urllib.request, urllib.error, concurrent.futures as cf
D, PORT = sys.argv[1], sys.argv[2]
BIG = len(sys.argv) > 3 and sys.argv[3] == "big"
B = f"http://127.0.0.1:{PORT}"
sec = json.load(open(os.path.join(D, "secret.json")))
def call(method, path, body=None, tok=None):
    req = urllib.request.Request(B + path, method=method, data=json.dumps(body).encode() if body is not None else None,
                                 headers={"content-type": "application/json", **({"Authorization": tok} if tok else {})})
    try: return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e: return {"error": e.code, "body": e.read().decode()[:300]}
T = call("POST", "/api/collections/_superusers/auth-with-password", {"identity": sec["su"], "password": sec["pw"]})["token"]
up = os.path.join(D, "users.json")
users = json.load(open(up)) if os.path.exists(up) else {"password": "Test-" + secrets.token_urlsafe(9), "ids": {}}
PW = users["password"]
def find(coll, flt):
    r = call("GET", f"/api/collections/{coll}/records?perPage=1&filter=" + urllib.parse.quote(flt), tok=T)
    return (r.get("items") or [None])[0]
import urllib.parse
for name, role in [("adm1", "admin"), ("mgr1", "manager"), ("asst1", "assistant"), ("sup1", "supervisor"), ("staffa", "staff"), ("staffb", "staff")]:
    u = find("users", f"username='{name}'")
    if not u:
        u = call("POST", "/api/collections/users/records", {"username": name, "email": f"{name}@test.local", "password": PW, "passwordConfirm": PW,
                 "name": name, "role": role, "active": True, "kpi": 10}, T)
    users["ids"][name] = u["id"]
call("PATCH", f"/api/collections/users/records/{users['ids']['staffa']}", {"supervisors": [users["ids"]["sup1"]]}, T)
json.dump(users, open(up, "w"), indent=1)
ids = users["ids"]
sts = sorted(call("GET", "/api/collections/statuses/records?perPage=100", tok=T)["items"], key=lambda s: s.get("sort", 0))
types = [t for t in call("GET", "/api/collections/task_types/records?perPage=100", tok=T)["items"] if len(t.get("statuses") or []) >= 5]
tt = types[0] if types else None
cl = find("clients", "name='Test Cafe'") or call("POST", "/api/collections/clients/records", {"name": "Test Cafe", "created_by": ids["mgr1"]}, T)
def task(title, who, stage, extra=None):
    d = {"title": title, "assignee": who, "creator": ids["mgr1"], "client": cl["id"], "type": tt["id"] if tt else "", "stage": stage,
         "status": "doing", "due": (datetime.date.today() + datetime.timedelta(days=7)).isoformat(), "priority": "normal"}
    d.update(extra or {}); return call("POST", "/api/collections/tasks/records", d, T)
if tt and not find("tasks", "title~'Sample'"):
    flow = [s for s in sts if s["id"] in tt["statuses"] and not s.get("done")]
    plan = {s["id"]: random.choice([ids["staffa"], ids["staffb"], ids["asst1"]]) for s in flow}
    for i, who in enumerate(["staffa", "staffb", "asst1", "sup1"]):
        task(f"Sample video {i+1}", ids[who], flow[0]["id"], {"plan": plan})
    rv = [s for s in flow if s.get("review")]
    if rv: task("Sample on client approval", ids["staffa"], rv[0]["id"], {"plan": plan})
if BIG:
    stg = [s["id"] for s in sts if not s.get("done")]; ppl = list(ids.values())
    with cf.ThreadPoolExecutor(8) as ex:
        tids = [r["id"] for r in ex.map(lambda i: task(f"Load test task {i}", random.choice(ppl), random.choice(stg), {"desc": "Some description text " * 5}), range(400)) if "id" in r]
        def log(i):
            d = (datetime.date.today() - datetime.timedelta(days=random.randint(0, 190))).isoformat()
            call("POST", "/api/collections/work_logs/records", {"task": random.choice(tids), "stage": random.choice(stg), "user": random.choice(ppl), "by": ids["mgr1"],
                 "hours": random.choice([0.5, 1, 2, 3]), "day": d, "at": d + "T10:00", "title": "Load test log"}, T)
        list(ex.map(log, range(6000)))
        list(ex.map(lambda i: call("POST", "/api/collections/comments/records", {"task": random.choice(tids), "author": random.choice(ppl), "text": "A comment about the work " * 2}, T), range(1500)))
print("Test users (password in tools/dev/.pb/users.json):", ", ".join(ids))
