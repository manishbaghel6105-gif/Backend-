
import http from "node:http";

const shoes = [
  {
    "id": 1,
    "name": "Running Shoes",
    "category": "Shoes",
    "brand": "Nike",
    "price": 2499,
    "color": "Black",
    "sizes": [6, 7, 8, 9, 10],
    "rating": 4.5,
    "stock": 25
  },
  {
    "id": 2,
    "name": "Casual Sneakers",
    "category": "Shoes",
    "brand": "Puma",
    "price": 1999,
    "color": "White",
    "sizes": [6, 7, 8, 9],
    "rating": 4.3,
    "stock": 30
  },
  {
    "id": 3,
    "name": "Sports Shoes",
    "category": "Shoes",
    "brand": "Adidas",
    "price": 2999,
    "color": "Blue",
    "sizes": [7, 8, 9, 10],
    "rating": 4.7,
    "stock": 15
  },
  {
    "id": 4,
    "name": "Comfort Slippers",
    "category": "Slippers",
    "brand": "Relaxo",
    "price": 399,
    "color": "Brown",
    "sizes": [6, 7, 8, 9, 10],
    "rating": 4.2,
    "stock": 50
  },
  {
    "id": 5,
    "name": "Flip Flops",
    "category": "Slippers",
    "brand": "Sparx",
    "price": 499,
    "color": "Black",
    "sizes": [6, 7, 8, 9],
    "rating": 4.4,
    "stock": 40
  },
  {
    "id": 6,
    "name": "Leather Sandals",
    "category": "Sandals",
    "brand": "Bata",
    "price": 999,
    "color": "Brown",
    "sizes": [7, 8, 9, 10],
    "rating": 4.6,
    "stock": 20
  }
]



const phones =[
    
  {
    "id": 1,
    "name": "iPhone 15",
    "brand": "Apple",
    "price": 59999,
    "category": "Smartphone",
    "ram": "6GB",
    "storage": "128GB",
    "color": "Black",
    "rating": 4.8,
    "stock": 20
  },
  {
    "id": 2,
    "name": "Galaxy S24",
    "brand": "Samsung",
    "price": 64999,
    "category": "Smartphone",
    "ram": "8GB",
    "storage": "256GB",
    "color": "Gray",
    "rating": 4.7,
    "stock": 15
  },
  {
    "id": 3,
    "name": "OnePlus 12",
    "brand": "OnePlus",
    "price": 49999,
    "category": "Smartphone",
    "ram": "12GB",
    "storage": "256GB",
    "color": "Green",
    "rating": 4.6,
    "stock": 30
  },
  {
    "id": 4,
    "name": "POCO M7 5G",
    "brand": "POCO",
    "price": 9999,
    "category": "Smartphone",
    "ram": "6GB",
    "storage": "128GB",
    "color": "Blue",
    "rating": 4.3,
    "stock": 50
  },
  {
    "id": 5,
    "name": "Redmi Note 13",
    "brand": "Xiaomi",
    "price": 14999,
    "category": "Smartphone",
    "ram": "8GB",
    "storage": "128GB",
    "color": "White",
    "rating": 4.4,
    "stock": 35
  }
]







 const server = http.createServer((req, res) => {
    // console.log("hii");
    // // console.log("hello world");
    // console.log("url", req.url);
    // res.statusCode = 200;
    // // res.end("<h1>hello world , this is response from the server</h1>")
   
    // res.setHeader("Content-Type", "application/json");
    //  res.end(JSON.stringify({name:"manish", age: 22, city: "delhi" , hobbies: ["coding", "reading", "gaming"]}))


    // // res.end("hello world , this is response from the server");
    // console.log("request completed");


   let url = req.url

if(url === "/") {
res.end("<h1>Welcome to e commerce</h1> <mark>this is mark tag</mark>")

}else if(url === "/shoes") {
    res.end("<h1>Shoes</h1>")
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(shoes))
     

} else if(url === "/phones") {
    
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(phones))
} else{
    res.end("<h1>404 page not found</h1>")
}







 }); // return a new instance of the HTTP server


 server.listen(3000   , () => {
    console.log("Server is running on port 3000" ,3000);
 });

 console.log("Update")