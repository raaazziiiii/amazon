import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    cartData: { type: Object, default: {} },
    resetPasswordToken: { type: String, select: false },
    resetPasswordExpires: { type: Date, select: false }

}, { minimize: false })

const userModel = mongoose.models.user || mongoose.model('user', userSchema);

export default userModel












