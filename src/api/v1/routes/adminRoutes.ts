import express, { Router } from "express";
import { setCustomClaims } from "../controllers/adminController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

// POST /api/v1/admin/setCustomClaims — admin only
// Note: for your very first admin user, temporarily remove the isAuthorized middleware
// to bootstrap the system, then re-add it after setting the admin claim.
router.post(
    "/setCustomClaims",
    authenticate,
    isAuthorized({ hasRole: ["admin"] }),
    setCustomClaims
);

export default router;