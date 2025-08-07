const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');


const jobsRouter = require('./routes/jobs.routes');
const errorHandler = require('./middlewares/errorHandler');


// Load environment variables
dotenv.config();

const port = process.env.PORT || 3000;

// Middleware
const app = express();
app.use(cors());
app.use(express.json());


// Error handling middleware
app.use(errorHandler);


// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});



// Routes
app.use('/jobs', jobsRouter);






// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('Connected to MongoDB');
    // Start server after successful database connection
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  });
  