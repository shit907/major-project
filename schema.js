const joi = require("joi");
const review = require("./models/review");
const Joi = require("joi");

module.exports.listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().required().trim(),
        description: Joi.string().required().trim(),
        location: Joi.string().required().trim(),
        country: Joi.string().required().trim(),
        price: Joi.number().required().min(0),
        image: Joi.object({
            url: Joi.string().uri().allow("").required()
        }).required()
    }).required(),
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required()
    }).required(),
});

// const Joi = require("joi");

// module.exports.listingSchema = Joi.object({
    // listing: Joi.object({
        // title: Joi.string().required().trim(),
        // description: Joi.string().required().trim(),
        // location: Joi.string().required().trim(),
        // country: Joi.string().required().trim(),
        // price: Joi.number().required().min(0),
        // image: Joi.object({
            // url: Joi.string().uri().required(), 
        // }).required()
    // }).required(),
// });
// 
// module.exports.reviewSchema = Joi.object({
    // review: Joi.object({
    //    rating: Joi.number().required().min(1).max(5),
    //    comment: Joi.string().required(), 
    // }).required(),
// });
// 

// module.exports.listingSchema = joi.object({
    // listing : joi.object({
        // title: joi.string().required(),
        // description: joi.string().required(),
        // location: joi.string().required(),
        // country: joi.string().required(),
        // price: joi.number().required().min(0),
        // image: joi.string().allow("", null)
    // }).required()    
// });


// const Review = require("./models/review");
// const Listing = require("./models/listing");
// 
// module.exports.createReview = async (req, res) => {
//   const listing = await Listing.findById(req.params.id);
//   const review = new Review(req.body.review);
//   await review.save();
//   listing.reviews.push(review);
//   await listing.save();
//   res.redirect(`/listings/${listing._id}`);
// };
// 
