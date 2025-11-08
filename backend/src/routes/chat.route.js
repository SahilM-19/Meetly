import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getStreamToken } from "../controllers/chat.controller.js";

const router = express.Router();//create router instance

router.use(protectRoute); // apply auth middleware to all routes below




router.get("/token", getStreamToken);//get string token for chat service authentication




export default router;