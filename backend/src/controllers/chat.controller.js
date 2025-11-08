import { generateStreamToken } from "../lib/stream.js";

export async function getStreamToken(req, res) {
    try {
        const token = generateStreamToken(req.user.id); // Generate token using user ID
        res.status(200).json({ token });
    } catch (error) {
        console.error("Error generating Stream token:", error.message);
        res.status(500).json({ message: "Server Error" });
    }
}