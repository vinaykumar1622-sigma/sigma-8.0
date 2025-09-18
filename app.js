const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
const ejs = require("ejs");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");


app.use(methodOverride("_method"));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.engine("ejs" , ejsMate);
app.use(express.static(path.join(__dirname,"public")));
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



app.get("/",(req,res)=>{
  res.send("hii i am root");
});

//index route

app.get("/listings", async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
});
// new route

app.get("/listings/new",(req,res)=>{
   res.render("listings/new.ejs");
})

// show route

app.get("/listings/:id", async (req,res)=>{
    let {id} = req.params;
   const listing = await Listing.findById(id);
   res.render("listings/show.ejs", {listing});
});

// create route

app.post("/listings", async (req,res)=>{
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");

});

// edit route

app.get("/listings/:id/edit", async (req,res)=>{
     let {id} = req.params;
   const listing = await Listing.findById(id);
   res.render("listings/edit.ejs", {listing});

});

// update route

app.put("/listings/:id", async (req,res)=>{
      let {id} = req.params;
      await Listing.findByIdAndUpdate(id, {...req.body.listing});
      res.redirect(`/listings/${id}`);

});

//Delete route

app.delete("/listings/:id", async (req,res)=>{
let {id} = req.params;
const deleteListing = await Listing.findByIdAndDelete(id);
console.log(deleteListing);
res.redirect("/listings")
})


// app.get("/testlisting", async (req,res)=>{
//     let sampleListing = new Listing({
//         title : "My new vella",
//         description : " by the bitch",
//         image: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&w=800&q=60",

//         price : 1200,
//         location : "calanggute , Goa",
//         country : " India"
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("successful testing");

// });

app.listen(8080,()=>{
    console.log("server is runing....");
});

