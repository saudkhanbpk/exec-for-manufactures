import { runMigration } from './common/migrate.common';

runMigration((migrator) => migrator.migrateToLatest());
