// start sercer
require("dotenv").config({ path: "../.env" });
const app = require("./src/app");
const connectDB = require("./src/db/db");

// Start server only after DB connection
connectDB().then(() => {
    app.listen(3000, () => {
        console.log("Server is running on port 3000");
    });
});