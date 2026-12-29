import { usePortfolio } from "../context/PortfolioContext";
import { Link, Navigate, useParams } from "react-router-dom";
import PixelGlitchImage from '../components/PixelGlitchImage';
import { useEffect, useRef, useState } from "react";
import MediaFullScreenViewer from "../components/MediaFullScreenViewer";
import TechItem from '../components/TechItem';
import CompletionDate from '../components/CompletionDate';
import Layout from "../components/Layout";
import '../styles/ProjectDetails.scss';
import ImageCarousel from "../components/ImageCarousel";

const ProjectDetails = () => {
  const { slug } = useParams();
  const { projects, projectsStatus } = usePortfolio();
  const featuredImgRef = useRef();
  const [openGallery, setOpenGallery] = useState(false);
  const [indexGallery, setIndexGallery] = useState(0);

  const project = projects.find(
    (p) => p.slug === `${slug}`
  );

  // Depends on the slug, not the object: refreshed data must not move the reader.
  const hasProject = Boolean(project);

  useEffect(() => {
    if (!hasProject) return;
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [slug, hasProject]);

  if (!project) {
    if (projectsStatus === "loading") {
      return (
        <Layout as="main" className="project-details">
          <p role="status">Cargando proyecto…</p>
        </Layout>
      );
    }

    if (projectsStatus === "error") {
      return (
        <Layout as="main" className="project-details">
          <p role="alert">No se pudo cargar el proyecto. Inténtalo de nuevo más tarde.</p>
          <Link to="/">Volver al inicio</Link>
        </Layout>
      );
    }

    return <Navigate to="/404" replace />;
  }

  const currentIndex = projects.findIndex(
    (p) => p.slug === project.slug
  );

  const prevProject =
    currentIndex > 0
      ? projects[currentIndex - 1]
      : null;

  const nextProject =
    currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : null;

  const projectGallery = [
    project.featured,
    ...(project.gallery ?? []),
  ];

  return (
    <Layout as='article' className="project-details">
      {/* Header */}
      <header className="project-details__header">
        <button
          type="button"
          className="glitch-wrapper"
          aria-label={`Ampliar imagen destacada de ${project.title}`}
          onClick={() => {
            setIndexGallery(0);
            setOpenGallery(true);
          }}
        >
          <picture>
            <source srcSet={project.featured.src} />

            <img
              ref={featuredImgRef}
              className="featured-photo"
              src={project.featured.src}
              alt={project.featured.alt}
            />
          </picture>
          <PixelGlitchImage key={project.featured.src} imgRef={featuredImgRef} />
        </button>

        <h1>{project.title}</h1>
        <p>{project.complete_description}</p>
        <p className="project-details__role">{project.role}</p>
        <CompletionDate className="project-details__date" month={project.completed_at} />
      </header>

      {/* Arquitectura */}
      {project.architecture && (
        <section className="project-details__architecture">
          <h2>Arquitectura</h2>
          <p>{project.architecture}</p>
        </section>
      )}

      {/* Tecnologías */}
      <section className="project-details__tech">
        <h2>Tecnologías</h2>

        <ul className="project-details__list">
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

      {/* Galería de Fotos */}
      {project.gallery?.length > 0 && (
        <section className="project-details__image-gallery">
          <ImageCarousel paused={openGallery}>
            {project.gallery.map(({ src, alt, type }, index) => {
              const fullscreenIndex = index + 1;

              if (type === "video") {
                return (
                  <video
                    key={index}
                    src={src}
                    controls
                    preload="metadata"
                    playsInline
                    onClick={() => {
                      setIndexGallery(fullscreenIndex);
                      setOpenGallery(true);
                    }}
                  />
                );
              }

              return (
                <img
                  key={index}
                  src={src}
                  alt={alt}
                  style={{ cursor: "pointer" }}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setIndexGallery(fullscreenIndex);
                    setOpenGallery(true);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setIndexGallery(fullscreenIndex);
                      setOpenGallery(true);
                    }
                  }}
                />
              );
            })}
          </ImageCarousel>
        </section>
      )}

      {/* Retos técnicos */}
      {project.challenges?.length > 0 && (
        <section className="project-details__challenges">
          <h2>Retos técnicos</h2>

          <ul>
            {project.challenges.map((challenge, index) => (
              <li key={index}>{challenge}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Impacto */}
      {project.impact && (
        <section className="project-details__impact">
          <h2>Impacto</h2>
          <p>{project.impact}</p>
        </section>
      )}

      {/* Aprendizajes */}
      {project.learnings?.length > 0 && (
        <section className="project-details__learnings">
          <h2>Aprendizajes</h2>

          <ul>
            {project.learnings.map((learning, index) => (
              <li key={index}>{learning}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Enlaces */}
      {project.links?.length > 0 && (
        <section className="project-details__links">
          <h2>Enlaces</h2>

          <ul>
            {project.links.map(({ label, url, icon }) => (
              <li key={label}>
                <a
                  className="button"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className={icon}></i>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {(prevProject || nextProject) && (
        <footer className="project-details__footer">
          <nav className="project-details__pagination" aria-label="Navegación entre proyectos">
            {prevProject && (
              <Link
                to={`/projects/${prevProject.slug}`}
              >
                ← Proyecto anterior
              </Link>
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
              >
                Proyecto siguiente →
              </Link>
            )}
          </nav>
        </footer>
      )}

      {/* Visor fullscreen */}
      <MediaFullScreenViewer
        media={projectGallery}
        initialIndex={indexGallery}
        open={openGallery}
        onClose={() => setOpenGallery(false)}
      />
    </Layout>
  );
};

export default ProjectDetails;
