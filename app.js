const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

//
const cats = ["Frisdranken", "Warme dranken", "Alcoholische dranken"];
const products = [
["Fanta.jpg", "Coca-Cola.webp", "Spa Rood.jpg", "7up.avif", "Coca-Cola Zero.webp", "Cassis Zero.avif", "Dubbelfris.avif", "Rivella.avif", "Lipton Ice Tea Green Zero.avif"],
["Thee.jpg", "Latte Macchiato.jpg", "Koffie.jpg", "Cappuccino.avif"],
["Bavaria.png", "Wijn.jpg", "Advocaat.jpg"]
];
//



io.on("connection", (socket) => {


socket.on("order", (order) => {
//console.log(order);
//let naam = order[0];
//let best = order[1];
//best = best.split("_");
//best = products[best[0]][best[1]];
//console.log(`${naam}: ${best.split(".")[0]}`);
//io.emit("keuken", [naam, best.split(".")[0]])
console.log(order);
io.emit("keuken", order)
});


});


const port = process.env.PORT || 3000;

server.listen(port, () => {
console.log(`ok, ${port}`);
});