const express = require('express');
const bodyParser = require('body-parser');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(bodyParser.json());
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/shopdb';

let ordersCollection;

async function start() {
  const client = new MongoClient(mongoUri);
  await client.connect();
  const db = client.db();
  ordersCollection = db.collection('orders');

  app.get('/orders', async (req, res) => {
    const orders = await ordersCollection.find().toArray();
    res.json(orders);
  });

  app.get('/orders/:id', async (req, res) => {
    const order = await ordersCollection.findOne({ _id: new ObjectId(req.params.id) });
    if (!order) return res.status(404).json({ error: 'Not found' });
    res.json(order);
  });

  app.post('/orders', async (req, res) => {
    const data = req.body;
    const result = await ordersCollection.insertOne(data);
    res.status(201).json({ id: result.insertedId, ...data });
  });

  app.put('/orders/:id', async (req, res) => {
    const data = req.body;
    await ordersCollection.updateOne({ _id: new ObjectId(req.params.id) }, { $set: data });
    res.json({ id: req.params.id, ...data });
  });

  app.delete('/orders/:id', async (req, res) => {
    await ordersCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ success: true });
  });

  app.listen(3002, () => console.log('Order service started on port 3002'));
}

start().catch(err => {
  console.error(err);
  process.exit(1);
});
