// Official language logos (Devicon, MIT licence) — imported as assets so they work offline in the APK
// and are inlined as data URIs in the single-file preview build.
import react from 'devicon/icons/react/react-original.svg';
import typescript from 'devicon/icons/typescript/typescript-original.svg';
import csharp from 'devicon/icons/csharp/csharp-original.svg';
import vue from 'devicon/icons/vuejs/vuejs-original.svg';
import python from 'devicon/icons/python/python-original.svg';
import flutter from 'devicon/icons/flutter/flutter-original.svg';
import postgresql from 'devicon/icons/postgresql/postgresql-original.svg';
import linux from 'devicon/icons/linux/linux-original.svg';
import docker from 'devicon/icons/docker/docker-original.svg';
import kubernetes from 'devicon/icons/kubernetes/kubernetes-original.svg';
import redhat from 'devicon/icons/redhat/redhat-original.svg';
import Icon from './Icon.jsx';

// JS + TS uses the TypeScript logo; SQL has no official logo, so the course's main database (PostgreSQL) is shown.
// DevOps: Tux for Linux & RHCSA; OpenShift is a Red Hat product, so it uses the Red Hat logo.
const LOGOS = { react, jsts: typescript, csharp, vue, python, flutter, sql: postgresql, linux, docker, kubernetes, openshift: redhat };

export const hasLogo = (id) => !!LOGOS[id];

export default function LangLogo({ lang, size = 28, className = '' }) {
  const src = lang && LOGOS[lang.id];
  if (!src) return <Icon name={lang?.icon} size={size} />;
  return <img src={src} width={size} height={size} alt="" aria-hidden="true" draggable="false" className={'lang-logo ' + className} />;
}
