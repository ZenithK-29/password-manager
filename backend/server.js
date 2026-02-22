const express = require('express')
const dotenv = require('dotenv')
const { MongoClient } = require('mongodb');
const bodyparser = require('body-parser')
const cors = require('cors')
dotenv.config()


// Connection URL
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passOP';
const app = express()
const port = 3000

app.use(cors())
app.use(bodyparser.json())

client.connect()

//Get all the passwords
app.get('/', async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.find({}).toArray();
  console.log('Found documents =>', findResult);
  res.json(findResult)
})

// Save a password
app.post('/', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.insertOne(password);
  console.log('Found documents =>', findResult);
  res.json({"success": true, result: findResult})
})

// Delete password by id
app.delete('/', async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection('passwords');
  const findResult = await collection.deleteOne(password);
  console.log('Found documents =>', findResult);
  res.json({"success": true, result: findResult})
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
