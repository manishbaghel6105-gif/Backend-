import express from "express";
import products from "./products.json" with { type: "json" };

const app = express();
app.use(express.text())
app.use(express.json())

const students = [
    { id: 1, name: "aditya", age: 20 },
    { id: 2, name: "sahil", age: 19 },
    { id: 3, name: "muzahid", age: 19 },
    { id: 4, name: "manish", age: 17 }
];

app.get("/", (req, res) => {
    res.status(200).send("Hi");
});

app.get("/about", (req, res) => {
    res.send("About");
});

// Get All Students
app.get("/students", (req, res) => {
    res.json(students);
});

// Get Student By ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find((std) => std.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

app.get("/contact", (req, res) => {
    res.send("Contact");
});

// Get All Products
app.get("/products", (req, res) => {
// console.log(req.url) ; if code in node js
// 
    const { name } = req.query;

    let result = [...products];

    if (name) {
        result = result.filter((p) =>
            p.name.toLowerCase().includes(name.toLowerCase())
        );
    }

    if (result.length === 0) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(result);
});


    
app.post("/products", (req, res) => {
    const { name, category, price } = req.body;

    let newId = products.length + 1;

    let newProduct = {
        id: newId,
        name,
        category,
        price,
        rating: 0
    };

    products.push(newProduct);

    res.status(201).json({
        data: newProduct,
        message: "Product created successfully"
    });
});
// console.log(req.body);


app.listen(5050, () => {
    console.log("Server is running on PORT: 5050" ,5050);
});