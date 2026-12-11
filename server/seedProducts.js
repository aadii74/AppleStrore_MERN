const Product = require('./models/Product');
const products = require('./data/products');

async function seedProducts() {
  const operations = products.map((product) => ({
    updateOne: {
      filter: { sku: product.sku },
      update: { $set: product },
      upsert: true
    }
  }));

  const result = await Product.bulkWrite(operations, { ordered: false });
  await Product.updateMany({ inStock: { $exists: false } }, { $set: { inStock: true } });

  return {
    total: products.length,
    inserted: result.upsertedCount,
    updated: result.modifiedCount
  };
}

module.exports = seedProducts;
