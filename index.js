const express = require("express");

const app = express();

const PORT = 3000;

const logger = require("./middleware/logger");

const avengerRoutes =
    require("./routes/avengerRoutes");
    
app.use(express.json());

app.use(logger);


app.use("/api/avengers", avengerRoutes);

app.get("/", (req, res) => {
    res.send("S.H.I.E.L.D. Server Running");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});



 