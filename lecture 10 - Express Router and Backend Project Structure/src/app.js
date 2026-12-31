import express from "express";

import router from "./routes/index.js";

const app = express();
const PORT = 4000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("ok");
});
// route mounting
app.use("/api", router);

app.listen(PORT, () => {
    console.log("Server is running on PORT:", PORT);
});



