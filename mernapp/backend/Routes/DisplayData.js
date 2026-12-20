const express = require("express");
const router = express.Router();

const logger = (req, res, next) => {
  console.log("displayData.js Middleware executed");
  next();
};

router.use(logger);

router.get("/foodData",(req,res)=>{
    router.use(logger);
    try {
        console.log("Printing Global.foodItems length in /api/displaydata", global.food_items.length);
        res.send([global.food_items,global.foodCategory]);
    } catch (error) {
        // console.error(error.message);
        res.send("Server error");
    }
});

module.exports = router;