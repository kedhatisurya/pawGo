const path = require('path');
const user = require('../model/usermodel');
const bcrypt = require('bcrypt');
const Pet = require('../model/pet');

const rootDir =
require('../utils/utilPath');

const postLogin =
async (req, res) => {

    const { email, password }
    = req.body;

    const existingUser =
    await user.findOne({ email });

    if (!existingUser) {
        return res
        .status(404)
        .send('User not found');
    }

    const isMatch =
    await bcrypt.compare(
        password,
        existingUser.password
    );

    if (!isMatch) {
        return res
        .status(400)
        .send('Invalid password');
    }
    // CREATE SESSION
    req.session.user = {
        id: existingUser._id,
        name: existingUser.name,
        email: existingUser.email
    };

     const pets = await Pet.find({
            owner: req.session.user.id
        });
    // Success
    res.render("dashboard", {
        user: req.session.user || null,
        pets: pets
    });
    
};
const logout = (req, res, next) => {

    req.session.destroy((err) => {

        if (err) {
            return next(err);
        }
        console.log("Session destroyed successfully");
        res.clearCookie('connect.sid');
        res.redirect('/pawlogin.html');

    });

};

module.exports = {
    postLogin,
    logout
};