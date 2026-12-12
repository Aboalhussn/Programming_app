// YouTube videos per unit (English only, famous/official channels).
// Every id was confirmed to exist with its title + channel via YouTube oEmbed (Dec 2026).
// Re-check weekly with: node scripts/verify-videos.mjs
export const VIDEOS = {
  // ---------- UI/UX ----------
  ux1: [
    { id: '2QQQtiFwXjU', title: 'Intro to UX (User Experience) | Google UX Design Certificate', channel: 'Grow with Google' },
    { id: '_PFqcMh7Uqk', title: 'UX Design: Tools, Terms, & Platforms You Need', channel: 'Grow with Google' },
  ],
  ux2: [
    { id: '9HwpR3Njq00', title: 'How to Empathy Map', channel: 'NNgroup' },
    { id: '2W13ext26kQ', title: 'Customer Journey Mapping 101', channel: 'NNgroup' },
  ],
  ux3: [
    { id: '_-dNJcc7uPo', title: 'UX Mockups: Design, Layout, and Typography', channel: 'Grow with Google' },
    { id: 'Ewj85eIda74', title: 'Color Crash Course for UI/UX Designers [By Example]', channel: 'DesignCourse' },
  ],
  ux4: [
    { id: 'cTtc90jCULU', title: 'Usability Heuristic 1: Visibility of System Status', channel: 'NNgroup' },
    { id: 'Ibndy9KLOSQ', title: 'Usability Heuristic 4: Consistency and Standards', channel: 'NNgroup' },
    { id: 'R3TdamGweKw', title: "Using Fitts's Law to Make Links and Buttons Easier to Click", channel: 'NNgroup' },
  ],
  ux5: [
    { id: 'WyXTT30YFjI', title: 'From Storyboarding to Drawing Wireframes', channel: 'Grow with Google' },
    { id: '3F4mWr1cY-8', title: 'How to Design Low-Fidelity Prototypes', channel: 'Grow with Google' },
  ],
  ux6: [
    { id: 'TxvFTg1jpI0', title: 'Figma Design for beginners', channel: 'Figma' },
    { id: '1odqpkfkDL8', title: 'A Guide to Auto Layout: Best Practices, Tips & Tricks | Figma', channel: 'Figma' },
    { id: 'hyXR1erIhoQ', title: 'Figma for Edu: Auto Layout components', channel: 'Figma' },
  ],
  ux7: [
    { id: 'n17dnMChX14', title: 'Introducing: Material 3 Expressive', channel: 'Google Design' },
    { id: 'Xa9L2yx_QH8', title: 'WWDC26: Principles of great design | Apple', channel: 'Apple Developer' },
    { id: 'nA7ildepUJU', title: 'Better Forms Through Visual Organization', channel: 'NNgroup' },
  ],
  ux8: [
    { id: 'Sw3Mg9JbfT8', title: 'Why Accessibility and Inclusion Lead to Better Products | Google UX Design Certificate', channel: 'Grow with Google' },
    { id: 'TpqoB4hadM4', title: 'The Importance of Assistive Technology in Design | Google UX Design Certificate', channel: 'Grow with Google' },
    { id: 'guXNEcwg6os', title: "Designing for Accessibility (Google I/O'19)", channel: 'Google for Developers' },
  ],
  ux9: [
    { id: 'nYCJTea1AUQ', title: 'Usability Testing Tips and Examples', channel: 'Grow with Google' },
    { id: 'PZ2hchA4Jvg', title: 'UX Research & Prototype Testing', channel: 'Grow with Google' },
    { id: 'D5SPB4pwNJc', title: 'Testing, Iterating, and Finalizing Prototypes', channel: 'Grow with Google' },
  ],
  ux10: [
    { id: 't3VW-qa8544', title: 'Figma for Education: Introduction to Design Systems', channel: 'Figma' },
    { id: 'JyCmacSyDY4', title: 'Tokens, variables, and styles - Update: Introduction to design systems', channel: 'Figma' },
    { id: 'EwBIf3RDL-0', title: 'What are design tokens?', channel: 'Figma' },
  ],
  ux11: [
    { id: '02fO4qVnbc0', title: 'Figma for Education: Animation basics in Figma', channel: 'Figma' },
    { id: 'HCD8-JqCtH0', title: 'Figma for Edu: Smart animate with Figma Design', channel: 'Figma' },
    { id: 'RzdWILMmAZs', title: 'Implementing motion with Material Design | Google Design Tutorials', channel: 'Google Design' },
  ],
  ux12: [
    { id: 'jt1WroGHvBs', title: 'Creating a UX Design Portfolio Case Study', channel: 'NNgroup' },
    { id: 'BIGx2ohbCY4', title: 'Build a Website Design Portfolio | Google UX Design Certificate', channel: 'Grow with Google' },
    { id: '__ABPkb0aF8', title: 'Figma tutorial: Intro to Dev Mode', channel: 'Figma' },
  ],

  // ---------- React ----------
  re1: [
    { id: 'SqcY0GlETPk', title: 'React Tutorial for Beginners', channel: 'Programming with Mosh' },
    { id: 'bMknfKXIFA8', title: "React Course - Beginner's Tutorial for React JavaScript Library [2022]", channel: 'freeCodeCamp.org' },
  ],
  re2: [
    { id: 'O6P86uwfdR0', title: 'Learn useState In 15 Minutes - React Hooks Explained', channel: 'Web Dev Simplified', minutes: 15 },
    { id: 'TNhaISOUy6Q', title: '10 React Hooks Explained // Plus Build your own from Scratch', channel: 'Fireship' },
  ],
  re3: [
    { id: 'kK_Wqx3RnHk', title: 'Learn useReducer In 20 Minutes', channel: 'Web Dev Simplified', minutes: 20 },
    { id: '5LrDIWkK_Bc', title: 'Learn useContext In 13 Minutes', channel: 'Web Dev Simplified', minutes: 13 },
  ],
  re4: [
    { id: 't2ypzz6gJm0', title: 'Learn useRef in 11 Minutes', channel: 'Web Dev Simplified', minutes: 11 },
    { id: '0ZJgIjIuY7U', title: 'Learn useEffect In 13 Minutes', channel: 'Web Dev Simplified', minutes: 13 },
    { id: 'MFj_S0Nof90', title: 'Why I Don’t Use useEffect In My React Components', channel: 'Web Dev Simplified' },
  ],
  re5: [
    { id: 'lyEKhv8-3n0', title: 'React Conf Keynote (Day 1)', channel: 'React Conf' },
    { id: '4k6Xgjqkad4', title: 'They made React great again?', channel: 'Fireship' },
    { id: 'THL1OPn72vo', title: 'Learn useMemo In 10 Minutes', channel: 'Web Dev Simplified', minutes: 10 },
  ],
  re6: [
    { id: 'Ul3y1LXxzdU', title: 'Learn React Router v6 In 45 Minutes', channel: 'Web Dev Simplified', minutes: 45 },
    { id: 'r8Dg0KVnfMA', title: 'Learn React Query In 50 Minutes', channel: 'Web Dev Simplified', minutes: 50 },
    { id: '8Xwq35cPwYg', title: 'React Testing for Beginners: Start Here!', channel: 'Programming with Mosh' },
  ],
  re7: [
    { id: 'gSSsZReIFRk', title: 'Next.js App Router: Routing, Data Fetching, Caching', channel: 'Vercel' },
    { id: '31e5c67znF4', title: 'What Does "use client" Do?', channel: 'Dan Abramov' },
    { id: 'iRGc8KQDyQ8', title: 'Composition, Caching, and Architecture in modern Next.js', channel: 'Vercel' },
  ],
  re8: [
    { id: '_FuDMEgIy7I', title: 'Learn React Error Boundaries In 7 Minutes', channel: 'Web Dev Simplified', minutes: 7 },
    { id: 'UUga4-z7b6s', title: 'Junior vs Senior React Folder Structure - How To Organize React Projects', channel: 'Web Dev Simplified' },
    { id: 'cOmehxAU_4s', title: 'How I do an accessibility check -- A11ycasts #11', channel: 'Chrome for Developers' },
  ],
};
