/// <reference path="../pb_data/types.d.ts" />
// Work logs: the work day can be corrected (the server checks the allowed range in main.pb.js). Errors are logged.
migrate((app) => {
  try {
    const c = app.findCollectionByNameOrId("work_logs")
    const r = c.updateRule || ""
    if (r.indexOf(" && @request.body.day:isset = false") >= 0) { c.updateRule = r.replace(" && @request.body.day:isset = false", ""); app.save(c) }
  } catch (err) { console.log("log day edit migration failed: " + err) }
}, (app) => {})
