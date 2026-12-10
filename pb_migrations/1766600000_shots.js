/// <reference path="../pb_data/types.d.ts" />
// Shot list and storyboard: one row per shot (shots), saved shot-list templates (shot_templates),
// and on tasks the target length, the frame shape and the manager's storyboard approval. Errors are logged.
migrate((app) => {
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  // the same people who can open the task: on it, planned for a stage, its creator, managers, the worker's supervisor
  const seen = "task.assignee = @request.auth.id || task.plan ~ @request.auth.id || task.helpers.id ?= @request.auth.id || task.creator = @request.auth.id || " + mgr +
    " || (@request.auth.role = \"supervisor\" && task.assignee.supervisors.id ?= @request.auth.id)"
  try {
    const c = app.findCollectionByNameOrId("tasks")
    if (!c.fields.getByName("sb_target")) c.fields.add(new NumberField({ name: "sb_target", min: 0, max: 3600, onlyInt: true }))
    if (!c.fields.getByName("sb_ratio")) c.fields.add(new SelectField({ name: "sb_ratio", values: ["9:16", "16:9", "1:1", "4:5"], maxSelect: 1 }))
    if (!c.fields.getByName("sb_ok_by")) c.fields.add(new RelationField({ name: "sb_ok_by", collectionId: "_pb_users_auth_", maxSelect: 1, cascadeDelete: false }))
    if (!c.fields.getByName("sb_ok_at")) c.fields.add(new TextField({ name: "sb_ok_at", max: 16 }))
    app.save(c)
  } catch (err) { console.log("storyboard task fields failed: " + err) }
  try { app.findCollectionByNameOrId("shots") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_shots0000001", "name": "shots", "type": "base",
        "listRule": seen, "viewRule": seen, "createRule": seen, "updateRule": seen + " && (@request.body.task:isset = false || @request.body.task = task)", "deleteRule": seen,
        "fields": [
          { "name": "task", "type": "relation", "collectionId": "pc_tasks0000001", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "sort", "type": "number", "min": 0, "max": 100000 },
          { "name": "scene", "type": "text", "max": 40 },
          { "name": "size", "type": "select", "values": ["wide", "medium", "close", "detail", "overhead", "pov"], "maxSelect": 1 },
          { "name": "move", "type": "select", "values": ["static", "pan", "tilt", "handheld", "gimbal", "drone", "slider", "zoom"], "maxSelect": 1 },
          { "name": "action", "type": "text", "max": 600 },
          { "name": "audio", "type": "text", "max": 600 },
          { "name": "dur", "type": "number", "min": 0, "max": 600 },
          { "name": "people", "type": "text", "max": 120 },
          { "name": "place", "type": "text", "max": 120 },
          { "name": "gear", "type": "json", "maxSize": 4000 },
          { "name": "must", "type": "bool" },
          { "name": "note", "type": "text", "max": 300 },
          { "name": "image", "type": "file", "maxSelect": 1, "maxSize": 10485760, "mimeTypes": ["image/jpeg", "image/png", "image/webp", "image/gif"], "thumbs": ["400x0", "800x0"], "protected": true },
          { "name": "status", "type": "select", "values": ["todo", "shot", "retake", "skip"], "maxSelect": 1 },
          { "name": "take", "type": "text", "max": 20 },
          { "name": "shot_note", "type": "text", "max": 300 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ],
        "indexes": ["CREATE INDEX idx_shots_task ON shots (task)"] }], false)
    } catch (err) { console.log("shots failed: " + err) }
  }
  try { app.findCollectionByNameOrId("shot_templates") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_shottpl00001", "name": "shot_templates", "type": "base",
        "listRule": "@request.auth.id != \"\"", "viewRule": "@request.auth.id != \"\"",
        "createRule": "@request.auth.id != \"\" && @request.body.by = @request.auth.id", "updateRule": "by = @request.auth.id || " + mgr, "deleteRule": "by = @request.auth.id || " + mgr,
        "fields": [
          { "name": "name", "type": "text", "max": 80, "required": true },
          { "name": "ratio", "type": "text", "max": 5 },
          { "name": "target", "type": "number", "min": 0, "max": 3600 },
          { "name": "shots", "type": "json", "maxSize": 200000 },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false }
        ] }], false)
    } catch (err) { console.log("shot_templates failed: " + err) }
  }
}, (app) => {})
