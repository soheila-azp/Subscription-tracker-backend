import mongoSanitize from 'express-mongo-sanitize';

// ایجاد middleware
const sanitizeMiddleware = mongoSanitize({
  replaceWith: '_' // گزینه اختیاری، جایگزینی $ یا . با _
});

export default sanitizeMiddleware;
