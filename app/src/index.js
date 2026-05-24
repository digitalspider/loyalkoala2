import express from "express";
import * as queries from "./queries.js";

const app = express();
const port = process.env.PORT || 9000;

const { USERS, GROUPS } = queries.TABLE_NAMES;

function getTableName(entity) {
  switch (entity) {
    case "user": return USERS;
    case "group": return GROUPS;
    default: return null;
  }
}

function uuidValidate(id) {
  if (!id) return false;
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  return uuidRegex.test(id);
}


app.get("/", async (request, response) => {
  const html = `Welcome to Loyal Koala<br/>
    <a href="/admin/users">Admin Users</a><br/>
    <a href="/user/ab400008-3f37-4fce-b7e7-d28de4529b67">User 1</a><br/>
    <a href="/user?email=user2@loyalkoala.com">User 2</a><br/>
    <a href="/group">List Groups</a><br/>
    <a href="/group?name=groupB">Group B</a><br/>`;
  response.send(html);
});

app.get("/admin/users", async (request, response) => {
  const users = await queries.getAll(USERS);
  response.json(users);
});

app.get("/user", async (request, response) => {
  const { email } = request.query;
  if (!email) {
    return response.status(400).json({ error: "Email query parameter is required" });
  }
  const user = await queries.findByEmail(email);
  if (!user) {
    return response.status(404).json({ error: "User not found" });
  }
  response.json(user);
});

app.get("/:entity/:id", async (request, response) => {
  const { entity, id } = request.params;
  const tableName = getTableName(entity);
  if (!tableName) {
    return response.status(400).json({ error: "Invalid entity" });
  }
  if (!uuidValidate(id)) {
    return response.status(400).json({ error: "Invalid ID" });
  }

  const result = await queries.findOne(tableName, id);
  if (!result) {
    return response.status(404).json({ error: `${entity} not found` });
  }
  if (entity === "user") {
    const groups = await queries.getGroupsByUserId(id);
    result.groups = groups;
  }
  if (entity === "group") {
    const users = await queries.getUsersByGroupId(id);
    result.users = users;
  }
  response.json(result);
});

app.get("/:entity", async (request, response) => {
  const { entity } = request.params;
  const { name } = request.query;
  const tableName = getTableName(entity);
  if (!tableName) {
    return response.status(400).json({ error: "Invalid entity" });
  }
  if (!name) {
    const results = await queries.getAll(tableName);
    return response.json(results);
  }
  const result = await queries.findByName(tableName, name);
  if (!result) {
    return response.status(404).json({ error: `${entity} not found` });
  }
  if (entity === "user") {
    const groups = await queries.getGroupsByUserId(result.id);
    result.groups = groups;
  }
  if (entity === "group") {
    const users = await queries.getUsersByGroupId(result.id);
    result.users = users;
  }
  response.json(result);
});

app.patch("/:entity/:id", async (request, response) => {
  const { entity, id } = request.params;
  const tableName = getTableName(entity);
  if (!tableName) {
    return response.status(400).json({ error: "Invalid entity" });
  }
  if (!uuidValidate(id)) {
    return response.status(400).json({ error: "Invalid ID" });
  }
  const found = await queries.findOne(tableName, id);
  if (!found) {
    return response.status(404).json({ error: `${entity} not found` });
  }
  const { body } = request;
  const result = await queries.updateOne(tableName, id, body);
  response.json(result);
});

app.delete("/:entity/:id", async (request, response) => {
  const { entity, id } = request.params;
  const tableName = getTableName(entity);
  if (!tableName) {
    return response.status(400).json({ error: "Invalid entity" });
  }
  if (!uuidValidate(id)) {
    return response.status(400).json({ error: "Invalid ID" });
  }
  const found = await queries.findOne(tableName, id);
  if (!found) {
    return response.status(404).json({ error: `${entity} not found` });
  }
  const result = await queries.deleteOne(tableName, id);
  response.json(result);
});

app.listen(port, () => console.log(`listening on port: ${port}`));
