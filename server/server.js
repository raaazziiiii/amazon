import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";


// app config
const app = express();
const port = process.env.PORT || 4000;


// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use((req, res, next) => {
    res.setTimeout(120000); // 120 seconds
    next();
});

// logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - Content-Type: ${req.headers['content-type']}`);
  next();
});

// api endpoints
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);
app.use("/api/cart",cartRouter)
app.use('/api/order', orderRouter);


app.get("/", (req, res) => {
  res.send("API Working");
});

const startServer = async () => {
    await connectDB();
    await connectCloudinary();
    app.listen(port, () => console.log("Server started on PORT : " + port));
};

startServer().catch((error) => {
    console.error("Server startup failed:", error);
    process.exit(1);
});
