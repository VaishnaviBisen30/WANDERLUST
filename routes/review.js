const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const { validateReview, isloggedIn , isReviewAuthor} = require("../middlewares.js");
const reviews = require("../controllers/reviews.js");

// console.log("validateReview =", validateReview);
// console.log("isloggedIn =", isloggedIn);
// console.log("wrapAsync =", typeof wrapAsync);

// REVIEW ROUTE
//POST
router.post(
  "/",
  (req, res, next) => {
    console.log("POST REVIEW ROUTE HIT");
    next();
  },
  isloggedIn,
  validateReview,
  wrapAsync(reviews.postReview),
);

//DELETE ROUTE
router.delete(
  "/:reviewId",
  isloggedIn,
  isReviewAuthor,
  wrapAsync(reviews.deleteReview),
);

module.exports = router;
