require('dotenv').config();
const express = require('express');
const app = express();
const swaggerUi = require('swagger-ui-express');
const swaggerFile = require('../swagger-output.json');
const bodyParser = require('body-parser');
const roomRoutes = require('./routes/room.route');
const userRoutes = require('./routes/user.routes');

const cors = require('cors');
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));

app.use('/rooms', roomRoutes);
app.use('/users', userRoutes)

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to the Room Booking API',
    endpoints: {
      documentation: `https://localhost:${PORT}/api-docs`,
      rooms: `https://localhost:${PORT}/rooms`
    }
  });
});

app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'The requested API route was not found'
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});