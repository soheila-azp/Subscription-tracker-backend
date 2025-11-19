import rateLimit from 'express-rate-limit';

// Rate Limiter برای endpointهای حساس (مثل login و register)
export const authLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 15 دقیقه
  max: 5, // هر IP حداکثر 5 درخواست در این بازه
  message: "خیلی تلاش کردی، لطفاً بعد از 5 دقیقه دوباره امتحان کن.",
  standardHeaders: true,
  legacyHeaders: false,
});

// Rate Limiter برای بقیه مسیرها (محدودیت سبک)
export const generalLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 15 دقیقه
  max: 100, // هر IP حداکثر 100 درخواست
  message: "خیلی درخواست فرستادی، لطفاً کمی صبر کن.",
  standardHeaders: true,
  legacyHeaders: false,
});
