import { Hono } from "hono";
import { userRoutes } from "./routes/userRoutes";
import { postRoutes } from "./routes/postRoutes";
import { commentRoutes } from "./routes/commentRoutes";

const app = new Hono();

app.route("/users", userRoutes);
app.route("/posts", postRoutes);
app.route("/comments", commentRoutes);