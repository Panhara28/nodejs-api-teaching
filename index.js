const express = require("express");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
// Create Web server
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Global Middleware
app.use((req, res, next) => {
  console.log("Gobal Middle");
  next();
});
app.use(authRoutes);
app.use(userRoutes);

// Setup web server listen on any port

app.listen(8080, () => {
  console.log("App is running on port 8080");
});
