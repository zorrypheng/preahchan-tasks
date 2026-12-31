/// <reference path="../pb_data/types.d.ts" />
// Task types that get posted (task_types.posts): a task of such a type needs a platform, and one post link per
// platform (tasks.post_links) before it leaves a "needs the post link" stage. tasks.no_post = why it won't be posted.
migrate((app) => {
  try {
    const tasks = app.findCollectionByNameOrId("tasks")
    if (!tasks.fields.getByName("post_links")) tasks.fields.add(new JSONField({ name: "post_links", maxSize: 5000 }))
    if (!tasks.fields.getByName("no_post")) tasks.fields.add(new TextField({ name: "no_post", max: 200 }))
    app.save(tasks)
    const types = app.findCollectionByNameOrId("task_types")
    if (!types.fields.getByName("posts")) { types.fields.add(new BoolField({ name: "posts" })); app.save(types) }
    app.findRecordsByFilter("task_types", "id != ''", "name", 200, 0).forEach((t) => {
      if (/ugc/i.test(t.getString("name"))) { t.set("posts", true); app.saveNoValidate(t) }
    })
  } catch (err) { console.log("post platforms migration failed: " + err) }
}, (app) => {})
