const express=require('express');
const userRouter=express.Router();
const {addPet}=require('../controllers/userController');
userRouter.get('/addpet',addPet);
module.exports=userRouter;
