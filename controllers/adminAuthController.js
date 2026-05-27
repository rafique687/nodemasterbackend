// controllers/adminAuthController.js

const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

const generateToken = (id) => {

    return jwt.sign(
        { id },
        process.env.JWT_SECRET,
        {
            expiresIn: '30d',
        }
    );
};

exports.loginAdmin = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password required',
            });
        }

        const admin = await Admin.findOne({ email });
       // console.log(admin);

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Invalid Credentials',
            });
        }

        const isMatch = await admin.matchPassword("123456");
        console.log("TEST MATCH:", isMatch);

       // const isMatch = await admin.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid Credentials',
            });
        }

        if (!admin.isActive) {
            return res.status(403).json({
                success: false,
                message: 'Account Disabled',
            });
        }

        res.status(200).json({
            success: true,
            message: 'Login Successful',
            token: generateToken(admin._id),
            admin: {
                _id: admin._id,
                name: admin.name,
                email: admin.email,
                role: admin.role,
            },
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};