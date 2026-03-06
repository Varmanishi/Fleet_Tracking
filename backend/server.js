const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

require("./db/DB"); 

const startGPSStream = require("./Services/gpsStreamer");
const vehicleRoutes = require("./api/route");

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET","POST","PUT","DELETE"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

app.get("/", (req,res)=>res.send("Fleet API Working"));
app.use("/api/vehicles", vehicleRoutes);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET","POST"]
  }
});

global.io = io;

io.on("connection", (socket) => {
  console.log("Web client connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

const PORT = 3000;

async function startServer() {
  try {

    await startGPSStream(io);

    server.listen(PORT, "0.0.0.0", () =>
      console.log(`API + Socket running on ${PORT}`)
    );

  } catch (err) {
    console.error("Server start failed:", err);
  }
}

startServer();