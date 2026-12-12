/// <reference path="../pb_data/types.d.ts" />
// Creative hub: saved references (refs: inspiration cards and tutorial links), who watched which tutorial (ref_done),
// and references pinned to a task as its moodboard (task_refs). Errors are logged.
// A tutorial suggested by someone who is not admin/manager stays hidden from others until approved (ok);
// main.pb.js keeps ok, pick and req_pos for admin/manager only.
migrate((app) => {
  const ed = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\")"
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  const seen = "task.assignee = @request.auth.id || task.plan ~ @request.auth.id || task.helpers.id ?= @request.auth.id || task.creator = @request.auth.id || " + mgr +
    " || (@request.auth.role = \"supervisor\" && task.assignee.supervisors.id ?= @request.auth.id)"
  try { app.findCollectionByNameOrId("refs") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_refs00000001", "name": "refs", "type": "base",
        "listRule": "@request.auth.id != \"\" && (ok = true || by = @request.auth.id || " + ed + ")",
        "viewRule": "@request.auth.id != \"\" && (ok = true || by = @request.auth.id || " + ed + ")",
        "createRule": "@request.auth.id != \"\" && by = @request.auth.id",
        "updateRule": "by = @request.auth.id || " + ed, "deleteRule": "by = @request.auth.id || " + ed,
        "fields": [
          { "name": "kind", "type": "select", "values": ["inspo", "learn"], "maxSelect": 1, "required": true },
          { "name": "type", "type": "select", "values": ["video", "graphic", "design", "photo", "copy", "other"], "maxSelect": 1 },
          { "name": "title", "type": "text", "max": 200 },
          { "name": "url", "type": "text", "max": 1000 },
          { "name": "thumb", "type": "text", "max": 1000 },
          { "name": "file", "type": "file", "maxSelect": 1, "maxSize": 104857600, "protected": true, "thumbs": ["400x0", "1000x0"],
            "mimeTypes": ["image/jpeg", "image/png", "image/webp", "image/gif", "video/mp4", "video/quicktime", "video/webm"] },
          { "name": "tags", "type": "json", "maxSize": 4000 },
          { "name": "client", "type": "relation", "collectionId": "pc_clients00001", "maxSelect": 1, "cascadeDelete": false },
          { "name": "note", "type": "text", "max": 3000 },
          { "name": "pick", "type": "bool" },
          { "name": "ok", "type": "bool" },
          { "name": "skill", "type": "text", "max": 60 },
          { "name": "level", "type": "select", "values": ["beginner", "advanced"], "maxSelect": 1 },
          { "name": "req_pos", "type": "json", "maxSize": 4000 },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false, "required": true },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ] }], false)
    } catch (err) { console.log("refs failed: " + err) }
  }
  try { app.findCollectionByNameOrId("ref_done") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_refdone00001", "name": "ref_done", "type": "base",
        "listRule": "user = @request.auth.id || " + ed, "viewRule": "user = @request.auth.id || " + ed,
        "createRule": "@request.auth.id != \"\" && user = @request.auth.id", "updateRule": null, "deleteRule": "user = @request.auth.id",
        "fields": [
          { "name": "user", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "ref", "type": "relation", "collectionId": "pc_refs00000001", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false }
        ],
        "indexes": ["CREATE UNIQUE INDEX idx_refdone_user_ref ON ref_done (user, ref)"] }], false)
    } catch (err) { console.log("ref_done failed: " + err) }
  }
  try { app.findCollectionByNameOrId("task_refs") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_taskrefs0001", "name": "task_refs", "type": "base",
        "listRule": seen, "viewRule": seen, "createRule": seen + " && by = @request.auth.id", "updateRule": null, "deleteRule": seen,
        "fields": [
          { "name": "task", "type": "relation", "collectionId": "pc_tasks0000001", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "ref", "type": "relation", "collectionId": "pc_refs00000001", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false }
        ],
        "indexes": ["CREATE UNIQUE INDEX idx_taskrefs_task_ref ON task_refs (task, ref)"] }], false)
    } catch (err) { console.log("task_refs failed: " + err) }
  }
}, (app) => {})
