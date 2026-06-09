const path = require('path');
const User = require('../model/usermodel');
const bcrypt = require('bcrypt');
const Pet = require('../model/pet');
const { validationResult } = require('express-validator');

const rootDir =
require('../utils/utilPath');


// ==========================
// GET AUTH PAGE
// ==========================
const getAuth = (req, res) => {

    res.render('auth', {
        activeTab: 'signin',
        oldInput: {},
        signupErrors: {},
        loginError: null
    });

};


// ==========================
// LOGIN
// ==========================
const postLogin =
async (req, res, next) => {

    try {

        const {
            email,
            password
        } = req.body;


        const existingUser =
        await User.findOne({
            email
        });


        // USER DOESN'T EXIST
        if (!existingUser) {

            return res.render(
                'auth',
                {
                    activeTab: 'signin',
                    oldInput: req.body,
                    signupErrors: {},
                    loginError:
                    "User doesn't exist"
                }
            );

        }


        // PASSWORD CHECK
        const isMatch =
        await bcrypt.compare(
            password,
            existingUser.password
        );


        // INVALID PASSWORD
        if (!isMatch) {

            return res.render(
                'auth',
                {
                    activeTab: 'signin',
                    oldInput: {
                        email
                    },
                    signupErrors: {},
                    loginError:
                    'Invalid credentials'
                }
            );

        }


        // CREATE SESSION
        req.session.user = {
            id:
            existingUser._id,

            name:
            existingUser.name,

            email:
            existingUser.email
        };


        const pets =
        await Pet.find({
            owner:
            req.session.user.id
        });


        // SUCCESS LOGIN
        res.render(
            'dashboard',
            {
                user:
                req.session.user || null,

                pets:
                pets
            }
        );

    }

    catch (err) {

        console.log(err);
        next(err);

    }

};


// ==========================
// SIGNUP
// ==========================
const postSignup =
async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;


        const errors =
        validationResult(req);

        const formattedErrors = {};


        // EXPRESS VALIDATOR ERRORS
        if (!errors.isEmpty()) {

            errors.array().forEach(
                error => {

                formattedErrors[
                    error.path
                ] =
                error.msg;

            });

            return res.render(
                'auth',
                {
                    activeTab:
                    'signup',

                    oldInput:
                    req.body,

                    signupErrors:
                    formattedErrors,

                    loginError:
                    null
                }
            );

        }


        // CHECK EXISTING USER
        const existingUser =
        await User.findOne({
            email
        });


        if (existingUser) {

            return res.render(
                'auth',
                {
                    activeTab:
                    'signup',

                    oldInput:
                    req.body,

                    signupErrors:
                    {
                        email:
                        'Email already exists'
                    },

                    loginError:
                    null
                }
            );

        }


        // HASH PASSWORD
        const hashedPassword =
        await bcrypt.hash(
            password,
            12
        );


        // CREATE USER
        const newUser =
        new User({

            name,
            email,

            password:
            hashedPassword

        });


        await newUser.save();


        // SUCCESS
        return res.render(
            'auth',
            {
                activeTab:
                'signin',

                oldInput:
                {},

                signupErrors:
                {},

                loginError:
                'Account created successfully. Please sign in.'
            }
        );

    }

    catch (err) {

        console.log(err);

        res.redirect(
            '/auth'
        );

    }

};


// ==========================
// LOGOUT
// ==========================
const logout =
(req, res, next) => {

    req.session.destroy(
        (err) => {

        if (err) {
            return next(err);
        }

        console.log(
            'Session destroyed successfully'
        );

        res.clearCookie(
            'connect.sid'
        );

        res.redirect(
            '/auth'
        );

    });

};


module.exports = {

    getAuth,
    postLogin,
    postSignup,
    logout

};