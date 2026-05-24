const tableName = 'user_groups';

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex(tableName).del()
  const { id: user_id } = await knex('users').where( { email: 'user1@loyalkoala.com' }).first();
  const { id: group_id } = await knex('groups').where( { name: 'groupA' }).first();
  if (!user_id || !group_id) {
    console.error('User or group not found');
    return;
  }
  await knex(tableName).insert([
    {user_id, group_id},
  ]);
};
