import { Router } from "express";
import { upload, uploadFile } from "../controllers/uploadController";
import { getUser, storeUser } from "../controllers/userController";
import { login, logout, me } from "../controllers/authController";
import { authenticate } from "../middlewares/authenticate";
import { getCategory, storeCategory } from "../controllers/categoryController";
import { getBlog } from "../controllers/blogController";

const router = Router();

// User
router.post("/auth/login", login);
router.get("/auth/me", authenticate, me);
router.get("/auth/logout", authenticate, logout);

// User
router.get("/users", authenticate, getUser);
router.post("/users", storeUser);

// Category
router.get("/categories", authenticate, getCategory);
router.post("/categories", authenticate, storeCategory);

// Blog
router.get("/blogs", authenticate, getBlog);
// router.post("/categories", storeUser);

// Account
// router.get("/accounts", authenticate, getAccount);
// router.post("/accounts", authenticate, storeAccount);

// Account Member
// router.get("/account-members/:accountId", authenticate, getAccountMember);
// router.post("/account-members", authenticate, storeAccountMember);

// Expenses
// router.get("/expenses", authenticate, getAccount);
// router.post("/expenses", authenticate, storeExpenses);

// Appointment
// router.get("/appointments", getAppointment);
// router.post("/appointments", storeAppointment);

// Upload Image
router.post("/upload", upload.single("file"), uploadFile);

export default router;
