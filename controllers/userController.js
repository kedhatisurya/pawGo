const addPet=(req,res,next)=>{
    res.render("addpet",{
        user:req.session.user
    });
}
const Pet=require('../model/pet');
const storePetDetails= async(req,res,next)=>{
    try {

        // Check logged-in user
        if (!req.session.user) {
            return res.redirect("/pawlogin.html");
        }

        const {
            petName,
            breed,
            age,
            weight,
            gender,
            vaccinationStatus,
            petType
        } = req.body;

        // Uploaded image path
        const petPhoto =
            req.file
                ? `/uploads/${req.file.filename}`
                : "";

        // Create pet
        const pet = new Pet({
            petName,
            breed,
            age,
            weight,
            gender,
            vaccinationStatus,
            petType,
            petPhoto,

            owner:
                req.session.user.id
        });

        await pet.save();

        res.redirect("/dashboard");

    } catch (error) {
        next(error);
    }
};
const getServices=(req,res,next)=>{
    res.render("services",{
        user:req.session.user
    });
}

module.exports={
    addPet,
    storePetDetails,
    getServices
}