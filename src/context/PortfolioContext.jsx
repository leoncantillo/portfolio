import { createContext, useContext, useEffect, useState } from "react";
import snapshot from "../portfolio-data/snapshot.json";
import {
  parseProjects,
  parseSkills,
  resolveProjectMedia,
} from "../portfolio-data/portfolio";

// Render's free tier takes a while to wake up.
const TIMEOUT_MS = 90_000;

const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

const PortfolioContext = createContext();

const withBase = (projects) =>
  resolveProjectMedia(projects, import.meta.env.BASE_URL);

async function fetchList(path, parse, controller) {
  const timeoutId = window.setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${API_URL}${path}`, { signal: controller.signal });
    if (!response.ok) throw new Error(`GET ${path} responded ${response.status}`);
    return parse(await response.json());
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function PortfolioProvider({ children }) {
  // The snapshot renders first; the API replaces it when (and if) it answers.
  const [{ projects, projectsStatus }, setProjects] = useState(() => ({
    projects: withBase(snapshot.projects),
    projectsStatus: API_URL ? "loading" : "disabled",
  }));
  const [skills, setSkills] = useState(snapshot.skills);

  useEffect(() => {
    if (!API_URL) return undefined;

    let active = true;
    const projectsController = new AbortController();
    const skillsController = new AbortController();

    fetchList("/api/projects", parseProjects, projectsController)
      .then((list) => {
        if (active) setProjects({ projects: withBase(list), projectsStatus: "ready" });
      })
      .catch(() => {
        if (active) setProjects((current) => ({ ...current, projectsStatus: "error" }));
      });

    fetchList("/api/skills", parseSkills, skillsController)
      .then((list) => {
        if (active) setSkills(list);
      })
      .catch(() => {
        // The snapshot stays on screen.
      });

    return () => {
      active = false;
      projectsController.abort();
      skillsController.abort();
    };
  }, []);

  return (
    <PortfolioContext.Provider value={{ projects, skills, projectsStatus }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
