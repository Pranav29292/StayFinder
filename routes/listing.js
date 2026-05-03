const express = require("express");
const router = express.Router();
const app = express();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listings.js");
const multer  = require('multer');
const{storage} = require("../cloudConfig.js")
const upload = multer({storage})

router.route("/")
.get( wrapAsync(listingController.index))
.post( isLoggedIn, upload.single('listing[image]'),wrapAsync(listingController.createListing));
//New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);

//search 
router.get("/search", wrapAsync(async (req, res) => {
    let { query } = req.query;

    if (!query) {
        return res.redirect("/listings");
    }

    const listings = await Listing.find({
        $or: [
            { title: { $regex: query, $options: "i" } },
            { location: { $regex: query, $options: "i" } },
            { country: { $regex: query, $options: "i" } }
        ]
    });

    res.render("listings/index", { allListings: listings });
}));

router.route("/:id")
.get( wrapAsync(listingController.showListing))
.put(isLoggedIn, isOwner, upload.single('listing[image]'),validateListing, wrapAsync(listingController.updatelistings))
.delete( isLoggedIn, isOwner, wrapAsync(listingController.destroylistings));

//Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));


module.exports = router;