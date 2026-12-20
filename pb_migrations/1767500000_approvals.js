/// <reference path="../pb_data/types.d.ts" />
// Client approval links: on a review stage the team sends the client a link (/a.html#TOKEN, no login)
// showing chosen task files and links. The client approves (the review stage is finished for them)
// or asks for changes (a revision round is created). One record per link; only the server writes them.
// Routes: POST /api/pc/ap, /api/pc/ap/close; public GET /api/pc/ap/{token}, .../f/{id}; POST .../answer.
migrate((app) => {
  const mgr = "(@request.auth.role = \"admin\" || @request.auth.role = \"manager\" || @request.auth.role = \"assistant\")"
  const seen = "task.assignee = @request.auth.id || task.plan ~ @request.auth.id || task.helpers.id ?= @request.auth.id || task.creator = @request.auth.id || " + mgr +
    " || (@request.auth.role = \"supervisor\" && task.assignee.supervisors.id ?= @request.auth.id)"
  try { app.findCollectionByNameOrId("approvals") } catch (e) {
    try {
      app.importCollections([{ "id": "pc_approvals001", "name": "approvals", "type": "base",
        "listRule": seen, "viewRule": seen, "createRule": null, "updateRule": null, "deleteRule": null,
        "fields": [
          { "name": "task", "type": "relation", "collectionId": "pc_tasks0000001", "maxSelect": 1, "cascadeDelete": true, "required": true },
          { "name": "token", "type": "text", "max": 64 },
          { "name": "stage", "type": "text", "max": 20 },
          { "name": "items", "type": "json", "maxSize": 20000 },
          { "name": "msg", "type": "text", "max": 2000 },
          { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
          { "name": "status", "type": "select", "values": ["open", "approved", "changes", "closed"], "maxSelect": 1 },
          { "name": "name", "type": "text", "max": 100 },
          { "name": "comment", "type": "text", "max": 4000 },
          { "name": "files", "type": "file", "maxSelect": 6, "maxSize": 26214400, "protected": true, "thumbs": ["300x0"] },
          { "name": "answered_at", "type": "text", "max": 20 },
          { "name": "result", "type": "text", "max": 300 },
          { "name": "rev", "type": "text", "max": 20 },
          { "name": "views", "type": "number", "min": 0 },
          { "name": "viewed_at", "type": "text", "max": 20 },
          { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
          { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
        ],
        "indexes": ["CREATE INDEX idx_approvals_task ON approvals (task)", "CREATE UNIQUE INDEX idx_approvals_token ON approvals (token) WHERE token != ''"] }], false)
    } catch (err) { console.log("approvals failed: " + err) }
  }
}, (app) => {})
