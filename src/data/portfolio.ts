import projectData from "./projects.json";
export const projects = projectData;
export type Project = typeof projects[number];
