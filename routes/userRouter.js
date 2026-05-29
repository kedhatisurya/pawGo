const express=require('express');
const userRouter=express.Router();
const {addPet,storePetDetails}=require('../controllers/userController');
const upload=require('../middlewares/uploadPetPhoto');
userRouter.get('/addpet',addPet);
userRouter.post('/petDetails',upload.single("petPhoto"),storePetDetails);
module.exports=userRouter;
