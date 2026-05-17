const express = require('express');
const bodyParser = require('body-parser');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(bodyParser.json());
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/shopdb';

let customersCollection;

async function start() {
  const client = new MongoClient(mongoUri);
  await client.connect();
  const db = client.db();
  customersCollection = db.collection('customers');

  app.get('/customers', async (req, res) => {
    const customers = await customersCollection.find().toArray();
    res.json(customers);
  });

  app.get('/customers/:id', async (req, res) => {
    const customer = await customersCollection.findOne({ _id: new ObjectId(req.params.id) });
    if (!customer) return res.status(404).json({ error: 'Not found' });
    res.json(customer);
  });

  app.post('/customers', async (req, res) => {
    const data = req.body;
    const result = await customersCollection.insertOne(data);
    res.status(201).json({ id: result.insertedId, ...data });
  });

  app.put('/customers/:id', async (req, res) => {
    const data = req.body;
    await customersCollection.updateOne({ _id: new ObjectId(req.params.id) }, { $set: data });
    res.json({ id: req.params.id, ...data });
  });

  app.delete('/customers/:id', async (req, res) => {
    await customersCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ success: true });
  });

  app.listen(3003, () => console.log('Customer service started on port 3003'));
}

start().catch(err => {
  console.error(err);
  process.exit(1);
});
