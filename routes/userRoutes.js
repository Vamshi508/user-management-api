const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/create_User', userController.createUser);
router.post('/get_User', userController.getUser);
router.post('/delete_User', userController.deleteUser);
router.post('/update_User', userController.updateUser);

module.exports = router;
