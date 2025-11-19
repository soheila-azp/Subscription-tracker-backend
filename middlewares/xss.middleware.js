import xss from 'xss-clean';

// ایجاد middleware
const xssMiddleware = xss();

export default xssMiddleware;
