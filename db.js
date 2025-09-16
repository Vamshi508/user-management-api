const sqlite3=require('sqlite3').verbose();
const db=new sqlite3.Database('./user_management.db');
db.run("PRAGMA foreign_keys = ON");

db.serialize(()=>{
    db.run(`CREATE TABLE IF NOT EXISTS managers (
        manager_id TEXT PRIMARY KEY,
        is_active INTEGER DEFAULT 1
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS users (
        user_id TEXT PRIMARY KEY,
        full_name TEXT NOT NULL,
        mob_num TEXT NOT NULL,
        pan_num TEXT,
        manager_id TEXT,
        created_at TEXT,
        updated_at TEXT,
        is_active INTEGER DEFAULT 1,
        foreign key (manager_id) references managers(manager_id)
    )`);

    db.run(`INSERT OR IGNORE INTO managers (manager_id, is_active) VALUES
    ('11111', 1),
    ('22222', 1),
    ('33333', 1)`
);
})

module.exports=db;