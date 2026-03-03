const db = require('./db');

const initDb = async () => {
    try {
        console.log("Starting database initialization...");

        // Drop tables in reverse order of dependencies
        await db.execute('DROP TABLE IF EXISTS cart');
        await db.execute('DROP TABLE IF EXISTS courses');
        await db.execute('DROP TABLE IF EXISTS users');
        console.log("Cleanup: Existing tables dropped.");

        // Create Users table
        await db.execute(`
            CREATE TABLE users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                role ENUM('admin', 'user') NOT NULL DEFAULT 'user',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("Table 'users' created.");

        // Create Courses table
        await db.execute(`
            CREATE TABLE courses (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                price DECIMAL(10, 2) NOT NULL,
                image VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("Table 'courses' created.");

        // Create Cart table
        await db.execute(`
            CREATE TABLE cart (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                course_id INT NOT NULL,
                quantity INT DEFAULT 1,
                added_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
            )
        `);
        console.log("Table 'cart' created.");

        // Seed initial data
        const bcrypt = require('bcryptjs');
        const adminHash = await bcrypt.hash('admin123', 10);
        const userHash = await bcrypt.hash('user123', 10);

        await db.execute("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
            ['Admin User', 'admin@edex.com', adminHash, 'admin']
        );
        await db.execute("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
            ['Regular User', 'user@edex.com', userHash, 'user']
        );
        console.log("Initial users seeded.");

        await db.execute(`
            INSERT INTO courses (title, description, price, image) VALUES 
            ('Fullstack Web Development', 'Learn MERN stack from scratch.', 49.99, '/course1.png'),
            ('UI/UX Design Masterclass', 'Master Figma and Adobe XD.', 39.99, '/course2.png'),
            ('Data Science with Python', 'Analyze data using Pandas and NumPy.', 59.99, '/course3.png')
        `);
        console.log("Sample courses seeded.");

        console.log("Database initialized successfully!");
        process.exit(0);
    } catch (err) {
        console.error("Database initialization failed:", err.message);
        process.exit(1);
    }
};

initDb();
