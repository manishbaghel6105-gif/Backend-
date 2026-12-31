
import express from "express";

const productrouter = express.Router();

// Get product by ID
productrouter.get("/:id", (req, res) => {
    res.json({
        data: {
            id: req.params.id,
            name: "Iphone 500 pro max",
            price: 325353,
        },
    });
});

export default productrouter;
