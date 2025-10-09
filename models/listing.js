const mongoose = require("mongoose");
const schema = mongoose.Schema;
const Review = require("./review.js");
const { ref } = require("joi");
const user = require("./user.js");

const listingSchema = new schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  image: {
    url: String,
    filename: String,
  },
  price: {
    type: Number,
    required: true,
    default: 0,
  },
  location: {
    type: String,
  },
  country: {
    type: String,
  },
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "review",
    },
  ],
  owner: {
    type: schema.Types.ObjectId,
    ref: "User",
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
  const listingSchema = new schema({
  // ...existing fields...
  geometry: {
    type: {
      type: String,
      enum: ['Point'],
      required: true,
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true
    }
  },
  // ...remaining fields...
});
// Iske baad index bhi add karen:
listingSchema.index({ geometry: '2dsphere' });

});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
