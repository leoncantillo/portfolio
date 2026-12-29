import { Link } from 'react-router-dom';
import TechItem from './TechItem';
import CompletionDate from './CompletionDate';

const ProjectCard = ({ project }) => {
  return (
    <article className="project-card">
      <header className="project-card__header">
        <picture>
          <img
            className='featured-photo'
            src={project.featured.src}
            alt={project.featured?.alt || `Imagen destacada del proyecto ${project.title}.`}
          />
        </picture>
        <h3 className="project-card__title">
          {project.title}
        </h3>

        <p className="project-card__description">
          {project.brief_description}
        </p>

        <p className="project-card__role">
          {project.role}
        </p>

        <CompletionDate className="project-card__date" month={project.completed_at} />
      </header>

      <section className="project-card__tech">
        <ul className="project-card__list">
          {project.tech.map(({ icon, label, className }) => (
            <li key={label}>
              <TechItem
                icon={icon}
                label={label}
                className={className}
              />
            </li>
          ))}
        </ul>
      </section>

      <footer className="project-card__actions">
        <Link className="button" to={`/projects/${project.slug}`}>
          Ver más →
        </Link>
      </footer>
    </article>
  );
};

export default ProjectCard;
