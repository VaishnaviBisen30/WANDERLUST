if (process.env.NODE_ENV !== "production") {
  require("dotenv").config();
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

const ExpressError = require("./utils/ExpressError.js");

const dbUrl = process.env.ATLASDB_URL;

// DATABASE CONNECTION
main()
  .then(() => {
    console.log("Database connection successful");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

// VIEW ENGINE
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.engine("ejs", ejsMate);

const store = MongoStore.create({
  mongoUrl: dbUrl,
  crypto: {
    secret: process.env.SECRET,
  },
  touchAfter: 24 * 3600,
});

store.on("error", (error) => {
  console.log("Error in mongo session store", error);
});

const sessionOptions = {
  store,
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: true,
  cookie: {
    httpOnly: true,
    expires: Date.now() + 1000 * 60 * 60 * 24 * 7,
    maxAge: 1000 * 60 * 60 * 24 * 7,
  },
};

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

// store user data in session
passport.serializeUser(User.serializeUser());

// remove user data from session
passport.deserializeUser(User.deserializeUser());

// MIDDLEWARES
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  res.locals.currentUser = req.user;
  next();
});

// app.get("/fakeUser", async (req, res) => {
//   const user = new User({ email: "fake@example.com",username: "fakeUser" });
//   let result = await User.register(user,"password");
//   res.send(result);
// });

// ROUTES

app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/listings", listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);

app.get("/", (req, res) => {
  res.redirect("/listings");
});

app.use("/", userRouter);
app.use("/", userRouter);

// // HOME ROUTE
// app.get("/", (req, res) => {
//   res.send("Hello its the beginning of new project");
// });

// 404 ROUTE
app.use((req, res, next) => {
  next(new ExpressError("Page Not Found", 404));
});

// ERROR HANDLER
app.use((err, req, res, next) => {
  let { statusCode = 500 } = err;

  if (!err.message) {
    err.message = "Something went wrong!";
  }

  res.status(statusCode).render("error.ejs", { err });
});

// SERVER
app.listen(8000, () => {
  console.log("Server is running on port 8000");
});
