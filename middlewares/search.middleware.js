export const search = (Model, searchableFields = []) => {
  return async (req, res, next) => {
    try {
      const { search = "" } = req.query;

      let query = {};
      if (search && searchableFields.length > 0) {
        query = {
          $or: searchableFields.map((field) => ({
            [field]: { $regex: search, $options: "i" },
          })),
        };
      }

      // attach to request تا جای دیگه هم بشه استفاده کرد
      req.searchQuery = query;

      next();
    } catch (error) {
      next(error);
    }
  };
};
