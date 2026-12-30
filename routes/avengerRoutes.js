const express = require("express");

const router = express.Router();

const avengers = require("../data/avengers");

const {
    authorizeAdmin
} = require("../middleware/authorization");


//First end point to get all the avengers
router.get("/", (req, res) => {

    res.status(200).json(avengers);

});

//second end point to get the active avengers
router.get("/active", (req, res) => {

    const activeAvengers = avengers.filter(
        avenger => avenger.status === "active"
    );

    res.status(200).json(activeAvengers);

});



module.exports = router;