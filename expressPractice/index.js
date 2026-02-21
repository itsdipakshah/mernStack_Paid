import express from "express";
const app = express()
const  PORT = 3000

//Define a sample route 
app.get('/', (req, res)=>{
    res.send('I am doing express js practicee for my better performance in backend development an di love it so muuch ');
})

//Dynanic route
app.get('/user/:name/:id', express.json,(req, res)=>{
    const {name , id} = req.params
    res.json({
        name, 
        id
    });
})

/*
// catch all route for invalid URL

app.get('*', express.json, (req,res)=>{
       res.send('sorry , this is an invalid URL!')
})

app.get("/about", (req , res)=>{
     res.send("I am in about page");
});

app.get("/contact", (req , res)=>{
     res.send("I am in contact page");
});


*/

//start a server using call back function 

app.listen(PORT ,()=>{
    console.log(`Running a server  in http://localhost:${PORT}`);
    
})