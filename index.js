const express = require('express');
const mongoose = require('mongoose');
const Product=require('./models/products.models.js');
const productRoute=require("./routes/product.routes.js")
const app = express();

//midlleware
app.use(express.json());
app.use(express.urlencoded({extended:false}));

//routes
app.use("/api/products",productRoute);

app.get('/',(req,res)=>{
    res.send("Hello from Node API Updated ")
});

mongoose.connect('mongodb+srv://Admin:prakash2005@cluster0.8zlnlsz.mongodb.net/?appName=Cluster0')
.then(() => {
    console.log('Connected!');
    app.listen(3000,()=>{
        console.log('Server is running on port 3000');
    });
})
.catch(() =>{
    console.log("Failed!");
});