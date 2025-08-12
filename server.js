const express = require('express');

const sequelize = require('./Middleware/dbSQL'); 

const userSQLRoutes = require("./Routes/UserMySqlRoutes");
// const Product = require('./Models/ProductModelSQL');
// const Order = require('./Models/OrderModelSQL');

const app = express();

// Middleware
app.use(express.json());
// connectDB();

// Routes

app.use('/api/usersSQL', userSQLRoutes);




(async () => {
  try {
    await sequelize.authenticate();
    console.log('MySql connected successfully');

    // Sync models
    await sequelize.sync({ alter: true }); 
    console.log('Models synchronized successfully');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
})();


app.listen(5000, () => {
  console.log("Server connected on port 5000");
});