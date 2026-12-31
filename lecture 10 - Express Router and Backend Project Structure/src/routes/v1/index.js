
import express from "express";

import productrouter from "./product.Routes.js";
import userroute from "./user.Routes.js";
import Paymentrouter from "./payment.Routes.js";

const v1Api = express.Router();

// route mounting
v1Api.use("/v1/users" , userRoutes);
v1Api.use("/products",productRoutes);
v1Api.use("/payments", paymentRoute);

export default v1Api;


