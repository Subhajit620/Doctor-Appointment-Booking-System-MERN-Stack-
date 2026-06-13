import jwt from "jsonwebtoken";

const authAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.json({
        success: false,
        message: "Not Authorized Login Again"
      });
    }

    // 🔥 IMPORTANT FIX
    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.json({
        success: false,
        message: "Not Authorized"
      });
    }

    next();

  } catch (error) {
    console.log(error);
    return res.json({
      success: false,
      message: "Invalid Token"
    });
  }
};

export default authAdmin;