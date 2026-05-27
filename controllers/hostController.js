const user = require('../model/usermodel');
const bcrypt = require('bcrypt');

const userAuth = async (req, res, next) => {

    try {

        const { name, email, password } = req.body;

        console.log(req.body);

        const hashedPassword =
            await bcrypt.hash(password, 10);

        const userData = new user({
            name,
            email,
            password: hashedPassword
        });

        await userData.save();

        res.status(201).json({
            message: "User registered successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

module.exports = { userAuth };