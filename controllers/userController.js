const { v4: uuidv4 } = require("uuid");
const UserModel = require("../models/userModel");
const ManagerModel = require("../models/managerModel");
const Logger = require("../utils/loggers");
const { validate_full_name, validate_Mobile, validate_pan_number } = require("../utils/validators");

// Create User
exports.createUser = (req, res) => {
  const { full_name, mob_num, pan_num, manager_id } = req.body;

  // Validation
  if (!validate_full_name(full_name)) {
    return res.status(400).json({ error: "Invalid full name" });
  }
  const mobile = validate_Mobile(mob_num);
  if (!mobile) {
    return res.status(400).json({ error: "Invalid mobile number" });
  }
  const pan = validate_pan_number(pan_num);
  if (!pan) {
    return res.status(400).json({ error: "Invalid PAN number" });
  }

  // Check manager validity
  ManagerModel.getById(manager_id, (err, manager) => {
    if (err) {
      Logger.error(err.message);
      return res.status(500).json({ error: "Database error" });
    }
    if (!manager) {
      return res.status(400).json({ error: "Invalid manager ID" });
    }

    const newUser = {
      user_id: uuidv4(),
      full_name,
      mob_num: mobile,
      pan_num: pan,
      manager_id,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      is_active: 1,
    };

    UserModel.create(newUser, (err) => {
      if (err) {
        Logger.error(err.message);
        return res.status(500).json({ error: "Failed to create user" });
      }
      Logger.info(`User created with ID: ${newUser.user_id}`);
      res.status(201).json({ message: "User created", user_id: newUser.user_id });
    });
  });
};

// Get User(s)
exports.getUser = (req, res) => {
  const filters = req.body;
  UserModel.get(filters, (err, rows) => {
    if (err) {
      Logger.error(err.message);
      return res.status(500).json({ error: "Failed to fetch users" });
    }
    res.json(rows);
  });
};

// Delete User
exports.deleteUser = (req, res) => {
  const filters = req.body;
  UserModel.delete(filters, (err) => {
    if (err) {
      Logger.error(err.message);
      return res.status(500).json({ error: "Failed to delete user" });
    }
    Logger.info(`User deleted: ${JSON.stringify(filters)}`);
    res.json({ message: "User deleted successfully" });
  });
};

// Update User
exports.updateUser = (req, res) => {
  const { user_ids, update_data } = req.body;
  if (!user_ids || !Array.isArray(user_ids) || user_ids.length === 0 || !update_data) {
    return res.status(400).json({ error: "user_ids (array) and update_data are required" });
}

  UserModel.update(user_ids, update_data, (err) => {
    if (err) {
      Logger.error(err.message);
      return res.status(500).json({ error: "Failed to update user" });
    }
    Logger.info(`User updated with IDs: ${user_ids.join(", ")}`);
    res.json({ message: "User updated successfully" });
  });
};
