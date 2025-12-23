import Router from "express";
import { createBlog, getPublicBlogs, getMyBlogs, updateBlog , deleteBlog } from "../controllers/blog.controller.js";                
import { checkUserAuth } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/create", checkUserAuth, createBlog);

// get

router.get("/public", checkUserAuth,getPublicBlogs);

router.get("/", checkUserAuth, getMyBlogs);

// put

router.put("/update/:blogId", checkUserAuth,updateBlog);

// Delete
router.delete("/delete/:blogId", checkUserAuth, deleteBlog);


export default router;