//import 
const express=require('express');

//create an instance of express
const app=express();

//routes
app.get('/',(req,res)=>{
    res.send('Hello From Express Server');
});

//attach the server to a port
app.listen(8000,()=>{
    console.log(`Server is running on port: http://localhost:8000`);
});