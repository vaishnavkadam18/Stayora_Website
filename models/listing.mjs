import mongoose from "mongoose";
const Schema = mongoose.Schema;
import Review from "./reviews.mjs";
import Joi from "joi";



const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },

    description: {
        type: String
    },

    image: {
        filename: {
            type: String,
            default: "listingimage"
        },

        url: {
            type: String,
            default: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        }
    },

    price: {
        type: Number
    },

    location: {
        type: String
    },

    country: {
        type: String
    },
    reviews:[
      {
        type: Schema.Types.ObjectId,
        ref:"reviews"
      },  
    ],

    owner:{
        type: Schema.Types.ObjectId,
        ref: "User",
    },

});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id : {$in: listing.reviews}})
    }
});

const Listing = mongoose.model("Listing", listingSchema);

export default Listing;