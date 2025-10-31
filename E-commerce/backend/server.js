import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import seedRouter from './routes/seedRoutes.js';
import productRouter from './routes/productRoutes.js';
import userRouter from './routes/userRoutes.js';
import orderRouter from './routes/orderRoutes.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url'; // Added for ES Module __dirname equivalent

dotenv.config();

// console.log("MONGODB_URI:", process.env.MONGODB_URI);


// Main entry point for the backend -
// Sets up the Express application, connects to MongoDB, initializes data scraping from 'cloths.json' to populate the database, 
// defines routes for different components (products, users, orders), 
// serves static files for the frontend, provides an API endpoint for the PayPal client ID, and includes error handling. 

dotenv.config();

const app = express();


// Database Connection:
// Connect to a MongoDB Atlas cluster, a cloud-based MongoDB service provided by MongoDB.
// Commonly used in production environments for its scalability, reliability, and managed features.
// Syntax of: MONGODB_URI = "mongodb+srv://<username>:<password>@<clusterName>.mongodb.net/?retryWrites=true&w=majority";
mongoose
  .connect(process.env.MONGODB_URI)
  .then ( () => {
    console.log('connected to db');
    // Data Scraping - Read data from 'cloths.json' and inserts it into 'products' collection in MongoDB
    // Use fs.readFile to read the JSON data, parse it, and insert each product into the collection.
    fs.readFile('cloths.json', async (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      const products = JSON.parse(data);
      const db = mongoose.connection;
      const collection = db.collection('products');

      for (const product of products) {
        try {
          await collection.updateOne(
            { slug: product.slug },
            { $setOnInsert: product },
            { upsert: true }
          );
        } catch (err) {
          console.error("Insert error:", err.message);
        }
      }
    });
  })
  .catch((err) => {
    console.log(err.message);
  });

  
app.use (express.json ());
app.use (express.urlencoded ({ extended: true }));


// API endpoint to return clientID for PayPal
app.get ('/api/keys/paypal', (req, res) => {  
  res.send (process.env.PAYPAL_CLIENT_ID || 'sb'); // Send PayPal client ID (from .env file)
});

app.use ('/api/seed', seedRouter);                
app.use ('/api/products', productRouter);       
app.use ('/api/users', userRouter);
app.use ('/api/orders', orderRouter);

const __filename = fileURLToPath(import.meta.url);
const __dirname_server = path.dirname(__filename);
const __dirname = path.resolve();


// ========================================================================
// 🚨 CRITICAL FIX: STATIC IMAGE SERVING 🚨
// This maps the URL path /images (used in data.js) to the local folder 
// where your image files (i1.jpg, p1.jpg, etc.) reside.
// We are trying two path resolution strategies:
// 1. Relative to the server.js file directory (__dirname_server)
// 2. Relative to the project root (__dirname)
// ========================================================================

// Strategy 1: Path relative to the current file (server.js is in 'backend')
const staticImagePathRelative = path.join(__dirname_server, 'images');

// Strategy 2: Path relative to the project root (assuming path.resolve() returns the root)
const staticImagePathRoot = path.join(__dirname, 'backend', 'images');

// Log both paths to help you debug in your terminal
console.log('DEBUG: Server file directory:', __dirname_server);
console.log('DEBUG: Project root directory:', __dirname);
console.log('DEBUG: Image Path (Relative Strategy):', staticImagePathRelative);
console.log('DEBUG: Image Path (Root Strategy):', staticImagePathRoot);

// Use the path that is relative to the server.js file itself, which is often more reliable
// when running the server from a script in a different directory (like npm start/dev).
app.use('/images', express.static(staticImagePathRelative));
// ========================================================================


app.use (express.static (path.join(__dirname, '/frontend/build')));

// '*' means any path not matched by previous routes
// commonly used for routing, To catch-all route ensures that the server returns the main file for any URL
app.get ('*', (req, res) =>
  res.sendFile (path.join(__dirname, '/frontend/build/index.html'))
);

app.use((err, req, res, next) => {
  console.log(err.stack);
  res.status(500).send({ message: err.message });
});


const port = process.env.PORT || 5000;
app.listen(port, () => {
  console.log(`serve at http://localhost:${port}`);
});
