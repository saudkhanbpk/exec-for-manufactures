import { runMigration } from './common/migrate.common';

const args = process.argv.slice(2);

if (args.length === 0) {
    console.error('No migration file name was given');
}

runMigration((migrator) => migrator.migrateTo(args[0]));
