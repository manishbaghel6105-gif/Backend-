// // import app from ".."
// import express from "express"

// const app = express()



import express, {router} from "express";
import { UserController } from "../../controllers/index.js";

// // Get user by ID
// userroute.get("/:id", (req, res) => {
//     res.json({
//         data: {
//             id: req.params.id,
//             name: "manishkumar",
//             email: "manishbaghel6105@gmail.com",
//             age: 24,
//         }
//     });
// });

// // Get all users
// userroute.get("/", (req, res) => {
//     res.json({
//         message: "All users",
//         data: []
//     });
// });

// // Create user
// userroute.post("/", (req, res) => {
//     res.json({
//         message: "User created successfully"
//     });
// });

// // Update user
// userroute.patch("/:id", (req, res) => {
//     res.json({
//         message: `User ${req.params.id} updated successfully`
//     });
// });

// // Delete user
// userroute.delete("/:id", (req, res) => {
//     res.json({
//         message: `User ${req.params.id} deleted successfully`
//     });
// });


// const router = express.Router()
// const router = express.Router()
const userRoute = Router();

userRoute.get("/:id", UserController.getUser);
userRoute.get("/", UserController.getUsers);
userRoute.post("/", UserController.createUser);
userRoute.patch("/:id", UserController.updateUser);
userRoute.delete("/: id", UserController.deleteUser);
userRoute.put("/block/: id", UserController.blockUser);

export default userRoute;
