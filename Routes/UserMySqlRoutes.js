const express = require('express');
const userController = require('../Controllers/UserMySql');

const router = express.Router();

router.post('/createUser', userController.createUser);
router.get('/getAll', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);
router.post('/login', userController.loginUser);

module.exports = router;