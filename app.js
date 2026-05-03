if(process.env.NODE_ENV !="production"){
    require("dotenv").config();
}

console.log(process.env.SECRET);
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require('ejs-mate');
const ExpressError = require("./utils/ExpressError.js");
const session = require("express-session");
// const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
//connect to database
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
// const dbUrl = process.env.ATLASDB_URL;
const listingsRouter = require("./routes/listing.js");
const reviewsRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");



main()
.then(()=>{
    console.log("connected to DB");
})
.catch((err)=>{
    console.log(err);
});
async function main() {
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")));

// const store = MongoStore.create({
//     mongoUrl: dbUrl,
//     crypto: {
//         secret: "mysupersecretcode",
//     },
//     touchAfter: 24 * 3600,
// });

// store.on("error", () => {
//     console.log("ERROR in MONGO SESSION STORE", err);
// });

const sessionOptions = {
    secret : "mysupersecretcode",
    resave:false,
    saveUninitialized: false,
    cookie:{
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};

// app.get("/",(req,res)=>{
//     res.send("hi, i am a route")
// });
//

//
app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

//middleware
app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
})

// app.get("/demouser",async (req,res) => {
//     let fakeUser = new User({
//         email: "student@gmail.com",
//         username: "delta-student"
//     });

//     const registeredUser =await User.register(fakeUser, "helloworld");
//     res.send(registeredUser);
// })

app.use("/listings",listingsRouter);
app.use("/listings/:id/reviews", reviewsRouter);
app.use("/", userRouter);

app.use((req,res,next)=>{
    next(new ExpressError(404,"Page Not Found!"));
});
app.use((err, req, res, next) => {
    let {statusCode=500,message="Something went wrong!"} = err;
    res.status(statusCode).render("error.ejs",{message});
    // res.status(statusCode).send(message);
});

app.use(session({
  secret: "mysupersecret",
  resave: false,
  saveUninitialized: false
}));



app.listen(8080,()=>{
    console.log("server is listening to port 8080");
});


























// if (process.env.NODE_ENV !== "production") {
//     require("dotenv").config();
// }

// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const path = require("path");
// const methodOverride = require("method-override");
// const ejsMate = require("ejs-mate");

// const ExpressError = require("./utils/ExpressError.js");

// const session = require("express-session");
// const MongoStore = require("connect-mongo");
// const flash = require("connect-flash");

// const passport = require("passport");
// const LocalStrategy = require("passport-local");
// const User = require("./models/user.js");

// const listingsRouter = require("./routes/listing.js");
// const reviewsRouter = require("./routes/review.js");
// const userRouter = require("./routes/user.js");

// const dbUrl = process.env.ATLASDB_URL;

// // 🔗 CONNECT TO DB
// async function main() {
//     await mongoose.connect(dbUrl);
//     console.log("connected to DB");
// }
// main().catch(err => console.log(err));

// // ⚙️ VIEW ENGINE
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
// app.engine("ejs", ejsMate);

// // ⚙️ MIDDLEWARE
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// app.use(express.static(path.join(__dirname, "/public")));

// // 🔥 SESSION STORE
// const store = MongoStore.create({
//     mongoUrl: dbUrl,
//     crypto: {
//         secret: process.env.SECRET || "mysupersecretcode",
//     },
//     touchAfter: 24 * 3600,
// });

// // ✅ FIXED ERROR HANDLER FOR STORE
// store.on("error", (err) => {
//     console.log("SESSION STORE ERROR:", err);
// });

// // 🔐 SESSION CONFIG
// const sessionOptions = {
//     store,
//     secret: process.env.SECRET || "mysupersecretcode",
//     resave: false,
//     saveUninitialized: false,   // ✅ IMPORTANT
//     cookie: {
//         expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
//         maxAge: 7 * 24 * 60 * 60 * 1000,
//         httpOnly: true,
//     }
// };

// app.use(session(sessionOptions));
// app.use(flash());

// // 🔐 PASSPORT SETUP
// app.use(passport.initialize());
// app.use(passport.session());

// passport.use(new LocalStrategy({
//     usernameField: "username",
//     passwordField: "password",
// }, User.authenticate()));
// passport.serializeUser(User.serializeUser());
// passport.deserializeUser(User.deserializeUser());

// // 🌐 GLOBAL MIDDLEWARE
// app.use((req, res, next) => {
//     res.locals.success = req.flash("success");
//     res.locals.error = req.flash("error");
//     res.locals.currUser = req.user;
//     next();
// });

// // 🚀 ROUTES
// app.use("/listings", listingsRouter);
// app.use("/listings/:id/reviews", reviewsRouter);
// app.use("/", userRouter);

// // ❌ 404 HANDLER
// app.use((req, res, next) => {
//     next(new ExpressError(404, "Page Not Found!"));
// });

// // ❌ FINAL ERROR HANDLER (MOST IMPORTANT FIX)
// app.use((err, req, res, next) => {
//     if (res.headersSent) {
//         return next(err);   // 🔥 prevents crash
//     }

//     console.log("🔥 ERROR:", err);

//     let { statusCode = 500, message = "Something went wrong!" } = err;
//     res.status(statusCode).render("error.ejs", { message });
// });

// // 🚀 SERVER
// app.listen(8080, () => {
//     console.log("server is listening to port 8080");
// });