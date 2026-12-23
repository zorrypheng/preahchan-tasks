/// <reference path="../pb_data/types.d.ts" />
// Invoices and what has been paid on them, so the team can see which clients haven't paid.
// Money data: only admins and managers can read it, and it is written only through POST /api/pc/invoice
// (pb_hooks/lib/inv.js). Payments are kept inside their invoice as a list.
migrate((app) => {
  const boss = "@request.auth.id != \"\" && (@request.auth.role = \"admin\" || @request.auth.role = \"manager\")"
  try { app.findCollectionByNameOrId("invoices"); return } catch (e) {}
  const clients = app.findCollectionByNameOrId("clients")
  app.importCollections([{ "id": "pc_invoices0001", "name": "invoices", "type": "base",
    "listRule": boss, "viewRule": boss, "createRule": null, "updateRule": null, "deleteRule": null,
    "fields": [
      { "name": "client", "type": "relation", "collectionId": clients.id, "maxSelect": 1, "cascadeDelete": false, "required": true },
      { "name": "number", "type": "text", "max": 30, "required": true },
      { "name": "title", "type": "text", "max": 200 },
      { "name": "day", "type": "text", "max": 10, "required": true },
      { "name": "due", "type": "text", "max": 10, "required": true },
      { "name": "amount", "type": "number", "required": true },
      { "name": "payments", "type": "json", "maxSize": 100000 },
      { "name": "note", "type": "text", "max": 1000 },
      { "name": "void", "type": "bool" },
      { "name": "by", "type": "relation", "collectionId": "_pb_users_auth_", "maxSelect": 1, "cascadeDelete": false },
      { "name": "created", "type": "autodate", "onCreate": true, "onUpdate": false },
      { "name": "updated", "type": "autodate", "onCreate": true, "onUpdate": true }
    ],
    "indexes": ["CREATE UNIQUE INDEX idx_invoices_number ON invoices (number)", "CREATE INDEX idx_invoices_client ON invoices (client)"] }], false)
}, (app) => {})
