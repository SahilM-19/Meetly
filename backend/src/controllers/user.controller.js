import User from "../models/User.js";
import FriendRequest from "../models/FriendRequest.js";


// Get recommended users controller
export async function getRecommendedUsers(req, res) {

    try {
        const currentUserId = req.user.id;
        const currentUser = req.user;

        const recommendedUsers = await User.find({ 
            $and: [
                {_id: { $ne: currentUserId }}, //exclude self
                {_id: { $nin: currentUser.friends } }, //exclude friends
                { isOnboarded: true }
            ]
        });
        res.status(200).json(
            recommendedUsers
        );
    } catch (error) {
        console.error("Error fetching recommended users:", error.message);
        res.status(500).json({ message: "Server Error" });
    }
};


// Get my friends controller
export async function getMyFriends(req, res){

    try {
        const user = await User.findById(req.user.id).select("friends").populate(
            "friends", "fullName profilePicture nativeLanguage learningLanguage" //get these fields from friends and not just their IDs
        )
        res.status(200).json(
            user.friends
        );
    } catch (error) {
        console.error("Error fetching friends:", error.message);
        res.status(500).json({ message: "Server Error" });
    }

};


// Send friend request controller
export async function sendFriendRequest(req, res){
    try {
        const myId = req.user.id;
        const { id: recipientId } = req.params; //id of user to whom friend request is being sent

        //prevent sending request to self
        if(myId === recipientId){
            return res.status(400).json({message: "Cannot send friend request to yourself"});
        }

        //check if recipient exists
        const recipient = await User.findById(recipientId);
        if(!recipient){
            return res.status(404).json({message: "Recipient user not found"});
        }

        //check if already friends
        const me = await User.findById(myId);
        if(me.friends.includes(recipientId)){
            return res.status(400).json({message: "You are already friends with this user"});
        }

        //check if a request already exists between these users
        const existingRequest = await FriendRequest.findOne({
            $or: [
                { sender: myId, recipient: recipientId },
                { sender: recipientId, recipient: myId }
            ]
        });
        if(existingRequest){
            return res.status(400).json({message: "Friend request already exists between these users"});
        }

        //create new friend request
        const friendRequest = new FriendRequest({
            sender: myId,
            recipient: recipientId 
        });

        await friendRequest.save();

        res.status(201).json(friendRequest); 

    } catch (error) {
        console.error("Error sending friend request:", error.message);
        res.status(500).json({ message: "Server Error" });
    }
}


// Accept friend request controller
export async function acceptFriendRequest(req, res){

    try {
        const requestId = req.params.id; //id of user who sent the friend request

        const friendRequest = await FriendRequest.findById(requestId);

        if(!friendRequest){
            return res.status(404).json({message: "Friend request not found"});
        }

        //check if the logged in user is the recipient of the request
        if(friendRequest.recipient.toString() !== req.user.id){
            return res.status(403).json({message: "You are not authorized to accept this friend request"});
        }

        friendRequest.status = "accepted";
        await friendRequest.save();

        //add each other as friends
        //$addToSet prevents duplicates
        await User.findByIdAndUpdate(friendRequest.sender, {
            $addToSet: { friends: friendRequest.recipient }
        });

        await User.findByIdAndUpdate(friendRequest.recipient, {
            $addToSet: { friends: friendRequest.sender }
        });

        res.status(200).json({message: "Friend request accepted"});

    } catch (error) {
        console.error("Error accepting friend request:", error.message);
        res.status(500).json({ message: "Server Error" });
    }

}


// Get friend requests controller
export async function getFriendRequests(req, res){

    try {
        const incomingRequests = await FriendRequest.find({

            recipient: req.user.id,
            status: "pending"

        }).populate("sender", "fullName profilePicture nativeLanguage learningLanguage" );

        const acceptedRequests = await FriendRequest.find({

            sender: req.user.id,
            status: "accepted"

        }).populate("recipient", "fullName profilePicture" );

        res.status(200).json({
            incomingRequests,
            acceptedRequests
        });
        
    } catch (error) {
        console.error("Error fetching friend requests:", error.message);
        res.status(500).json({ message: "Server Error" });
    }

}


// Get outgoing friend requests controller
export async function getOutgoingFriendReqs(req, res){

    try {
        
        const outgoingRequests = await FriendRequest.find({

            sender: req.user.id,
            status: "pending"

        }).populate("recipient", "fullName profilePicture nativeLanguage LearningLanguage" );

        res.status(200).json(
            outgoingRequests
        );

    } catch (error) {
        console.error("Error fetching outgoing friend requests:", error.message);
        res.status(500).json({ message: "Server Error" });
    }

}