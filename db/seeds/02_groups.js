const tableName = 'groups';

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> } 
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex(tableName).del()
  await knex(tableName).insert([
    {name: 'groupA', description: 'Group A'},
    {name: 'groupB', description: 'Group B'},
  ]);
};
