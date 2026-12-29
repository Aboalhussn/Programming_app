// YouTube videos for the Kubernetes (ku1..ku8) and OpenShift (op1..op8) units of the DevOps area.
// English only, famous/official channels. Every id was confirmed with its exact title + channel via YouTube oEmbed (Dec 2026).
// Note: Viktor Farcic's channel "DevOps Toolkit" is now named 'DevOps & AI Toolkit' on YouTube.
// Re-check with: node scripts/verify-videos.mjs
export const VIDEOS5B = {
  // ---------- Kubernetes ----------
  ku1: [
    { id: 'PziYflu8cB8', title: 'Kubernetes Explained in 100 Seconds', channel: 'Fireship', minutes: 2 },
    { id: 'umXEmn3cMWY', title: 'Kubernetes Architecture explained | Kubernetes Tutorial 15', channel: 'TechWorld with Nana' },
    { id: 'X48VuDVv0do', title: 'Kubernetes Tutorial for Beginners [FULL COURSE in 4 Hours]', channel: 'TechWorld with Nana', minutes: 240 },
  ],
  ku2: [
    { id: 's_o8dwzRlu4', title: 'Kubernetes Crash Course for Absolute Beginners [NEW]', channel: 'TechWorld with Nana' },
    { id: 'DMpEZEakYVc', title: 'Kubernetes Deployments for Beginners', channel: 'That DevOps Guy' },
    { id: 'd6WC5n9G_sM', title: 'Kubernetes Course - Full Beginners Tutorial (Containerize Your Apps!)', channel: 'freeCodeCamp.org' },
  ],
  ku3: [
    { id: 'T4Z7visMM4E', title: 'Kubernetes Services explained | ClusterIP vs NodePort vs LoadBalancer vs Headless Service', channel: 'TechWorld with Nana' },
    { id: '80Ew_fsV4rM', title: 'Kubernetes Ingress Tutorial for Beginners | simply explained  | Kubernetes Tutorial 22', channel: 'TechWorld with Nana' },
    { id: 'hqkPbW9RfD8', title: 'The Kubernetes Gateway API: Concepts', channel: 'Google Open Source' },
  ],
  ku4: [
    { id: 'FAnQTgr04mU', title: 'Kubernetes ConfigMap and Secret as Kubernetes Volumes | Demo', channel: 'TechWorld with Nana' },
    { id: 'mxEvAPQRwhw', title: 'Kubernetes Health Checks with Readiness and Liveness Probes', channel: 'Google Cloud Tech' },
    { id: 'xjpHggHKm78', title: 'Setting Resource Requests and Limits in Kubernetes', channel: 'Google Cloud Tech' },
  ],
  ku5: [
    { id: '0swOh5C3OVM', title: 'Kubernetes Volumes explained | Persistent Volume, Persistent Volume Claim & Storage Class', channel: 'TechWorld with Nana' },
    { id: 'pPQKAR1pA9U', title: 'Kubernetes StatefulSet simply explained | Deployment vs StatefulSet', channel: 'TechWorld with Nana' },
    { id: 'kvITrySpy_k', title: 'Day 12/40 - Kubernetes Daemonset Explained - Daemonsets, Job and Cronjob in Kubernetes', channel: 'Tech Tutorials with Piyush' },
  ],
  ku6: [
    { id: 'K3jNo4z5Jx8', title: 'Kubernetes Namespaces Explained in 15 mins | Kubernetes Tutorial 21', channel: 'TechWorld with Nana', minutes: 15 },
    { id: 'FfDI08sgrYY', title: 'Kubernetes pod autoscaling for beginners', channel: 'That DevOps Guy' },
    { id: 'nwoS2tK2s6Q', title: 'Day 14/40 - Taints and Tolerations in Kubernetes', channel: 'Tech Tutorials with Piyush' },
  ],
  ku7: [
    { id: '-ykwb1d0DXU', title: 'What is Helm in Kubernetes? Helm and Helm Charts explained | Kubernetes Tutorial 23', channel: 'TechWorld with Nana' },
    { id: 'Twtbg6LFnAg', title: 'Kustomize - How to Simplify Kubernetes Configuration Management', channel: 'DevOps & AI Toolkit' },
    { id: 'MeU5_k9ssrs', title: 'ArgoCD Tutorial for Beginners | GitOps CD for Kubernetes', channel: 'TechWorld with Nana' },
  ],
  ku8: [
    { id: 'oBf5lrmquYI', title: 'Kubernetes Security Best Practices you need to know | THE Guide for securing your K8s cluster!', channel: 'TechWorld with Nana' },
    { id: 'OMXzytQ9XrI', title: 'Kubernetes Auth & RBAC with Infra: DevOps and Docker Live Show (Ep 191)', channel: 'Bret Fisher' },
    { id: 'QoDqxm7ybLc', title: 'Setup Prometheus Monitoring on Kubernetes using Helm and Prometheus Operator | Part 1', channel: 'TechWorld with Nana' },
  ],

  // ---------- OpenShift ----------
  op1: [
    { id: 'xEofcsd6HGg', title: 'Open Answers: What is Red Hat OpenShift?', channel: 'Red Hat' },
    { id: '_1eIYWgpYZU', title: 'OpenShift vs Kubernetes: Four essential features in four minutes -- IBM Developer', channel: 'IBM Developer', minutes: 4 },
    { id: 'oDqw8aBGDD8', title: 'OpenShift Developer Sandbox: Kicking the tires | DevNation Tech Talk', channel: 'Red Hat Developer' },
  ],
  op2: [
    { id: '8cB-tWf7vxg', title: "Developer's Demo for Getting Started on OpenShift 4", channel: 'OpenShift' },
    { id: 'xUorz3jcQis', title: 'Developer Experience Office Hours: Sneak peek of OpenShift 4.6 Topology', channel: 'OpenShift' },
  ],
  op3: [
    { id: 'mklu2H3gxM8', title: 'Deploy your app on the OpenShift Developer Sandbox in 3 different ways', channel: 'Red Hat Developer' },
    { id: 'LGj3UnYhUzw', title: 'Taste of Red Hat Training: Creating a Node.js Application', channel: 'Red Hat' },
  ],
  op4: [
    { id: 'Pnm33gnJB3E', title: 'Ask an OpenShift Admin (Ep 32): SSL certificates and OpenShift', channel: 'Red Hat' },
    { id: 'xefHFc5pnJs', title: 'Ask an OpenShift Admin (Ep 23): DNS and cluster networking', channel: 'OpenShift' },
  ],
  op5: [
    { id: 'MjLU8r-Adw4', title: 'OpenShift Demo Part 12: Using Persistent Storage', channel: 'OpenShift' },
    { id: 'VxHLV-ZJWso', title: 'OpenShift for Beginners - Lecture Templates and Catalog', channel: 'KodeKloud' },
  ],
  op6: [
    { id: 'VtIxFh6cO0Q', title: 'Get Started with Security Context Constraints on Red Hat OpenShift', channel: 'IBM Developer' },
    { id: 'WHbp2Pz-haE', title: 'Hands-on Demo: Use SCCs to restrict and empower OpenShift workloads', channel: 'IBM Developer' },
  ],
  op7: [
    { id: '6vxw43txO7g', title: 'OpenShift Pipelines: Adding CI/CD to your Red Hat OpenShift Deployments', channel: 'OpenShift' },
    { id: 'pOGMSOotSn0', title: 'Red Hat OpenShift GitOps (Argo CD) | Intro & Setup', channel: 'Red Hat Developer' },
    { id: 'i_uoJwKYGZE', title: 'Deploying an application using Red Hat OpenShift GitOps (Argo CD)', channel: 'Red Hat Developer' },
  ],
  op8: [
    { id: 'LymzLHRbQdk', title: 'Red Hat OpenShift: Operators Framework', channel: 'Red Hat' },
    { id: 'HzkE7CZU7Bg', title: 'OpenShift 4 Red Hat Operators', channel: 'OpenShift' },
    { id: 'TRSy6G3y9aY', title: 'Ask an OpenShift Admin (Ep 31): Alertmanager configuration and customization', channel: 'OpenShift' },
  ],
};
