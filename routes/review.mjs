import express from "express"
const router = express.Router({mergeParams:true})
import ExpressError from "../utils/expressErrors.js"
import wrapAsync from "../utils/wrapAsync.js";
import { reviewSchema } from "../schema.mjs"
import Review from "../models/reviews.mjs"
import listing from "../models/listing.mjs"
import { isLoggedIn,isReviewAuthor } from "../middleware.mjs";

const validateReview = (req,res,next)=>{
    let {error} = reviewSchema.validate(req.body); 
    if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg)
    }else{
        next();
    }
}

// review view route
router.post("/",isLoggedIn,validateReview, wrapAsync(async(req,res)=>{
    let Listing = await listing.findById(req.params.id)
    let newReview = new Review(req.body.review)
    newReview.author = req.user._id
    Listing.reviews.push(newReview)
    
    await newReview.save()
    await Listing.save()
    req.flash("success","New Review is Created !!")
    res.redirect(`/listings/${Listing._id}`)

}))

//reviews delete route
router.delete("/:reviewId",isLoggedIn,isReviewAuthor,wrapAsync(async(req,res)=>{
    let { id, reviewId} = req.params;

    await listing.findByIdAndUpdate(id,{$pull: {reviews : reviewId}})
    await Review.findByIdAndDelete(reviewId)
    req.flash("success","Review is Deleted !!")    
    res.redirect(`/listings/${id}`)
}))


export default router;