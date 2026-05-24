import knexSetup from "../../db/knexfile.mjs";
import knex from "knex";

const connection = knexSetup[process.env.NODE_ENV || "development"];
const database = knex(connection);

export const TABLE_NAMES = {
  USERS: "users",
  GROUPS: "groups",
  USER_GROUPS: "user_groups"
};

const MAX_RESULTS = 10;

function sanitizeResult(tableName, entity) {
  if (tableName === TABLE_NAMES.USERS) {
    const { password, ...sanitizedUser } = entity;
    return sanitizedUser;
  }
  return entity;
}

export async function getAll(tableName = TABLE_NAMES.USERS) {
  const users = await database(tableName).limit(MAX_RESULTS);
  return users.map((user) => sanitizeResult(tableName, user));
}

export async function findOne(tableName = TABLE_NAMES.USERS, id) {
  if (!id) return null;
  const result = await database(tableName).where({ id });
  if (!result) return null;
  return sanitizeResult(tableName, result);
}

export async function findByEmail(email) {
  if (!email) return null;
  const user = await database(TABLE_NAMES.USERS).where({ email });
  if (!user) return null;
  return user.map((user) => sanitizeResult(TABLE_NAMES.USERS, user));
}

export async function findByName(tableName = TABLE_NAMES.GROUPS, name) {
  if (!name) return null;
  const entity = await database(tableName).where({ name }).first();
  if (!entity) return null;
  return sanitizeResult(tableName, entity);
}

export async function updateOne(tableName = TABLE_NAMES.GROUPS, id, data) {
  if (!id) return null;
  if (!data || Object.keys(data).length === 0) return null;
  const { id: _id, ...updateData } = data; // remove id from data
  const entity = await database(tableName).where({ id }).update(updateData).returning("*");
  if (!entity) return null;
  return sanitizeResult(tableName, entity);
}

export async function deleteOne(tableName = TABLE_NAMES.GROUPS, id) {
  if (!id) return null;
  const entity = await database(tableName).where({ id }).del().returning("*");
  return sanitizeResult(tableName, entity);
}

export async function getGroupsByUserId(userId) {
  if (!userId) return null;
  const groups = await database(TABLE_NAMES.GROUPS)
    .join(TABLE_NAMES.USER_GROUPS, `${TABLE_NAMES.GROUPS}.id`, '=', `${TABLE_NAMES.USER_GROUPS}.group_id`)
    .where(`${TABLE_NAMES.USER_GROUPS}.user_id`, userId)
    .select(`${TABLE_NAMES.GROUPS}.*`);
  return groups.map((group) => sanitizeResult(TABLE_NAMES.GROUPS, group));
}

export async function getUsersByGroupId(groupId) {
  if (!groupId) return null;
  const users = await database(TABLE_NAMES.USERS)
    .join(TABLE_NAMES.USER_GROUPS, `${TABLE_NAMES.USERS}.id`, '=', `${TABLE_NAMES.USER_GROUPS}.user_id`)
    .where(`${TABLE_NAMES.USER_GROUPS}.group_id`, groupId)
    .select(`${TABLE_NAMES.USERS}.*`);
  return users.map((user) => sanitizeResult(TABLE_NAMES.USERS, user));
}
