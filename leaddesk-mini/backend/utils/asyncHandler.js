// Wraps async controllers so we never repeat try/catch. Any rejected
// promise is forwarded to Express's error-handling middleware.
export const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
