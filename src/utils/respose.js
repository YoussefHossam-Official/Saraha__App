export const asyncHandler = (fn) => {
  return async (req, res, next) => {
    await fn(req, res, next).catch((err) => {
      return res.status(500).json({ message: err.message });
    });
  };
};
export const successResponse = ({
  res,
  message = "success",
  status = 200,
  data = {},
} = {}) => {
  return res.status(status).json({ message, data });
};

export const glopalErorrHander = (error, req, res, next) => {
  return res
    .status(error.cause || 500)
    .json({
      message: error.message,
      stack: process.env.MOD==="DEV" ? error.stack : undefined
    });
};
