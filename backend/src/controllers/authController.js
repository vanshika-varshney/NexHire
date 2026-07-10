const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const registerUser = async (req, res) => {

    const { name, email, password, college, branch, year } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        college,
        branch,
        year
    });
    return res.status(201).json({
    success: true,
    message: "User Registered Successfully",
    user
});

    return res.status(200).json({
        message: "Register API Working"
    });

};

const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        // Check user exists
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User doesn't exist"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid Credentials"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user._id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        user.password = undefined;

        return res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id);

        user.password = undefined;

        return res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

const uploadResume = async (req, res) => {

    try {

        const user = await User.findById(req.user.id);

        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a resume"
            });
        }

        user.resumeUrl = req.file.filename;

        await user.save();

        return res.status(200).json({
            success: true,
            message: "Resume Uploaded Successfully",
            resume: user.resumeUrl
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    registerUser,
    loginUser,
    getProfile,
    uploadResume
};