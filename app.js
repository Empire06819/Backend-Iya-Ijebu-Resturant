const express = require("express");
const app = express();

const connectDB = require("./Config/Database");
const userRoutes = require("./Routes/UserRoutes");
require('dotenv').config();

// Connect to Database
connectDB();
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

//middleware
app.use(express.json());

// Start the server
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
}); 