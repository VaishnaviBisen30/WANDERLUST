const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isloggedIn, isOwner, validateListing } = require("../middlewares.js");
const listingController = require("../controllers/listing.js");
const multer  = require('multer')
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage: storage });

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isloggedIn,
    validateListing,
    upload.single('listing[image]'),
    wrapAsync(listingController.createListing),
  );

// NEW ROUTE
router.get("/new", isloggedIn, listingController.renderNewForm);

router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(isloggedIn, isOwner, upload.single('listing[image]'),validateListing, wrapAsync(listingController.updateListing))
  .delete(
    isloggedIn,
    isOwner,
    wrapAsync(listingController.deleteListing),
  );

// EDIT ROUTE
router.get(
  "/:id/edit",
  isloggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm),
);

module.exports = router;
