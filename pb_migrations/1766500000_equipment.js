/// <reference path="../pb_data/types.d.ts" />
// Equipment for shoots: the equipment list (managers keep it), saved kits, the history of each item,
// and tasks.gear (the packing list, check-out and check-in of each scheduled stage).
// tasks.gear is only written by the server (POST /api/pc/gear). Errors are logged.
migrate((app) => {
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  const auth = "@request.auth.id != \"\""
  try {
    const c = app.findCollectionByNameOrId("tasks")
    if (!c.fields.getByName("gear")) { c.fields.add(new JSONField({ name: "gear", maxSize: 200000 })); app.save(c) }
  } catch (err) { console.log("tasks.gear failed: " + err) }
  try { app.findCollectionByNameOrId("equipment") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_equipment001", "name": "equipment", "type": "base",
        "listRule": auth, "viewRule": auth, "createRule": mgr, "updateRule": mgr, "deleteRule": mgr,
        "fields": [
          { "name": "name", "type": "text", "max": 80, "required": true },
          { "name": "category", "type": "select", "values": ["camera", "lens", "light", "audio", "stand", "power", "props", "other"], "maxSelect": 1 },
          { "name": "qty", "type": "number", "min": 1, "max": 999, "onlyInt": true, "required": true },
          { "name": "code", "type": "text", "max": 40 },
          { "name": "note", "type": "text", "max": 300 },
          { "name": "repair", "type": "number", "min": 0, "max": 999, "onlyInt": true },
          { "name": "lost", "type": "number", "min": 0, "max": 999, "onlyInt": true },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ] }], false)
    } catch (err) { console.log("equipment failed: " + err) }
  }
  try { app.findCollectionByNameOrId("gear_kits") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_gearkits0001", "name": "gear_kits", "type": "base",
        "listRule": auth, "viewRule": auth, "createRule": mgr, "updateRule": mgr, "deleteRule": mgr,
        "fields": [
          { "name": "name", "type": "text", "max": 80, "required": true },
          { "name": "items", "type": "json", "maxSize": 20000 },
          { "name": "extras", "type": "json", "maxSize": 20000 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false }
        ] }], false)
    } catch (err) { console.log("gear_kits failed: " + err) }
  }
  try { app.findCollectionByNameOrId("gear_log") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_gearlog00001", "name": "gear_log", "type": "base",
        "listRule": auth, "viewRule": auth, "createRule": null, "updateRule": null, "deleteRule": null,
        "fields": [
          { "name": "equipment", "type": "relation", "collectionId": "pc_equipment001", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "task", "type": "relation", "collectionId": "pc_tasks0000001", "maxSelect": 1, "cascadeDelete": false },
          { "name": "title", "type": "text", "max": 200 },
          { "name": "user", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "action", "type": "select", "values": ["out", "in", "missing", "damaged", "fixed", "found", "repair", "lost"], "maxSelect": 1 },
          { "name": "qty", "type": "number", "min": 0, "max": 999, "onlyInt": true },
          { "name": "note", "type": "text", "max": 300 },
          { "name": "at", "type": "text", "max": 16 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false }
        ],
        "indexes": ["CREATE INDEX idx_gearlog_eq ON gear_log (equipment)"] }], false)
    } catch (err) { console.log("gear_log failed: " + err) }
  }
}, (app) => {})
