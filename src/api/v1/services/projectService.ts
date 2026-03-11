import { Project } from "../models/interfaces";

// hardcoded data provided
let projects: Project[] = [
    {
        id: 1,
        name: "Website Redesign",
        status: "active",
        createdAt: "2025-01-10T10:00:00.000Z",
    },
    {
        id: 2,
        name: "Mobile App v2",
        status: "planning",
        createdAt: "2025-01-08T10:00:00.000Z",
    },
    {
        id: 3,
        name: "API Migration",
        status: "active",
        createdAt: "2025-01-05T10:00:00.000Z",
    },
    {
        id: 4,
        name: "Security Audit",
        status: "completed",
        createdAt: "2025-01-03T10:00:00.000Z",
    },
];

export const getAllProjects = (): Project[] => {
    return structuredClone(projects);
};

export const createProject = (
    data: Pick<Project, "name" | "status">
): Project => {
    const newProject: Project = {
        id: projects.length > 0 ? Math.max(...projects.map((p) => p.id)) + 1 : 1,
        name: data.name,
        status: data.status,
        createdAt: new Date().toISOString(),
    };
    projects.push(newProject);
    return structuredClone(newProject);
};