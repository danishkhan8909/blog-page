import { Router } from "express";
import { userRegister, userLogin } from "../controllers/user.controller.js";
import { checkUserAuth} from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", userRegister);
router.post("/login", userLogin);

export default router;




