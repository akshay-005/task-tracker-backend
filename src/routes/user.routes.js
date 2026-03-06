const express = require('express');
const router = express.Router();
const { getMe, getAllUsers, deleteUser } = require('../controllers/user.controller');
const { authenticate, authorizeAdmin } = require('../middleware/auth.middleware');

router.get('/me', authenticate, getMe);
router.get('/', authenticate, authorizeAdmin, getAllUsers);
router.delete('/:id', authenticate, authorizeAdmin, deleteUser);

module.exports = router;