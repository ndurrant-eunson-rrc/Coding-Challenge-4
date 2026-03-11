import express, { Router } from "express";
import * as projectController from "../controllers/projectController";
import authenticate from "../middleware/authenticate";
import isAuthorized from "../middleware/authorize";

const router: Router = express.Router();

// get /api/v1/projects
router.get(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["admin", "lead", "developer"] }),
    projectController.getAllProjects
);

// post /api/v1/projects
router.post(
    "/",
    authenticate,
    isAuthorized({ hasRole: ["admin", "lead"] }),
    projectController.createProject
);

export default router;