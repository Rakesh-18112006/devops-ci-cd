import "dotenv/config";
import { WebSocketServer } from "ws";

import { client } from "@repo/db/client";

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws: any) => {
  client.user.create({
    data: {
      username: "rakesh_" + Math.random().toString(),
      email: "rakesh_" + Math.random().toString(),
    },
  });
  ws.send("Hello from WebSocket Server!");
});
