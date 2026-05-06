const db = require('./database');

async function fixDatabase() {
    try {
        await db.query("DROP TABLE IF EXISTS students");
        console.log("Dropped old students table.");
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

fixDatabase();
