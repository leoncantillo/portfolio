import { createContext, useContext } from "react";
import snapshot from "../portfolio-data/snapshot.json";
import { resolveProjectMedia } from "../portfolio-data/portfolio";

const PortfolioContext = createContext();

const withBase = (projects) =>
  resolveProjectMedia(projects, import.meta.env.BASE_URL);

const portfolio = {
  projects: withBase(snapshot.projects),
  skills: snapshot.skills,
  projectsStatus: "disabled",
};

export function PortfolioProvider({ children }) {
  return (
    <PortfolioContext.Provider value={portfolio}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  return useContext(PortfolioContext);
}
