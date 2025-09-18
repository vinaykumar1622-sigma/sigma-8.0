const mongoose = require("mongoose");
const schema = mongoose.Schema;

const listingSchema = new schema({
    title:{
    type:String,
    required:true,
},
    description:{
        type:String,
    },
image: {
  type: String,
  default:  'https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60',
  set: (v) => (!v || v.trim() === "") ?  'https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60' : v
},
    price : {
        type : Number,
       required:true,
        default:0
    },
    location : {
        type : String,
    },
    country : {
        type : String,
    }
});

const Listing = mongoose.model("Listing",listingSchema);
module.exports = Listing;