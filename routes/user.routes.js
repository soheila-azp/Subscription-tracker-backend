import { Router } from "express";
import {getUser, getUsers} from '../controllers/user.controller.js'
import authorize from "../middlewares/auth.middleware.js";
// import errorMiddleware from "../middlewares/error.middleware.js"
import User from "../models/user.model.js"
import { search } from "../middlewares/search.middleware.js";
import { paginate } from "../middlewares/paginate.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";
const userRouter=Router();

/**
 * @swagger
 * /api/v1/users:
 *   get:
 *     summary: گرفتن لیست همه کاربران
 *     description: فقط ادمین‌ها می‌تونن همه کاربران رو ببینن.
 *     responses:
 *       200:
 *         description: موفقیت‌آمیز
 */
// userRouter.get('/', getUsers)
userRouter.get("/", search(User, ["name"]), paginate(), getUsers);

/**
 * @swagger
 * /api/v1/users/{id}:
 *   get:
 *     summary: گرفتن اطلاعات یک کاربر
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: آیدی کاربر
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: موفقیت‌آمیز
 */
userRouter.get('/:id', authorize(), getUser)

userRouter.post('/',(req,res)=>res.send({title:"create new user"}))
userRouter.put('/:id',(req,res)=>res.send({title:"update a user"}))

userRouter.put("/:id/role",authorize(["admin"]),  async (req, res) => {
  const { role } = req.body;
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
  res.json(user);
});


// آپلود تک فایل (مثلاً عکس پروفایل)
userRouter.post("/upload", upload.single("avatar"), (req, res) => {
  res.json({
    success: true,
    file: req.file, // اطلاعات فایل آپلود شده
  });
});

// آپلود چند فایل
userRouter.post("/uploads", upload.array("photos", 5), (req, res) => {
  res.json({
    success: true,
    files: req.files,
  });
});


userRouter.delete('/:id',(req,res)=>res.send({title:"delete a user"}))
export default userRouter;