import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {

    try {

        const authHeader = req.headers.authorization;

        // 1️⃣ Check for missing token
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token, authorization denied" });
        }

        // 2️⃣ Extract token from "Bearer <token>"
        const token = authHeader.split(" ")[1];

        // 3️⃣ Verify token with secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4️⃣ Attach decoded user data to req.user (e.g. userId, email)
        req.user = decoded;

        // 5️⃣ Continue to next middleware
        next();


    } catch (error) {
        console.error("JWT verification failed:", error);
        res.status(401).json({ message: "Invalid or expired token" });
    }

};
