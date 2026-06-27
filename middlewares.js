const Listing = require("./models/listing.js");
const { listingSchema, reviewSchema } = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");
const Review = require("./models/review.js");



module.exports.isloggedIn = (req, res, next) => {
  if (!req.isAuthenticated()) {
    // save redirecyted url 
    req.session.returnTo = req.originalUrl;
    req.flash("error", "You must be logged in first!");
    return res.redirect("/login");
  }
  next();
};


module.exports.saveReturnTo = (req, res, next) => {
  if (req.session.returnTo) {
    res.locals.returnTo = req.session.returnTo;
  }
  next();
};

module.exports.isOwner = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);

  console.log("Listing owner:", listing.owner);
  console.log("Current user:", req.user._id);


    if(!listing.owner._id.equals(res.locals.currentUser._id)){
      req.flash("error", "You don't have permission to do that!");
      return res.redirect(`/listings/${id}`);
    }
  next();
};

module.exports.isReviewAuthor = async (req, res, next) => {
  let { id , reviewId } = req.params;
  let review = await Review.findById(reviewId);

    if(!review.author._id.equals(res.locals.currentUser._id)){
      req.flash("error", "You don't have permission to do that!");
      return res.redirect(`/listings/${id}`);
    }
  next();
};

module.exports.validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);

  if (error) {
    let msg = error.details.map((el) => el.message).join(",");

    throw new ExpressError(msg, 400);
  } else {
    next();
  }
};

module.exports.validateReview = (req, res, next) => {
  console.log("Review Body:", req.body);
    let { error } = reviewSchema.validate(req.body);
  
    if (error) {
      let msg = error.details.map((el) => el.message).join(",");
  
      throw new ExpressError(msg, 400);
    } else {
      next();
    }
};