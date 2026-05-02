import { Router, type Request, type Response, type NextFunction } from "express";
import { readFileSync, writeFileSync } from "fs";
import { join } from "path";
import { logger } from "../lib/logger";

const projectsRouter = Router();
const ADMIN_PASSWORD = "buildwithsam2025";
const DATA_FILE = join(__dirname, "../data/projects.json");

interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  imageUrl: string;
  liveUrl: string;
  featured: boolean;
  year: string;
}

function readProjects(): Project[] {
  try {
    return JSON.parse(readFileSync(DATA_FILE, "utf-8")) as Project[];
  } catch {
    return [];
  }
}

function writeProjects(projects: Project[]): void {
  writeFileSync(DATA_FILE, JSON.stringify(projects, null, 2), "utf-8");
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  if (req.headers["x-admin-password"] !== ADMIN_PASSWORD) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }
  next();
}

projectsRouter.get("/projects", (_req, res) => {
  res.json(readProjects());
});

projectsRouter.post("/projects", requireAdmin, (req, res) => {
  const projects = readProjects();
  const { title, tagline, description, tags, imageUrl, liveUrl, featured, year } = req.body as Project;
  const id =
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") +
    "-" +
    Date.now();
  const project: Project = {
    id,
    title,
    tagline: tagline || "",
    description: description || "",
    tags: tags || [],
    imageUrl: imageUrl || "",
    liveUrl: liveUrl || "",
    featured: !!featured,
    year: year || "",
  };
  projects.push(project);
  writeProjects(projects);
  logger.info({ id }, "Project created");
  res.status(201).json(project);
});

projectsRouter.put("/projects/:id", requireAdmin, (req, res) => {
  const projects = readProjects();
  const idx = projects.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  const { title, tagline, description, tags, imageUrl, liveUrl, featured, year } = req.body as Project;
  projects[idx] = {
    ...projects[idx],
    title,
    tagline: tagline || "",
    description: description || "",
    tags: tags || [],
    imageUrl: imageUrl || "",
    liveUrl: liveUrl || "",
    featured: !!featured,
    year: year || "",
  };
  writeProjects(projects);
  logger.info({ id: req.params.id }, "Project updated");
  res.json(projects[idx]);
});

projectsRouter.delete("/projects/:id", requireAdmin, (req, res) => {
  const projects = readProjects();
  const idx = projects.findIndex((p) => p.id === req.params.id);
  if (idx === -1) {
    res.status(404).json({ error: "Project not found" });
    return;
  }
  projects.splice(idx, 1);
  writeProjects(projects);
  logger.info({ id: req.params.id }, "Project deleted");
  res.json({ success: true });
});

export default projectsRouter;
