export const paginate = () => {
  return async (req, res, next) => {
    try {
      const { page = 1, limit = 10 } = req.query;

      req.pagination = {
        page: Number(page),
        limit: Number(limit),
        skip: (page - 1) * limit,
      };

      next();
    } catch (error) {
      next(error);
    }
  };
};
