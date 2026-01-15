const swaggerAutogen = require('swagger-autogen')();

const doc = {
    info: {
        title: 'Room-Booking API',
        description: 'API สำหรับจัดการจองห้อง'
    },
    host: 'localhost:4000',
    schemes: ['http']
};

const outputFile = './swagger-output.json';
const app = ['./src/index.js'];

swaggerAutogen(outputFile, app, doc)