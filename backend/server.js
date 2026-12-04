const express = require("express");
const app=express();
const PORT=8000;
app.use(express.json());
const ticketRoutes=require("./routes/ticketRoutes");
app.use((req,res,next)=>{
  
        console.log("A new request recieved!"),
        next()


     

});


//root route
app.get("/",(req,res)=>{
    res.send("welcome to Customer-support-saas");
});

/*this is telling  the server thatwhenever url is /api/tickets it will transfer control to ticketRoutes
 file in router folder which will then decide when to execute which function*/
app.use("/api/tickets",ticketRoutes);

app.get("/api/users",(req,res)=>{
    res.json({
        success:true,
        message:"user fetched successfully",
        users:[]
    });
});
app.listen(PORT,()=>
{
    console.log(`Server started successfully on port ${PORT}`);
});



