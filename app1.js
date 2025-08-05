const express = require("express");
const path = require("path");
const http = require("http");

const {routesInit} = require("./routes/configRoutes")

const app = express();

app.use(express.static(path.join(__dirname,"public")))

routesInit(app)

const server = http.createServer(app);
server.listen(3001);

console.log("express run http://localhost:3001/phones")