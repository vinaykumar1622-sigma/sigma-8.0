const mongoose = require("mongoose");
const initData = require("../init/data.js");
const listing = require("../models/listing.js");

main()
.then(()=>{
    console.log("conected to db.");
})
.catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust1")
};

const initDB = async ()=>{
    await listing.deleteMany({});
    await listing.insertMany(initData.data);
    console.log("data was initialized");
};

initDB();