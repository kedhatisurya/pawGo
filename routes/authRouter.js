const express = require('express');
const authRouter = express.Router();
const {postLogin,logout} = require('../controllers/authController');

authRouter.post('/postLogin',postLogin);
authRouter.get('/logout',logout);
module.exports = authRouter;

