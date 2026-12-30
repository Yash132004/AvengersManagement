const logger = (req, res, next) => {

    const timestamp = new Date().toLocaleString();

    console.log(
        `${req.method} ${req.originalUrl} | ${timestamp}`
    );

    next();
};

module.exports = logger;