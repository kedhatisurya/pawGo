const express=require('express');
const userRouter=express.Router();
const {addPet,storePetDetails,getServices}=require('../controllers/userController');
const upload=require('../middlewares/uploadPetPhoto');
userRouter.get('/addpet',addPet);
userRouter.post('/petDetails',upload.single("petPhoto"),storePetDetails);
userRouter.get('/getServices',getServices);
module.exports=userRouter;
