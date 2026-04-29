import { db } from "../db/db";
import { posts } from "../db/schema";
import { eq } from "drizzle-orm";

export const createPost = async (
    title: string,
    content: string,
    userId: number
) => {
    return db.insert(posts).values({ title, content, userId }).run();
};

export const getPosts = async () => {
    return db.select().from(posts).all();
};

export const getPostsByUser = async (userId: number) => {
    return db.select().from(posts).where(eq(posts.userId, userId)).all();
};