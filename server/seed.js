require('dotenv').config();
const connectDB = require('./config/db');
const seedProducts = require('./seedProducts');

(async () => {
  try {
    await connectDB();
    const result = await seedProducts();
    console.log(
      `Products seeded: ${result.total} total (${result.inserted} inserted, ${result.updated} updated)`
    );
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error.message);
    process.exit(1);
  }
})();
