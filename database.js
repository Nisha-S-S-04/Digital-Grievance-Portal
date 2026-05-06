const { Pool } = require('pg');

// Use DATABASE_URL from environment variables (for Render deployment)
// If not set, fallback to local PostgreSQL (for development)
const connectionString = process.env.DATABASE_URL || 'postgresql://username:password@localhost:5432/grievance_db';

const pool = new Pool({
    connectionString: connectionString,
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Test the connection
pool.on('connect', () => {
    console.log('Connected to PostgreSQL database.');
});

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
    process.exit(-1);
});

// Create tables if they don't exist
const initializeDatabase = async () => {
    try {
        // Create Students table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS students (
                id SERIAL PRIMARY KEY,
                name TEXT,
                studentId TEXT UNIQUE,
                password TEXT,
                email TEXT,
                phone TEXT,
                department TEXT,
                semester TEXT,
                createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                lastLogin TIMESTAMP
            )
        `);

        // Create Complaints table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS complaints (
                id TEXT PRIMARY KEY,
                name TEXT,
                email TEXT,
                studentId TEXT,
                category TEXT,
                department TEXT,
                priority TEXT,
                title TEXT,
                description TEXT,
                image TEXT,
                status TEXT,
                assignedDepartment TEXT,
                departmentResponse TEXT,
                createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Create Admins table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS admins (
                id SERIAL PRIMARY KEY,
                username TEXT UNIQUE,
                password TEXT,
                role TEXT DEFAULT 'admin'
            )
        `);

        // Create Departments table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS departments (
                id SERIAL PRIMARY KEY,
                name TEXT UNIQUE,
                head_of_department TEXT
            )
        `);

        console.log('Database tables initialized successfully.');
    } catch (err) {
        console.error('Error initializing database:', err);
    }
};

// Initialize database on module load
initializeDatabase();

module.exports = pool;
