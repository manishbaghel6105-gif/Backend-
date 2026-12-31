import express from "express";

const paymentrouter = express.Router();

// Get payment by ID
paymentrouter.get("/:id", (req, res) => {
    res.json({
        data: {
            id: req.params.id,
            status: "Success",
            amount: 5000
        }
    });
});

export default paymentrouter;