const tableName = 'user_groups';

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable(tableName, table => {
      table.uuid('id').defaultTo(knex.fn.uuid()).primary()
      table.uuid('user_id').references('users.id').onDelete('CASCADE')
      table.uuid('group_id').references('groups.id').onDelete('CASCADE')
  })
  // return knex.schema.updateTable('users', table => {
  //     table.string('group_id').references('groups.name').onDelete('SET NULL')
  // })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists(tableName);
  // return knex.schema.updateTable(tableName, table => {
  //     table.dropColumn('group_id')
  // })
};
