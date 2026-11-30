import Header from '../components/Header';
import Layout from '../components/Layout';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Contact from '../sections/Contact';
import '../styles/Introduction.scss';
import profilePhoto from '../assets/images/profile-photo.jpeg';
import './../styles/section_hero.scss';
import './../styles/section_about.scss';
import './../styles/section_skills.scss';
import './../styles/Footer.scss';

const Introduction = () => {
  const currentYear = new Date().getFullYear();
  const experienceYears = currentYear - 2022;
  return (
    <div className="portfolio">

      { /* <!-- Header --> */}
      <Header />

      {/* <!-- HERO BANNER --> */}
      <Layout className="hero" id="hero">
        <h1 className="hero__name">León Cantillo</h1>
        <h2 className="hero__professional-title">Backend Software Developer</h2>
        <p className="hero__experience">+{experienceYears - 1} años de formación y práctica • Especializado en arquitectura, APIs y lógica de negocio</p>
        <ul className="hero__networks">
          <li>
            <a className="hero__networks-button hero__networks-button--download button"
              href="https://drive.google.com/file/d/1Vr17q0D9UbWQiQGSBsDmB4rlChUPic15/view?usp=sharing" target="_blank" rel="noopener noreferrer">
              <i className="fa-solid fa-download"></i> Descargar CV</a>
          </li>
          <li>
            <a className="hero__networks-button hero__networks-button--linkedin button-2"
              href="https://www.linkedin.com/in/leoncantillo/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-linkedin-in"></i> LinkedIn</a>
          </li>
          <li>
            <a className="hero__networks-button hero__networks-button--github button"
              href="https://github.com/leoncantillo/" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-github"></i> GitHub</a>
          </li>
        </ul>
      </Layout>


      {/* <!-- About --> */}
      <Layout className="about" id="about">
        <div className="about__info">
          <h2 className="about__title">Sobre mí</h2>
          <p className="about__description">
            Soy desarrollador <b><i>backend</i></b> con <b>más de {experienceYears - 1} años de formación y práctica</b> construyendo soluciones orientadas a arquitectura, lógica de negocio, APIs REST y modelado de datos relacionales. También manejo tecnologías de <b><i>frontend</i></b> como React para integrar interfaces funcionales de extremo a extremo cuando el proyecto lo requiere.
            <br /><br />
            Mi enfoque está en diseñar sistemas mantenibles, con responsabilidades claras, seguridad en la autenticación y entornos reproducibles. En distintos proyectos he asumido el diseño técnico y la coordinación del equipo, tomando decisiones de arquitectura para alinear el trabajo entre backend, base de datos y cliente.
            <br /><br />
            <small>Nota sobre GitHub: además de mi cuenta principal (<a href="https://github.com/leoncantillo/" target="_blank" rel="noopener noreferrer">@leoncantillo</a>), algunos de mis proyectos académicos y APIs están alojados en mi cuenta secundaria (<a href="https://github.com/ldcantillom/" target="_blank" rel="noopener noreferrer">@ldcantillom</a>).</small>
          </p>
        </div>
        <div className="about__photo">
          <picture>
            <img src={profilePhoto} alt="Fotografía de León Cantillo" />
          </picture>
        </div>
      </Layout>

      {/* <!-- Skills --> */}
      <Skills />

      {/* <!-- Projects --> */}
      <Projects />

      {/* <!-- Contact --> */}
      <Contact />

      {/* <!-- Footer --> */}
      <Layout as='footer'>
        <p className="footer__text">&copy; {currentYear} - León Cantillo</p>
      </Layout>
    </div>

  );
};

export default Introduction;
