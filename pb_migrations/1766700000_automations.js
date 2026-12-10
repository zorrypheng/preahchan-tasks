/// <reference path="../pb_data/types.d.ts" />
// Automations ("when Editing finishes, create a Caption task for the copywriter"), tasks.auto_src (which rule and
// task created a task), and PocketBase's own weekly full backup (only set when no backup schedule exists yet).
// Errors are logged.
migrate((app) => {
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  try {
    const c = app.findCollectionByNameOrId("tasks")
    if (!c.fields.getByName("auto_src")) { c.fields.add(new TextField({ name: "auto_src", max: 40 })); app.save(c) }
  } catch (err) { console.log("tasks.auto_src failed: " + err) }
  try { app.findCollectionByNameOrId("automations") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_automation01", "name": "automations", "type": "base",
        "listRule": mgr, "viewRule": mgr, "createRule": mgr, "updateRule": mgr, "deleteRule": mgr,
        "fields": [
          { "name": "name", "type": "text", "max": 100 },
          { "name": "active", "type": "bool" },
          { "name": "when", "type": "select", "values": ["stage", "created", "done"], "maxSelect": 1, "required": true },
          { "name": "stage", "type": "relation", "collectionId": "pc_statuses0001", "maxSelect": 1, "cascadeDelete": false },
          { "name": "ttype", "type": "relation", "collectionId": "pc_tasktypes001", "maxSelect": 1, "cascadeDelete": false },
          { "name": "client", "type": "relation", "collectionId": "pc_clients00001", "maxSelect": 1, "cascadeDelete": false },
          { "name": "do", "type": "select", "values": ["task", "notify"], "maxSelect": 1, "required": true },
          { "name": "title", "type": "text", "max": 200 },
          { "name": "who", "type": "select", "values": ["user", "creator", "finisher", "assignee"], "maxSelect": 1 },
          { "name": "user", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "new_type", "type": "relation", "collectionId": "pc_tasktypes001", "maxSelect": 1, "cascadeDelete": false },
          { "name": "due_days", "type": "number", "min": 0, "max": 365, "onlyInt": true },
          { "name": "est", "type": "number", "min": 0, "max": 99 },
          { "name": "prio", "type": "select", "values": ["low", "normal", "high"], "maxSelect": 1 },
          { "name": "note", "type": "text", "max": 1000 },
          { "name": "notify", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 20, "cascadeDelete": false },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "runs", "type": "number", "min": 0, "onlyInt": true },
          { "name": "last_at", "type": "text", "max": 16 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ] }], false)
    } catch (err) { console.log("automations failed: " + err) }
  }
  // Full backup every Sunday 03:00 Cambodia time (Saturday 20:00 UTC; PocketBase runs this on the server clock), keep 6
  try {
    const s = app.settings()
    if (!s.backups.cron) { s.backups.cron = "0 20 * * 6"; s.backups.cronMaxKeep = 6; app.save(s) }
  } catch (err) { console.log("backup schedule failed: " + err) }
}, (app) => {})
