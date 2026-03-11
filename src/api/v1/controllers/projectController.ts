import { Request, Response, NextFunction } from "express";
import * as projectService from "../services/projectService";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const getAllProjects = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const projects = projectService.getAllProjects();
        res.status(HTTP_STATUS.OK).json({
            message: "Projects retrieved",
            count: projects.length,
            data: projects,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const createProject = (
    req: Request,
    res: Response,
    next: NextFunction
): void => {
    try {
        const { name, status } = req.body;

        if (!name || !status) {
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Name and status are required",
            });
            return;
        }

        const newProject = projectService.createProject({ name, status });
        res.status(HTTP_STATUS.CREATED).json({
            message: "Project created",
            data: newProject,
        });
    } catch (error: unknown) {
        next(error);
    }
};