const mongoose = require('mongoose');

const foodSchema = new mongoose.schema({
    name: String,
    price: Number,
    cal: Number,
    img_url: String
});

module.exports = mongoose.model('Food',foodSchema);


