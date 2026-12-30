const express = require("express");

const router = express.Router();

const avengers = require("../data/avengers");

const {
    authorizeAdmin
} = require("../middleware/authorization");


//First end point to get all the avengers
// router.get("/", (req, res) => {

//     res.status(200).json(avengers);

// });

//End-Point for minimum power avenger:
router.get("/", (req, res) => {

    const { minPower } = req.query;

    if (minPower === undefined) {
        return res.status(200).json(avengers);
    }

    const power = Number(minPower);

    if (!Number.isFinite(power)) {
        return res.status(400).json({
            message: "Invalid minimum power"
        });
    }

    const result = avengers.filter(
        avenger => avenger.power >= power
    );

    res.status(200).json(result);

});

//second end point to get the active avengers
router.get("/active", (req, res) => {

    const activeAvengers = avengers.filter(
        avenger => avenger.status === "active"
    );

    res.status(200).json(activeAvengers);

});

//end-point for inactive Avengers
router.get("/inactive", (req, res) => {

    const inactiveAvengers = avengers.filter(
        avenger => avenger.status === "inactive"
    );

    res.status(200).json(inactiveAvengers);

});


//Fourth end point to get avengers by ID:
router.get("/:id", (req, res) => {

    const id = Number(req.params.id);

    const avenger = avengers.find(
        a => a.id === id
    );

    if (!avenger) {
        return res.status(404).json({
            message: "Avenger not found"
        });
    }

    res.status(200).json(avenger);

});



module.exports = router;