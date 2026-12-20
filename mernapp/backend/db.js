const mongoose = require("mongoose");
const dotenv=require("dotenv");
dotenv.config();
const mongoURI = process.env.MongoDB_Connection_String;
const mongoDB = async () => {
  try {
    const res =await mongoose.connect(mongoURI);
    // console.log("await mongourl in db.js ",res.connection);

    console.log("connected to the database successfully");
    
    
    // Fetching Food_items 
    const fetched_data = await mongoose.connection.db.collection("food_items");
    // console.log("connected to the database successfully");
    const data = await fetched_data.find({}).toArray();
    // console.log("data",data);
    
    console.log("Food Items Count in db.js:", data.length);
    // Fetching foodcategory
    const foodCategory = await mongoose.connection.db.collection("foodCategory");
    const catData = await foodCategory.find({}).toArray();
        // console.log("catData",catData);
      global.food_items = data;
          global.foodCategory =catData;
        
    
    
    // console.log(global.food_items);
  } catch (error) {
    console.log("Mongo Error: ", error);
  }
};

module.exports = mongoDB;
