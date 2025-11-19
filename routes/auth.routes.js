import { Router } from "express";
import { signUp,signIn,verifyEmail,requestPasswordReset,resetPassword, } from "../controllers/auth.controller.js";
import { authLimiter} from "../middlewares/limiter.middleware.js";
const authRouter = Router();
authRouter.post('/sign-up',authLimiter,signUp)
authRouter.post('/sign-in',authLimiter,signIn)
// authRouter.post('/sign-out',authLimiter,signOut)
authRouter.get("/verify-email", verifyEmail);
authRouter.post("/request-password-reset", requestPasswordReset);
authRouter.post("/reset-password", resetPassword);


export default authRouter;

