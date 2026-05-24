const tableName = 'groups';

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
    return knex.schema.createTable(tableName, table => {
        table.uuid('id').defaultTo(knex.fn.uuid()).primary()
        table.string('name').unique().notNullable()
        table.string('description')
        table.string('domain')
        table.string('parent').references('groups.name').onDelete('SET NULL')
        table.uuid('created_by').nullable().references('id').inTable('users');
        table.timestamps(true, true)
    })
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
 return knex.schema.dropTableIfExists(tableName)
};
