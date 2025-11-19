import helmet from 'helmet';

const helmetMiddleware = helmet({
  // جلوگیری از نمایش API در iframe
  frameguard: { action: 'deny' },

  // مخفی کردن Express از هدر X-Powered-By
  hidePoweredBy: true,

  // جلوگیری از بارگذاری منابع توسط سایت‌های دیگر
  crossOriginResourcePolicy: { policy: "same-origin" },

  // جلوگیری از ارسال رفرر
  referrerPolicy: { policy: "no-referrer" },

  // جلوگیری از حملات XSS در مرورگرهای قدیمی
  xssFilter: true,

  // جلوگیری از sniff کردن نوع محتوا توسط مرورگر
  noSniff: true,

  // سیاست‌های HSTS برای امنیت HTTPS
  hsts: {
    maxAge: 63072000, // 2 سال به ثانیه
    includeSubDomains: true,
    preload: true,
  },

  // سیاست‌های امنیتی مرتبط با DNS
  dnsPrefetchControl: { allow: false },
});

export default helmetMiddleware;
