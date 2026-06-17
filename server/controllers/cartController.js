import userModel from "../models/userModel.js";

// add products to user cart
const addToCart = async (req, res) => {
    try {
        const { userId, itemId, size } = req.body;

        const userData = await userModel.findById(userId);
        const cartData = await userData.cartData;
        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            }
            else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {}
            cartData[itemId][size] = 1;
        }

        await userModel.findByIdAndUpdate(userId, { cartData }, { new: true });
        res.json({ success: true, message: "Added To cart" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}


// Update user cart
const updateCart = async (req, res) => {

    try {
        const { userId, itemId, size, quantity } = req.body;

        const userData = await userModel.findById(userId);
        const cartData = await userData.cartData;

        cartData[itemId][size] = quantity;

        await userModel.findByIdAndUpdate(userId, { cartData }, { new: true });
        res.json({ success: true, message: "Cart Updated" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }



}

// get user cart cart
const getUserCart = async (req, res) => {

    try {
        const { userId } = req.body;

        const userData = await userModel.findById(userId);
       let  cartData = await userData.cartData;

        res.json({ success: true, cartData });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
        
    }

}

export { addToCart, updateCart, getUserCart }