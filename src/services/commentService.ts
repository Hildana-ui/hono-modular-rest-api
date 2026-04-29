import { db } from "../db/db";
import { comments } from "../db/schema";
import { eq } from "drizzle-orm";

export const createComment = async (message: string, postId: number) => {
    return db.insert(comments).values({ message, postId }).run();
};

export const getComments = async () => {
    return db.select().from(comments).all();
};

export const getCommentsByPost = async (postId: number) => {
    return db.select().from(comments).where(eq(comments.postId, postId)).all();
};