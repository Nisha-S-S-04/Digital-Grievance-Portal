const fs = require('fs');
const db = require('./database');

async function inspectSchema() {
    try {
        // Get table information from PostgreSQL
        const result = await db.query(`
            SELECT table_name, column_name, data_type, is_nullable
            FROM information_schema.columns
            WHERE table_schema = 'public'
            ORDER BY table_name, ordinal_position
        `);

        fs.writeFileSync('schema2.json', JSON.stringify(result.rows, null, 2));
        console.log("Wrote schema2.json");
        process.exit(0);
    } catch (err) {
        console.error('Error inspecting schema:', err);
        process.exit(1);
    }
}

inspectSchema();
