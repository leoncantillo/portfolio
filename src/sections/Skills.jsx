import Layout from "../components/Layout";
import SkillCard from "../components/SkillCard";
import { usePortfolio } from "../context/PortfolioContext";

const Skills = () => {
  const { skills: skillGroups } = usePortfolio();

  return (
    <Layout id="skills" className="skills">
      <h2 className="skills__title">Habilidades</h2>

      {skillGroups.map(({ title, modifier, skills }) => (
        <SkillCard
          key={modifier}
          title={title}
          modifier={modifier}
          skills={skills}
        />
      ))}
    </Layout>
  );
};

export default Skills;
