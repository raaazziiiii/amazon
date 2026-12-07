import express from 'express';
import { loginUser, registerUser, adminLogin, requestPasswordReset, resetPassword } from '../controllers/userController.js';

const userRouter = express.Router();

userRouter.post('/register', registerUser)
userRouter.post('/login', loginUser)
userRouter.post('/admin', adminLogin)
userRouter.post('/forgot-password', requestPasswordReset)
userRouter.post('/reset-password/:token', resetPassword)


export default userRouter;









