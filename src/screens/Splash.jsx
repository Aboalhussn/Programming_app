import { motion } from 'framer-motion';
import Logo from '../components/Logo.jsx';
import { useApp } from '../store.jsx';

export default function Splash() {
  const { t } = useApp();
  return (
    <div className="splash">
      <div className="splash-blob a" />
      <div className="splash-blob b" />
      <motion.div initial={{ scale: 0.6, opacity: 0, rotate: -12 }} animate={{ scale: 1, opacity: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 220, damping: 16 }} className="splash-logo">
        <Logo size={84} />
      </motion.div>
      <motion.h1 initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15 }} className="brand-name">
        Skill<span>Forge</span>
      </motion.h1>
      <motion.p initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.28 }}>
        {t('tagline')}
      </motion.p>
      <div className="splash-loader" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
