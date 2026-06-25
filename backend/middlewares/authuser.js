import jwt from "jsonwebtoken";

const authUser = (req, res, next) => {
  try {
    const token =
      req.headers.authorization &&
      req.headers.authorization.split(" ")[1];

    if (!token) {
      return res.json({
        success: false,
        message: "Not authorized, login again"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ✅ IMPORTANT FIX (support both cases)
    req.userId = decoded.id || decoded._id;

    if (!req.userId) {
      return res.json({
        success: false,
        message: "Invalid token payload"
      });
    }

    next();

  } catch (error) {
    res.json({
      success: false,
      message: "Token invalid or expired"
    });
  }
};

export default authUser;