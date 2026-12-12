import icon from '../assets/app-icon.svg';

// The SkillForge app icon (master art: public/icon.svg)
export default function Logo({ size = 40 }) {
  return <img src={icon} width={size} height={size} alt="" aria-hidden="true" className="logo-mark" draggable="false" />;
}
