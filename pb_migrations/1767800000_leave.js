/// <reference path="../pb_data/types.d.ts" />
// Leave: days off that staff ask for and managers approve. KPI and weekly hours count only the days a person could work.
// Written only through POST /api/pc/leave (pb_hooks/lib/leave.js). Who else may see the kind and note: the approvers.
// Everyone who is logged in can see which days a person is off (GET /api/pc/leave/days), never why.
migrate((app) => {
  const me = "@request.auth.id != \"\" && (user = @request.auth.id || @request.auth.role = \"admin\" || (@request.auth.role = \"manager\" && (user.role = \"staff\" || user.role = \"supervisor\" || user.role = \"assistant\")))"
  try { app.findCollectionByNameOrId("leaves") } catch (e) {
    app.importCollections([{ "id": "pc_leaves000001", "name": "leaves", "type": "base",
      "listRule": me, "viewRule": me, "createRule": null, "updateRule": null, "deleteRule": null,
      "fields": [
        { "name": "user", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": true, "required": true },
        { "name": "start", "type": "text", "max": 10, "required": true },
        { "name": "end", "type": "text", "max": 10, "required": true },
        { "name": "half", "type": "bool" },
        { "name": "kind", "type": "select", "values": ["annual", "sick", "other"], "maxSelect": 1, "required": true },
        { "name": "note", "type": "text", "max": 500 },
        { "name": "status", "type": "select", "values": ["pending", "approved", "rejected", "cancelled"], "maxSelect": 1, "required": true },
        { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
        { "name": "decided_by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
        { "name": "decided_at", "type": "text", "max": 20 },
        { "name": "comment", "type": "text", "max": 500 },
        { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
        { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
      ],
      "indexes": ["CREATE INDEX idx_leaves_user ON leaves (user, start)"] }], false)
  }
}, (app) => {})
