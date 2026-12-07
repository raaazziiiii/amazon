import validator from "validator";
import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import nodemailer from "nodemailer";

const createToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET);
}

const sendPasswordResetEmail = async (email, resetUrl) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        }
    });

    await transporter.sendMail({
        from: `"Glacé" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: "Reset your Glace password",
        text: `Use this link within 15 minutes to reset your Glace password: ${resetUrl}`,
        html: `<p>We received a request to reset your Glace password.</p><p><a href="${resetUrl}">Choose a new password</a></p><p>This link expires in 15 minutes. If you did not request it, you can ignore this email.</p>`,
    });
};

const requestPasswordReset = async (req, res) => {
    const email = String(req.body.email || "").trim().toLowerCase();
    const responseMessage = "If an account exists for this email, a reset link has been sent.";

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
        return res.status(503).json({
            success: false,
            message: "Add EMAIL_USER and EMAIL_PASS to server/.env, then restart the API to enable password reset emails.",
        });
    }

    try {
        if (validator.isEmail(email)) {
            const user = await userModel.findOne({ email });
            if (user) {
                const resetToken = crypto.randomBytes(32).toString("hex");
                user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
                user.resetPasswordExpires = new Date(Date.now() + 15 * 60 * 1000);
                await user.save();

                const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5177").replace(/\/$/, "");
                await sendPasswordResetEmail(email, `${frontendUrl}/reset-password/${resetToken}`);
            }
        }

        return res.json({ success: true, message: responseMessage });
    } catch (error) {
        console.error("Password reset request failed:", error);
        return res.json({ success: true, message: responseMessage });
    }
};

const resetPassword = async (req, res) => {
    try {
        const { password } = req.body;
        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({ success: false, message: "Choose a password with at least 8 characters." });
        }

        const tokenHash = crypto.createHash("sha256").update(String(req.params.token || "")).digest("hex");
        const user = await userModel.findOne({
            resetPasswordToken: tokenHash,
            resetPasswordExpires: { $gt: new Date() },
        }).select("+resetPasswordToken +resetPasswordExpires");

        if (!user) {
            return res.status(400).json({ success: false, message: "This reset link is invalid or has expired. Request a new one." });
        }

        user.password = await bcrypt.hash(password, await bcrypt.genSalt(10));
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;
        await user.save();

        return res.json({ success: true, message: "Your password has been updated. Sign in with your new password." });
    } catch (error) {
        console.error("Password reset failed:", error);
        return res.status(500).json({ success: false, message: "Could not update your password. Please try again." });
    }
};

const loginUser = async (req, res) => {
    try {
        const { password } = req.body;
        const email = String(req.body.email || "").trim().toLowerCase();
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.json({ success: false, message: "User does not exist" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Invalid credentials" });
        }

        const token = createToken(user._id);
        return res.json({ success: true, token });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

const registerUser = async (req, res) => {
    try {
        const { name, password } = req.body;
        const email = String(req.body.email || "").trim().toLowerCase();

        const exists = await userModel.findOne({ email });
        if (exists) {
            return res.json({ success: false, message: "User already exists" });
        }

        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please enter a valid email" });
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Please enter a strong password" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new userModel({ name, email, password: hashedPassword });
        const user = await newUser.save();

        const token = createToken(user._id);
        res.json({ success: true, token });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {

            const token = jwt.sign({ email }, process.env.JWT_SECRET);
            res.json({ success: true, token });
        } else {
            res.json({ success: false, message: "Invalid credentials" });
        }

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

export { loginUser, registerUser, adminLogin, requestPasswordReset, resetPassword }