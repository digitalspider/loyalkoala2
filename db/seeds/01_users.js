const tableName = 'users';

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex(tableName).del()
  await knex(tableName).insert([
    {email: 'user1@loyalkoala.com', password: 'password1'},
    {email: 'user2@loyalkoala.com', password: 'password2'},
    {email: 'user3@loyalkoala.com', password: 'password3'}
  ]);
};
