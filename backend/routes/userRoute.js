import express from'express';
import {findOtherUsers, register} from '../controllers/userController.js';
import {login} from '../controllers/userController.js';
import {logout} from '../controllers/userController.js';
import isAuthenticated from '../middleware/isAuthenticated.js'
const router=express.Router();
router.route("/register").post(register);
router.route("/login").post(login);
router.route("/logout").get(logout);
router.route("/").get(isAuthenticated, findOtherUsers);
export default router;