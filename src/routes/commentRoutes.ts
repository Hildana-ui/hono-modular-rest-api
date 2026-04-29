import { Hono } from "hono";
import {
    createComment,
    getComments,
    getCommentsByPost,
} from "../services/commentService";

export const commentRoutes = new Hono();

commentRoutes.post("/", async (c) => {
    const { message, postId } = await c.req.json();
    await createComment(message, postId);
    return c.json({ message: "Comment created" });
});

commentRoutes.get("/", async (c) => {
    const comments = await getComments();
    return c.json(comments);
});

commentRoutes.get("/post/:id", async (c) => {
    const id = Number(c.req.param("id"));
    const comments = await getCommentsByPost(id);
    return c.json(comments);
});