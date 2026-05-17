const express = require('express');
const bodyParser = require('body-parser');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(bodyParser.json());
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/shopdb';

let productsCollection;

async function start() {
  const client = new MongoClient(mongoUri);
  await client.connect();
  const db = client.db();
  productsCollection = db.collection('products');

  app.get('/products', async (req, res) => {
    const products = await productsCollection.find().toArray();
    res.json(products);
  });

  app.get('/products/:id', async (req, res) => {
    const product = await productsCollection.findOne({ _id: new ObjectId(req.params.id) });
    if (!product) return res.status(404).json({ error: 'Not found' });
    res.json(product);
  });

  app.post('/products', async (req, res) => {
    const data = req.body;
    const result = await productsCollection.insertOne(data);
    res.status(201).json({ id: result.insertedId, ...data });
  });

  app.put('/products/:id', async (req, res) => {
    const data = req.body;
    await productsCollection.updateOne({ _id: new ObjectId(req.params.id) }, { $set: data });
    res.json({ id: req.params.id, ...data });
  });

  app.delete('/products/:id', async (req, res) => {
    await productsCollection.deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ success: true });
  });

  app.listen(3001, () => console.log('Product service started on port 3001'));
}

start().catch(err => {
  console.error(err);
  process.exit(1);
});
