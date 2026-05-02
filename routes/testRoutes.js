// server/routes/testRoutes.js

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Testing Signup
router.post('/signup', authController.signup);

// Testing Login
router.post('/login', authController.login);

// Testing Logout
router.get('/logout', authController.logout);

module.exports = router;