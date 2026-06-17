import express from 'express';
import { placeOrder, placeOrderStripe, allOrders, UserOrders, updateStatus, verifyStripe } from '../controllers/orderController.js';
import adminAuth from '../middleware/adminAuth.js';
import authUser from '../middleware/auth.js';

const orderRouter = express.Router();

orderRouter.post('/place',authUser, placeOrder);
orderRouter.post('/stripe',authUser, placeOrderStripe);
orderRouter.post('/list',adminAuth, allOrders);
orderRouter.post('/user-orders',authUser, UserOrders);
orderRouter.post('/status',adminAuth, updateStatus);

//verify payment
orderRouter.post('/verifyStripe', authUser, verifyStripe);

export default orderRouter;