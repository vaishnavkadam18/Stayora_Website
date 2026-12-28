import Listing from "./models/listing.mjs";
import Review from "./models/reviews.mjs"; // ✅ Add this import

export const isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to create a listing!");
        return res.redirect("/login");
    }
    next();
};

export const saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

export const isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing || !listing.owner || !listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

export const isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    // ✅ Added !review and !review.author guards to prevent crashes on old reviews
    if (!review || !review.author || !review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not Author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
};
