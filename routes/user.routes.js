const express = require('express');

const router = express.Router();
const { body, validationResult } = require('express-validator');
const userModel = require('../models/user.model');



// Route to display user profile

router.get('/register' , (req,res) => {
    res.render('register');
});




router.post('/register' , 
    body('email').trim().isEmail(),
    body('password').trim().isLength({ min: 8 }),
    body('username').trim().isLength({ min: 3 }),
    async (req,res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        errors: errors.array(),
        message : 'invalid data'
     })
    }
       const { username, email, password } = req.body;

       const newUser = await userModel.create({
        username,
        email,
        password
       });  
       res.json(newUser);
})
  

module.exports = router;