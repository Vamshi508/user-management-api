const db = require('../db');

const ManagerModel = {
    create: (manager, callback) => {
        const { manager_id, is_active } = manager;
        db.run(
            `INSERT INTO managers (manager_id, is_active) VALUES (?, ?)`,
            [manager_id, is_active ?? 1], // default active if not provided
            callback
        );
    },
    getById: (manager_id, callback) => {
        db.get(
            `SELECT * FROM managers WHERE manager_id = ? AND is_active = 1`,
            [manager_id],
            callback
        );
    }
};

module.exports = ManagerModel;
