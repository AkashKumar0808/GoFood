const express = require("express");
const router = express.Router();
const Order = require("../models/Orders");

router.post("/orderData", async(req,res)=>{
    let data = req.body.order_data;
    console.log(req.body);
    // console.log(local);
    await data.splice(0,0,{Order_date: req.body.order_date});
    console.log(req.body);
    let eId= await Order.findOne({'email': req.body.email});
    if(eId === null){
        try{
            await Order.create({
                email: req.body.email,
                order_data: [data] 
            }).then(()=>{
                res.json({success: true, message: "Order Placed Successfully"});
            })
        } catch(error){
            console.log("error in order Data .js:", error.message);
            res.send("Server Error",error.message);
        }
    }
    else{
        try{
            await Order.findOneAndUpdate({email: req.body.email},
                { $push: {order_data: data}}
            ).then(()=>{
                res.json({success:true, message: "Order Placed Successfully"});
            })
        } catch(error){
            res.send("Server Error",error.message);
        }
    }
});

router.post("/myorderData", async(req,res)=>{
    try{
        console.log("req.body in /myorderdata endpoint orderdata.ja backend ",req.body)
        let myData = await Order.findOne({"email":req.body.email})
            console.log("order Data recieved from mongo db : ",myData,req.body.email);
        res.json({orderData: myData});
    } catch(error){
        res.send({"Server Error":error.message,"array":[]});
    }
});

// router.get("/myorders", async(req,res)=>{
//     try{
//         // console.log(req.body)
//         // let myData = await Order.findOne({"email":req.body.email})
//         //     console.log("order Data recieved from mongo db : ",myData,req.body.email);
//         res.json({"orders": "This is my orders route"});
//     } catch(error){
//         res.send({"Server Error":error.message,"array":[]});
//     }
// });


module.exports = router;