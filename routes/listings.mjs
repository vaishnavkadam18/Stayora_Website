import express from "express"
import listing from "../models/listing.mjs"
import wrapAsync from "../utils/wrapAsync.js";
import ExpressError from "../utils/expressErrors.js";
import { listingSchema,} from "../schema.mjs"
import { isLoggedIn, isOwner } from "../middleware.mjs";
import Listing from "../models/listing.mjs";

const router = express.Router()


const validListing = (req,res,next)=>{
    let {error} = listingSchema.validate(req.body); 
    if(error){
        let errMsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(400,errMsg)
    }else{
        next();
    }
}


// Index Route
router.get("/", wrapAsync(async (req, res) => {
    const alllisting = await listing.find({});
    res.render("listings/index.ejs", {
        alllisting
    });
}));

//new route
router.get("/new", isLoggedIn, (req, res) => {
    res.render("listings/new.ejs");
});


// Show Route
router.get("/:id", wrapAsync(async (req, res) => {
    let { id } = req.params;

    const individualListing = await listing.findById(id)
        .populate({path: "reviews", populate:{ path :"author"},})
        .populate("owner");

    if (!individualListing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    
    res.render("listings/show.ejs", {
        listing: individualListing
    });
}));




//create route
router.post("/",isLoggedIn,validListing,wrapAsync(async(req,res,next)=>{
    const newListing = new listing(req.body.listing);
    console.log (req.user)
    newListing.owner = req.user._id
    await newListing.save();
    req.flash("success","New Listing is Created !!")
    res.redirect("/listings"); 
}))

//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let { id } = req.params;
    const individualListing = await listing.findById(id);
    if (!individualListing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings"); 
    }
    res.render("listings/edit.ejs",{individualListing})

}))

//update route
router.put("/:id",isLoggedIn,isOwner,validListing,wrapAsync(async(req,res)=>{
    let { id } = req.params;
    await listing.findByIdAndUpdate(id,{...req.body.listing})
    req.flash("success","Listing is Updated !!")
    res.redirect(`/listings/${id}`)
}))

//delete route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(async(req,res)=>{
    let { id } = req.params;
    let deleteListing = await listing.findByIdAndDelete(id)
    req.flash("success","Listing is Deleted")
    res.redirect("/listings")
}));

export default router;