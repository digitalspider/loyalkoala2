
Connect to psql DB
```
psql -h localhost -U admin db

\dt
\dt users
\q
```

Tp use knex globally setup:
```
npm i -g knex
```

Knex commands
```
knex migrate:make users
knex seed:make 01_users

knex migrate:latest
knex seed:run
```
