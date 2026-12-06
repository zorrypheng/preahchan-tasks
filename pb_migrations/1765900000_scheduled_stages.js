/// <reference path="../pb_data/types.d.ts" />
// Scheduled stages (e.g. Shooting): statuses.scheduled, the date/time/place per task in tasks.sched,
// and app_settings (admin only) for the connected Telegram group. Shooting is ticked. Errors are logged.
migrate((app) => {
  try { const c = app.findCollectionByNameOrId("statuses"); if (!c.fields.getByName("scheduled")) { c.fields.add(new BoolField({ name: "scheduled" })); app.save(c) } } catch (err) { console.log("scheduled stage migration failed: " + err) }
  try { const c = app.findCollectionByNameOrId("tasks"); if (!c.fields.getByName("sched")) { c.fields.add(new JSONField({ name: "sched", maxSize: 20000 })); app.save(c) } } catch (err) { console.log("task schedule migration failed: " + err) }
  try { app.findCollectionByNameOrId("app_settings") } catch (e) { try { app.importCollections([{"id": "pc_appsettings1", "name": "app_settings", "type": "base", "listRule": "@request.auth.role = \"admin\"", "viewRule": "@request.auth.role = \"admin\"", "createRule": "@request.auth.role = \"admin\"", "updateRule": "@request.auth.role = \"admin\"", "deleteRule": "@request.auth.role = \"admin\"", "fields": [{"name": "key", "type": "text", "required": true, "max": 60}, {"name": "value", "type": "json", "maxSize": 20000}, {"name": "created", "type": "autodate", "onCreate": true, "onUpdate": false}, {"name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true}], "indexes": ["CREATE UNIQUE INDEX idx_app_settings_key ON app_settings (key)"]}], false) } catch (err) { console.log("app settings migration failed: " + err) } }
  try { app.findRecordsByFilter("statuses", "name = 'Shooting' && scheduled = false", "", 10, 0).forEach((s) => { s.set("scheduled", true); app.save(s) }) } catch (err) {}
}, (app) => {})
