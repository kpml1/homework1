const phoneR = require('./phones');

// הגדרת כל הראוטים באפליקציה
exports.routesInit = (app) => {
  app.use('/phones',phoneR);

}

