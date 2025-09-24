const LogIn = require('../Controller/LogIn');
const resetPassword = require('../Controller/ResetPassword');
var SignUp = require('../Controller/SignUp');
var express = require('express');
const { forgetPassword } = require('../Controller/ForgetPassword');
var router = express.Router();


// Signup Route
router.post("/signup", SignUp);
router.post("/login" ,LogIn);
router.post("/reset-password" , resetPassword)
router.post("/forget-password", forgetPassword);


module.exports = router;
