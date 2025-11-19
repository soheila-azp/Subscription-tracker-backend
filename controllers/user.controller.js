import User from "../models/user.model.js";

// گرفتن لیست یوزرها (با pagination + search)
export const getUsers = async (req, res, next) => {
  try {
    const { page, limit, skip } = req.pagination;

    const total = await User.countDocuments(req.searchQuery);
    const data = await User.find(req.searchQuery)
      .select("-password") // امنیتی → پسورد رو نفرست
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data,
    });
  } catch (error) {
    next(error);
  }
};

// گرفتن یک یوزر خاص
export const getUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      const err = new Error("User not found");
      err.statusCode = 404;
      throw err;
    }

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
