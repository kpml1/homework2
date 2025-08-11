const express = require('express');
const router = express.Router();
const Food = require('../models/Food');

router.get('/', async (req, res) => {
try{
    const foods = await Food.find();
    res.json(foods);
} catch(err) {

    res.status(500).json({error: 'מאכלים'});

}
});

module.exports = router;