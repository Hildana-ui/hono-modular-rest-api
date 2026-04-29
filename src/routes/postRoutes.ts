import { Hono } from "hono";
import {
    createPost,
    getPosts,
    getPostsByUser,
} from "../services/postService";

export const postRoutes = new Hono();

postRoutes.post("/", async (c) => {
    const { title, content, userId } = await c.req.json();
    await createPost(title, content, userId);
    return c.json({ message: "Post created" });
});

postRoutes.post("/", async (c) => {
    const posts = await getPosts();
    return c.json(posts);
});

postRoutes.get("/", async (c) => {
    const posts = await getPosts();
    return c.json(posts);
});

postRoutes.get("/user/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const posts =await getPostsByUser(id);
    return c.json(posts);
});