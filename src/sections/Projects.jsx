import { Link } from 'react-router-dom';
import { projects } from '../portfolio-data/projects.data';
import ProjectCard from '../components/ProjectCard';
import Layout from '../components/Layout';
import '../styles/section_projects.scss';


const Projects = () => {
  return (
    <Layout id="projects" className="projects">
      <div className="projects__header">
        <h2 className="projects__title">Proyectos</h2>
        <Link className="projects__archive-link" to="/projects">
          Ver archivo completo →
        </Link>
      </div>
      
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </Layout>
  );
};

export default Projects;
