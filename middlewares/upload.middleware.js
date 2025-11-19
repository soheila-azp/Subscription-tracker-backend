import multer from "multer";
import path from "path";

// محل ذخیره‌سازی فایل‌ها
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // فایل‌ها داخل پوشه‌ی uploads ذخیره میشن
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); 
  },
});

// فیلتر کردن نوع فایل (مثلاً فقط عکس‌ها)
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("فرمت فایل پشتیبانی نمی‌شود"), false);
  }
};

export const upload = multer({ storage, fileFilter });
