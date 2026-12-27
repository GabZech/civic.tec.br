// Runs in every Vercel build: npm run migrate
import { connect } from './index.ts';
import { migrate } from './migrations.ts';

const database = await connect(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL);
const applied = await migrate(database);
console.log(applied.length ? `Applied: ${applied.join(', ')}` : 'Nothing to apply.');
await database.close();
