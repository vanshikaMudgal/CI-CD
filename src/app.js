const express = require('express');
const healthRoutes = require('./routes/healthRoutes');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Routes
app.use('/health', healthRoutes);

// Start server only if this is the main module
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;