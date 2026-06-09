const express =
require('express');

const authRouter =
express.Router();

const {
    check
} = require(
    'express-validator'
);

const {

    getAuth,
    postLogin,
    postSignup,
    logout

} = require(
    '../controllers/authController'
);


// ==========================
// AUTH PAGE
// ==========================
authRouter.get(
    '/auth',
    getAuth
);


// ==========================
// LOGIN
// ==========================
authRouter.post(
    '/login',
    postLogin
);


// ==========================
// SIGNUP
// ==========================
authRouter.post(

    '/signup',

    [

        check('name')
        .trim()
        .isLength({
            min: 4
        })
        .withMessage(
            'Name must contain at least 4 letters'
        )
        .matches(
            /^[a-zA-Z\s]+$/
        )
        .withMessage(
            'No special characters allowed'
        ),


        check('email')
        .isEmail()
        .withMessage(
            'Enter valid email'
        ),


        check('password')
        .isLength({
            min: 8
        })
        .withMessage(
            'Password must be at least 8 characters'
        )
        .matches(/[A-Z]/)
        .withMessage(
            'Must contain uppercase letter'
        )
        .matches(/[a-z]/)
        .withMessage(
            'Must contain lowercase letter'
        )
        .matches(/[0-9]/)
        .withMessage(
            'Must contain one number'
        )
        .matches(
            /[!@#$%^&*(),.?":{}|<>]/
        )
        .withMessage(
            'Must contain special character'
        )

    ],

    postSignup
);


// ==========================
// LOGOUT
// ==========================
authRouter.get(
    '/logout',
    logout
);


module.exports =
authRouter;