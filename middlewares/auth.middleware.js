import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import User from "../models/user.model.js";

const authorize = (allowedRole = []) => {
  return async (req, res, next) => {
    try {
      let token;

      // گرفتن توکن از هدر
      if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
      }

      if (!token) {
        return res.status(401).json({ message: "Unauthorized: No token provided" });
      }

      // verify token
      const decoded = jwt.verify(token, JWT_SECRET);

      // پیدا کردن کاربر از دیتابیس
      const user = await User.findById(decoded.userId);
      if (!user) {
        return res.status(401).json({ message: "Unauthorized: User not found" });
      }

      // چک کردن نقش‌ها (اگر لازمه)
if (allowedRole.length) {
  // اگه role رشته باشه، تبدیلش می‌کنیم به آرایه
  const userRoles = Array.isArray(user.role) ? user.role : [user.role].filter(Boolean);

  const hasRole = userRoles.some((role) => allowedRole.includes(role));

  if (!hasRole) {
    return res.status(403).json({ message: "Access denied: Insufficient role" });
  }
}



      // اضافه کردن کاربر به req
      req.user = user;

      next();
    } catch (err) {
      res.status(401).json({ message: "Unauthorized", error: err.message });
    }
  };
};

export default authorize;

