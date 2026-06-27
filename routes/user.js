const express = require("express");
const router = express.Router();
const user = require("../models/user.js");
const WrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const passport = require("passport");
const { saveReturnTo } = require("../middlewares.js");
const users = require("../controllers/users.js");

router
  .route("/signup")
  .get(users.renderSignupForm)
  .post(WrapAsync(users.signup));

router
  .route("/login")
  .get(users.renderLoginForm)
  .post(
    saveReturnTo,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    users.login,
  );
router.get("/login", users.renderLoginForm);

router.get("/logout", users.logout);

module.exports = router;
