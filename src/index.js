const express = require("express");
const mongoose = require("mongoose");
const redis = require("redis");

// connect to Redis
const redisClient = redis.createClient({
  url: 'redis://redis:6379',
});
redisClient.on('error', (err) => {
  console.error('Redis error:', err);
});
redisClient.on('connect', () => {
  console.log('Connected to Redis...');
});

redisClient.connect()


//connect db 
const dbUsername = 'root';
const dbPassword = 'example';
const dbHost = 'mongo';
const dbPort = '27017';
const dbName = 'mongodatabase';
 
const dbURI = `mongodb://${dbUsername}:${dbPassword}@${dbHost}:${dbPort}/${dbName}?authSource=admin`;

mongoose.connect(dbURI).then(() => {
  console.log("Connected to MongoDB...");
}).catch((err) => {
  console.error("Error connecting to MongoDB:", err);
});

const port = process.env.PORT || 4000;
const app = express();

app.get("/", (req, res) => {
  redisClient.set("mykey", "Hello from Redis!")
  res.send("<h1>Hello World! hi one way  Marwan byeeSDe</h1>")});

app.get("/item", async (req, res) => {
  let key = await redisClient.get("mykey")
  res.send(`<h1>Hello World! Items page</h1> <h2>Redis key value: ${key}</h2>`)});

app.listen(port, () => console.log(`App is up and running on port ${port}`));
