
import express from "express"

const server = express(); 

server.get("/",(req,res) => {
    res.send("hello , this is express server")
})

server.get("/users" , (req , res) => {
    res.json({
        "id": 1,
        "name": "Running Shoes",
        "category": "Shoes",
        "brand": "Nike",
        "price": 2499,
        "color": "Black",
        "sizes": [
            6,
            7,
            8,
            9,
            10
        ],
        "rating": 4.5,
        "stock": 25
    }
    
)

})


server.listen(4000,() =>{
    console.log("server is running on port " , 4000);
})

