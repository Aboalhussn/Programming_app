# Unit videos

Source of truth: `src/data/videos.js`. All videos are English, from official or well-known channels. Each one was checked against YouTube oEmbed (`https://www.youtube.com/oembed?url=…&format=json`), which returns the exact title and channel and gives 401/404 for removed or private videos. Checked Dec 2026.

To re-check (runs weekly in CI): `node scripts/verify-videos.mjs`. It exits with code 1 if any video is missing, and it warns if a channel name has changed.

| Unit | Video title | Channel | Link | How verified |
|---|---|---|---|---|
| ux1 UX Foundations | Intro to UX (User Experience) \| Google UX Design Certificate | Grow with Google | https://www.youtube.com/watch?v=2QQQtiFwXjU | oEmbed/watch-page metadata (lead agent) |
| ux1 UX Foundations | UX Design: Tools, Terms, & Platforms You Need | Grow with Google | https://www.youtube.com/watch?v=_PFqcMh7Uqk | oEmbed/watch-page metadata (lead agent) |
| ux2 Research & Empathy | How to Empathy Map | NNgroup | https://www.youtube.com/watch?v=9HwpR3Njq00 | oEmbed title + author_name (video agent) |
| ux2 Research & Empathy | Customer Journey Mapping 101 | NNgroup | https://www.youtube.com/watch?v=2W13ext26kQ | oEmbed/watch-page metadata (lead agent) |
| ux3 Visual Design Basics | UX Mockups: Design, Layout, and Typography | Grow with Google | https://www.youtube.com/watch?v=_-dNJcc7uPo | oEmbed/watch-page metadata (lead agent) |
| ux3 Visual Design Basics | Color Crash Course for UI/UX Designers [By Example] | DesignCourse | https://www.youtube.com/watch?v=Ewj85eIda74 | oEmbed title + author_name (video agent) |
| ux4 Usability Heuristics & UX Laws | Usability Heuristic 1: Visibility of System Status | NNgroup | https://www.youtube.com/watch?v=cTtc90jCULU | oEmbed/watch-page metadata (lead agent) |
| ux4 Usability Heuristics & UX Laws | Usability Heuristic 4: Consistency and Standards | NNgroup | https://www.youtube.com/watch?v=Ibndy9KLOSQ | oEmbed title + author_name (video agent) |
| ux4 Usability Heuristics & UX Laws | Using Fitts's Law to Make Links and Buttons Easier to Click | NNgroup | https://www.youtube.com/watch?v=R3TdamGweKw | oEmbed title + author_name (video agent) |
| ux5 Wireframes & Lo-fi Prototypes | From Storyboarding to Drawing Wireframes | Grow with Google | https://www.youtube.com/watch?v=WyXTT30YFjI | oEmbed/watch-page metadata (lead agent) |
| ux5 Wireframes & Lo-fi Prototypes | How to Design Low-Fidelity Prototypes | Grow with Google | https://www.youtube.com/watch?v=3F4mWr1cY-8 | oEmbed/watch-page metadata (lead agent) |
| ux6 Figma Essentials | Figma Design for beginners | Figma | https://www.youtube.com/watch?v=TxvFTg1jpI0 | oEmbed/watch-page metadata (lead agent) |
| ux6 Figma Essentials | A Guide to Auto Layout: Best Practices, Tips & Tricks \| Figma | Figma | https://www.youtube.com/watch?v=1odqpkfkDL8 | oEmbed/watch-page metadata (lead agent) |
| ux6 Figma Essentials | Figma for Edu: Auto Layout components | Figma | https://www.youtube.com/watch?v=hyXR1erIhoQ | oEmbed/watch-page metadata (lead agent) |
| ux7 Platforms & UI Patterns | Introducing: Material 3 Expressive | Google Design | https://www.youtube.com/watch?v=n17dnMChX14 | oEmbed/watch-page metadata (lead agent) |
| ux7 Platforms & UI Patterns | WWDC26: Principles of great design \| Apple | Apple Developer | https://www.youtube.com/watch?v=Xa9L2yx_QH8 | oEmbed title + author_name (video agent) |
| ux7 Platforms & UI Patterns | Better Forms Through Visual Organization | NNgroup | https://www.youtube.com/watch?v=nA7ildepUJU | oEmbed title + author_name (video agent) |
| ux8 Accessibility (WCAG 2.2) | Why Accessibility and Inclusion Lead to Better Products \| Google UX Design Certificate | Grow with Google | https://www.youtube.com/watch?v=Sw3Mg9JbfT8 | oEmbed title + author_name (video agent) |
| ux8 Accessibility (WCAG 2.2) | The Importance of Assistive Technology in Design \| Google UX Design Certificate | Grow with Google | https://www.youtube.com/watch?v=TpqoB4hadM4 | oEmbed title + author_name (video agent) |
| ux8 Accessibility (WCAG 2.2) | Designing for Accessibility (Google I/O'19) | Google for Developers | https://www.youtube.com/watch?v=guXNEcwg6os | oEmbed title + author_name (video agent) |
| ux9 Usability Testing | Usability Testing Tips and Examples | Grow with Google | https://www.youtube.com/watch?v=nYCJTea1AUQ | oEmbed/watch-page metadata (lead agent) |
| ux9 Usability Testing | UX Research & Prototype Testing | Grow with Google | https://www.youtube.com/watch?v=PZ2hchA4Jvg | oEmbed/watch-page metadata (lead agent) |
| ux9 Usability Testing | Testing, Iterating, and Finalizing Prototypes | Grow with Google | https://www.youtube.com/watch?v=D5SPB4pwNJc | oEmbed/watch-page metadata (lead agent) |
| ux10 Design Systems | Figma for Education: Introduction to Design Systems | Figma | https://www.youtube.com/watch?v=t3VW-qa8544 | oEmbed title + author_name (video agent) |
| ux10 Design Systems | Tokens, variables, and styles - Update: Introduction to design systems | Figma | https://www.youtube.com/watch?v=JyCmacSyDY4 | oEmbed title + author_name (video agent) |
| ux10 Design Systems | What are design tokens? | Figma | https://www.youtube.com/watch?v=EwBIf3RDL-0 | oEmbed title + author_name (video agent) |
| ux11 Interaction & Motion | Figma for Education: Animation basics in Figma | Figma | https://www.youtube.com/watch?v=02fO4qVnbc0 | oEmbed title + author_name (video agent) |
| ux11 Interaction & Motion | Figma for Edu: Smart animate with Figma Design | Figma | https://www.youtube.com/watch?v=HCD8-JqCtH0 | oEmbed title + author_name (video agent) |
| ux11 Interaction & Motion | Implementing motion with Material Design \| Google Design Tutorials | Google Design | https://www.youtube.com/watch?v=RzdWILMmAZs | oEmbed title + author_name (video agent) |
| ux12 Hi-fi, Handoff & Portfolio | Creating a UX Design Portfolio Case Study | NNgroup | https://www.youtube.com/watch?v=jt1WroGHvBs | oEmbed title + author_name (video agent) |
| ux12 Hi-fi, Handoff & Portfolio | Build a Website Design Portfolio \| Google UX Design Certificate | Grow with Google | https://www.youtube.com/watch?v=BIGx2ohbCY4 | oEmbed title + author_name (video agent) |
| ux12 Hi-fi, Handoff & Portfolio | Figma tutorial: Intro to Dev Mode | Figma | https://www.youtube.com/watch?v=__ABPkb0aF8 | oEmbed/watch-page metadata (lead agent) |
| re1 Setup & Describing the UI | React Tutorial for Beginners | Programming with Mosh | https://www.youtube.com/watch?v=SqcY0GlETPk | oEmbed/watch-page metadata (lead agent) |
| re1 Setup & Describing the UI | React Course - Beginner's Tutorial for React JavaScript Library [2022] | freeCodeCamp.org | https://www.youtube.com/watch?v=bMknfKXIFA8 | oEmbed/watch-page metadata (lead agent) |
| re2 Adding Interactivity | Learn useState In 15 Minutes - React Hooks Explained (~15 min) | Web Dev Simplified | https://www.youtube.com/watch?v=O6P86uwfdR0 | oEmbed title + author_name (video agent) |
| re2 Adding Interactivity | 10 React Hooks Explained // Plus Build your own from Scratch | Fireship | https://www.youtube.com/watch?v=TNhaISOUy6Q | oEmbed title + author_name (video agent) |
| re3 Managing State | Learn useReducer In 20 Minutes (~20 min) | Web Dev Simplified | https://www.youtube.com/watch?v=kK_Wqx3RnHk | oEmbed title + author_name (video agent) |
| re3 Managing State | Learn useContext In 13 Minutes (~13 min) | Web Dev Simplified | https://www.youtube.com/watch?v=5LrDIWkK_Bc | oEmbed title + author_name (video agent) |
| re4 Escape Hatches | Learn useRef in 11 Minutes (~11 min) | Web Dev Simplified | https://www.youtube.com/watch?v=t2ypzz6gJm0 | oEmbed title + author_name (video agent) |
| re4 Escape Hatches | Learn useEffect In 13 Minutes (~13 min) | Web Dev Simplified | https://www.youtube.com/watch?v=0ZJgIjIuY7U | oEmbed title + author_name (video agent) |
| re4 Escape Hatches | Why I Don’t Use useEffect In My React Components | Web Dev Simplified | https://www.youtube.com/watch?v=MFj_S0Nof90 | oEmbed title + author_name (video agent) |
| re5 Performance & React 19 | React Conf Keynote (Day 1) | React Conf | https://www.youtube.com/watch?v=lyEKhv8-3n0 | oEmbed title + author_name (video agent) |
| re5 Performance & React 19 | They made React great again? | Fireship | https://www.youtube.com/watch?v=4k6Xgjqkad4 | oEmbed title + author_name (video agent) |
| re5 Performance & React 19 | Learn useMemo In 10 Minutes (~10 min) | Web Dev Simplified | https://www.youtube.com/watch?v=THL1OPn72vo | oEmbed title + author_name (video agent) |
| re6 TypeScript, Routing, Data & Testing | Learn React Router v6 In 45 Minutes (~45 min) | Web Dev Simplified | https://www.youtube.com/watch?v=Ul3y1LXxzdU | oEmbed title + author_name (video agent) |
| re6 TypeScript, Routing, Data & Testing | Learn React Query In 50 Minutes (~50 min) | Web Dev Simplified | https://www.youtube.com/watch?v=r8Dg0KVnfMA | oEmbed title + author_name (video agent) |
| re6 TypeScript, Routing, Data & Testing | React Testing for Beginners: Start Here! | Programming with Mosh | https://www.youtube.com/watch?v=8Xwq35cPwYg | oEmbed/watch-page metadata (lead agent) |
| re7 Server Components & Next.js App Router | Next.js App Router: Routing, Data Fetching, Caching | Vercel | https://www.youtube.com/watch?v=gSSsZReIFRk | oEmbed/watch-page metadata (lead agent) |
| re7 Server Components & Next.js App Router | What Does "use client" Do? | Dan Abramov | https://www.youtube.com/watch?v=31e5c67znF4 | oEmbed title + author_name (video agent) |
| re7 Server Components & Next.js App Router | Composition, Caching, and Architecture in modern Next.js | Vercel | https://www.youtube.com/watch?v=iRGc8KQDyQ8 | oEmbed title + author_name (video agent) |
| re8 Production React | Learn React Error Boundaries In 7 Minutes (~7 min) | Web Dev Simplified | https://www.youtube.com/watch?v=_FuDMEgIy7I | oEmbed title + author_name (video agent) |
| re8 Production React | Junior vs Senior React Folder Structure - How To Organize React Projects | Web Dev Simplified | https://www.youtube.com/watch?v=UUga4-z7b6s | oEmbed title + author_name (video agent) |
| re8 Production React | How I do an accessibility check -- A11ycasts #11 | Chrome for Developers | https://www.youtube.com/watch?v=cOmehxAU_4s | oEmbed title + author_name (video agent) |

## Known gaps / compromises
- **re6:** has no React-specific TypeScript video (limit is 3 per unit). Its slots go to Router, TanStack Query and Testing. A general TS course you could use instead: Programming with Mosh "TypeScript Tutorial for Beginners" (d56mG7DezGs).
- **re8:** covers error boundaries, folder structure and accessibility checks. No verified famous-channel video was found for form validation (React Hook Form/Zod) or deployment. Every candidate was from a small channel.
- **ux4:** NNgroup has no single video covering all 10 heuristics. This unit uses heuristics #1 and #4 plus Fitts's Law. Heuristic #10 (iIQVRzatb50, NNgroup, verified) is another option.
- **re5:** React Compiler: 3A7bq_pMvnY was dropped because it is a re-upload by "MasterDotDev", not Web Dev Simplified. The compiler is covered by the React Conf 2024 Day 1 keynote.
- **re4:** the Web Dev Simplified videos are older (pre-React 19) but still correct for refs/effects. useEffectEvent is not covered by any of them.
