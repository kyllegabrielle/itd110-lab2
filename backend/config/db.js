const { createClient } = require('redis');

const client = createClient({
  url: process.env.REDIS_URL
});

client.on('error', (err) => console.error('Redis error:', err));

const connectDB = async () => {
  await client.connect();
  console.log('Redis Connected');
};

module.exports = { connectDB, client };