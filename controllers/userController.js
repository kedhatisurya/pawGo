const addPet=(req,res,next)=>{
    res.render("addpet",{
        user:req.session.user
    });
}
module.exports={
    addPet
}