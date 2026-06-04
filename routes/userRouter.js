const express=require('express');
const userRouter=express.Router();
const { addPet,viewPet,storePetDetails,getServices}=require('../controllers/userController');
const upload=require('../middlewares/uploadPetPhoto');

userRouter.get('/viewpet',viewPet);
userRouter.get('/addpet',addPet);
userRouter.post('/petDetails',upload.single("petPhoto"),storePetDetails);
userRouter.get('/getServices',getServices);
userRouter.get('/about', (req, res) => {
    res.render('about', { user: req.session.user || null });
});

module.exports=userRouter;
