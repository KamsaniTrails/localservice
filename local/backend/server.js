import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
dotenv.config();
import authRoute from "./routes/auth.js";
import BookingRoute from "./routes/bookings.js";
import ContactRoute from "./routes/contact.js";
import serviceRoutes from "./routes/ServiceRoute.js"

const port = process.env.PORT || 5000;

const app = express();
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(cors());

app.get("/", (req, res) => {
    res.send("local service api running...");
});

app.use("/auth", authRoute);


app.use("/api/bookings",BookingRoute);
app.use("/contact",ContactRoute);
app.use("/api/services",serviceRoutes)

app.listen(port, () => console.log("Server running on port 5000"));
