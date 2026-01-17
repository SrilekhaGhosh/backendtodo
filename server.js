import express from "express";
import { dbConnect } from "./src/config/dbConnect.js";
import dotenv from "dotenv/config"

import userRoute from "./src/routes/userRoutes.js";


const app = express();

const port = process.env.PORT || 7001;

app.use(express.json())
dbConnect();
app.use("/user", userRoute)

app.listen(port, () => {
    console.log(`Server is running at port ${port}`);
})
