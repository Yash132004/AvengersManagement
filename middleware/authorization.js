const authorizeAgent = (req, res, next) => {

    const role = req.headers["x-role"];

    if (role !== "shield-agent") {
        return res.status(403).json({
            message: "Access denied. S.H.I.E.L.D. agents only."
        });
    }

    next();
};


const authorizeAdmin = (req, res, next) => {

    const role = req.headers["x-role"];

    if (role !== "admin") {
        return res.status(403).json({
            message: "Admin access required."
        });
    }

    next();
};


module.exports = {
    authorizeAgent,
    authorizeAdmin
};