const getAllTickets=(req,res)=>{
    res.status(200).json({
        success:true,
        message:"Tickets fetched succesfully!",
        tickets:[]
    });
};
const createTicket=(req,res)=>{
    
    const {title,description,priority}=req.body||{};
    if(!title||!title.trim()||!description||!description.trim()||!priority){
        return res.status(400).json({
            success:false,
            message:"ALL FIELDS REQUIRED!"
        });

    }
    

const allowedPriorities=["low","medium","high"];
if(!allowedPriorities.includes(priority)){
    return res.status(400).json({
    success:false,
    message:"INVALID PRIORITY"});
}
res.status(201).json({
    success:true,
    message:"Ticket created successfully",
    ticket:{
        title,
        description,
        priority
    }
});
};
module.exports={
    getAllTickets,
    createTicket

};
