const tableName = 'users';

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable(tableName, table => {
        table.uuid('id').defaultTo(knex.fn.uuid()).primary()
        table.string('email').unique().notNullable()
        table.string('password').notNullable()
        table.string('name')
        table.string('roles')
        table.uuid('created_by').nullable().references('id').inTable(tableName)
        table.timestamps(true, true)
    });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTableIfExists(tableName)
};
