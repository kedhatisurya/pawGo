const user=require('../model/usermodel');
const express=require('express');
const hostcontroller=require('../controllers/hostcontroller');
const hostrouter=express.Router();
hostrouter.post('/',hostcontroller.userAuth);

module.exports=hostrouter;