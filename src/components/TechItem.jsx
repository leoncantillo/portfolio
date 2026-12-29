import '../styles/TechItem.scss';
import * as TechLogos from '../assets/TechLogos';

// `icon` is the export name of a logo in TechLogos.
const TechItem = ({ icon, label, className = "" }) => {
  const IconToRender = Object.hasOwn(TechLogos, icon) ? TechLogos[icon] : TechLogos.Qicon;
  return (
    <div className={"tech__item " + className}>
      <IconToRender />
      <span className="tech__label">{label}</span>
    </div>
  );
};

export default TechItem;
