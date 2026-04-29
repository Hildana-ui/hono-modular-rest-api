import { Hono } from "hono";
import { createUser, getUsers } from "../services/userServices";

export const userRoutes = new Hono();

userRoutes.post("/", async (c) => {
    const { name } = await c.req.json();
    await createUser(name);
    return c.json({ message: "User created" });
});

userRoutes.get("/", async (c) => {
    const users = await getUsers();
    return c.json(users);
});