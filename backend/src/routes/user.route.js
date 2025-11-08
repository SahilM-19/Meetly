import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { getRecommendedUsers, getMyFriends } from "../controllers/user.controller.js";
import { sendFriendRequest, acceptFriendRequest, getFriendRequests, getOutgoingFriendReqs} from "../controllers/user.controller.js";
import { get } from "mongoose";

const router = express.Router();//create router instance


router.use(protectRoute); // apply auth middleware to all routes below


router.get("/", getRecommendedUsers);//get recommended users


router.get("/friends", getMyFriends);//get my friends


router.post("/friend-request/:id", sendFriendRequest);//send friend request to user with :id


router.put("/friend-request/:id/accept", acceptFriendRequest);//accept friend request from user with :id


router.get("/friend-requests", getFriendRequests);//get all friend requests in notifications tab for the logged in user


router.get("/outgoing-friend-requests", getOutgoingFriendReqs);//get all outgoing friend requests sent by the logged in user


export default router;