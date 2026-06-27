const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');

const MONGO_URL = "mongodb://localhost:27017/wanderlust";

async function main(){
    await mongoose.connect(MONGO_URL);
}

main().then(()=>{
    console.log("Database connection successful");
}).catch((err) =>{
    console.error("Database connection error:", err);
})

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner: "6a2829cd1e2f32241c99b4df", // Replace with actual user ID
    }));
    await Listing.insertMany(initData.data);
}

initDB();