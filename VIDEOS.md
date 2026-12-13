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

## JavaScript + TypeScript and C# / ASP.NET

Source file: `src/data/videos2.js` (`VIDEOS2`).

| Unit | Video title | Channel | Link | How verified |
|---|---|---|---|---|
| js1 JS Basics | JavaScript Course for Beginners – Your First Step to Web Development | Programming with Mosh | https://www.youtube.com/watch?v=W6NZfCO5SIk | oEmbed title + author_name (video agent) |
| js1 JS Basics | Learn JavaScript - Full Course for Beginners | freeCodeCamp.org | https://www.youtube.com/watch?v=PkZNo7MFNFg | oEmbed title + author_name (video agent) |
| js1 JS Basics | JavaScript in 100 Seconds | Fireship | https://www.youtube.com/watch?v=DHjqpvDnNGE | oEmbed title + author_name (video agent) |
| js2 Control Flow & Functions | 100+ JavaScript Concepts you Need to Know | Fireship | https://www.youtube.com/watch?v=lkIFF4maKMU | oEmbed title + author_name (video agent) |
| js2 Control Flow & Functions | JavaScript ES6 Arrow Functions Tutorial | Web Dev Simplified | https://www.youtube.com/watch?v=h33Srr5J9nY | oEmbed title + author_name (video agent) |
| js2 Control Flow & Functions | Learn Closures In 7 Minutes (~7 min) | Web Dev Simplified | https://www.youtube.com/watch?v=3a0I8ICR1Vg | oEmbed title + author_name (video agent) |
| js3 Arrays & Objects | 8 Must Know JavaScript Array Methods | Web Dev Simplified | https://www.youtube.com/watch?v=R8rmfD9Y5-c | oEmbed title + author_name (video agent) |
| js3 Arrays & Objects | Learn JSON in 10 Minutes (~10 min) | Web Dev Simplified | https://www.youtube.com/watch?v=iiADhChRriM | oEmbed title + author_name (video agent) |
| js4 DOM & Events | Learn DOM Manipulation In 18 Minutes (~18 min) | Web Dev Simplified | https://www.youtube.com/watch?v=y17RuWkWdn8 | oEmbed title + author_name (video agent) |
| js4 DOM & Events | Learn JavaScript Event Listeners In 18 Minutes (~18 min) | Web Dev Simplified | https://www.youtube.com/watch?v=XF1_MlZ5l6M | oEmbed title + author_name (video agent) |
| js4 DOM & Events | JavaScript Cookies vs Local Storage vs Session Storage | Web Dev Simplified | https://www.youtube.com/watch?v=GihQAC1I39Q | oEmbed title + author_name (video agent) |
| js5 Modern JavaScript | Why Is Array/Object Destructuring So Useful And How To Use It | Web Dev Simplified | https://www.youtube.com/watch?v=NIq3qLaHCIs | oEmbed title + author_name (video agent) |
| js5 Modern JavaScript | JavaScript ES6 Modules | Web Dev Simplified | https://www.youtube.com/watch?v=cRHQNNcYf6s | oEmbed title + author_name (video agent) |
| js5 Modern JavaScript | Object-oriented Programming in JavaScript: Made Super Simple \| Mosh | Programming with Mosh | https://www.youtube.com/watch?v=PFmuCDHHpwk | oEmbed title + author_name (video agent) |
| js6 Async JavaScript | The Async Await Episode I Promised | Fireship | https://www.youtube.com/watch?v=vn3tm0quoqE | oEmbed title + author_name (video agent) |
| js6 Async JavaScript | JavaScript Promises In 10 Minutes (~10 min) | Web Dev Simplified | https://www.youtube.com/watch?v=DHvZLI7Db8E | oEmbed title + author_name (video agent) |
| js6 Async JavaScript | Learn Fetch API In 6 Minutes (~6 min) | Web Dev Simplified | https://www.youtube.com/watch?v=cuEtnrL9-H0 | oEmbed title + author_name (video agent) |
| js7 TypeScript Basics | TypeScript in 100 Seconds | Fireship | https://www.youtube.com/watch?v=zQnBQ4tB3ZA | oEmbed title + author_name (video agent) |
| js7 TypeScript Basics | TypeScript Tutorial for Beginners | Programming with Mosh | https://www.youtube.com/watch?v=d56mG7DezGs | oEmbed title + author_name (video agent) |
| js7 TypeScript Basics | Learn TypeScript – Full Tutorial | freeCodeCamp.org | https://www.youtube.com/watch?v=30LWjhZzg50 | oEmbed title + author_name (video agent) |
| js8 Advanced TypeScript | Learn TypeScript Generics In 13 Minutes (~13 min) | Web Dev Simplified | https://www.youtube.com/watch?v=EcCTIExsqmI | oEmbed title + author_name (video agent) |
| js8 Advanced TypeScript | No BS TS #14 - Mapped Types in Typescript | Jack Herrington | https://www.youtube.com/watch?v=0-BsmzlMMIw | oEmbed title + author_name (video agent) |
| js8 Advanced TypeScript | 6 TypeScript tips to turn you into a WIZARD | Matt Pocock | https://www.youtube.com/watch?v=lraHlXpuhKs | oEmbed title + author_name (video agent) |
| cs1 C# Basics | C# for Beginners \| Full 2-hour course (~120 min) | dotnet | https://www.youtube.com/watch?v=Z5JS36NlJiU | oEmbed title + author_name (video agent) |
| cs1 C# Basics | C# Tutorial For Beginners - Learn C# Basics in 1 Hour (~60 min) | Programming with Mosh | https://www.youtube.com/watch?v=gfkTfcpWqAY | oEmbed title + author_name (video agent) |
| cs1 C# Basics | C# in 100 Seconds | Fireship | https://www.youtube.com/watch?v=ravLFzIguCM | oEmbed title + author_name (video agent) |
| cs2 Control Flow & Methods | C# Tutorial - Full Course for Beginners | freeCodeCamp.org | https://www.youtube.com/watch?v=GhQdlIFylQ8 | oEmbed title + author_name (video agent) |
| cs2 Control Flow & Methods | C# Fundamentals for Beginners | Microsoft Developer | https://www.youtube.com/watch?v=0QUgvfuKvWU | oEmbed title + author_name (video agent) |
| cs2 Control Flow & Methods | Switch Expressions In C# | IAmTimCorey | https://www.youtube.com/watch?v=ALp3Dro7SE8 | oEmbed title + author_name (video agent) |
| cs3 Object-Oriented C# | Interfaces vs Abstract Classes | Raw Coding | https://www.youtube.com/watch?v=PPZ_vZcF2AU | oEmbed title + author_name (video agent) |
| cs3 Object-Oriented C# | What are record types in C# and how they ACTUALLY work | Nick Chapsas | https://www.youtube.com/watch?v=9v6RENPk5iM | oEmbed title + author_name (video agent) |
| cs4 Collections & LINQ | The Dictionary Data Structure in C# in 10 Minutes or Less (~10 min) | IAmTimCorey | https://www.youtube.com/watch?v=R94JHIXdTk0 | oEmbed title + author_name (video agent) |
| cs4 Collections & LINQ | Part 1   What is LINQ | kudvenkat | https://www.youtube.com/watch?v=z3PowDJKOSA | oEmbed title + author_name (video agent) |
| cs4 Collections & LINQ | Deep .NET: Deep Dive on LINQ with Stephen Toub and Scott Hanselman | dotnet | https://www.youtube.com/watch?v=xKr96nIyCFM | oEmbed title + author_name (video agent) |
| cs5 Modern C# | C# Async / Await - Make your app more responsive and faster with asynchronous programming | IAmTimCorey | https://www.youtube.com/watch?v=2moh18sh5p4 | oEmbed title + author_name (video agent) |
| cs5 Modern C# | Handling Exceptions in C# - When to catch them, where to catch them, and how to catch them | IAmTimCorey | https://www.youtube.com/watch?v=LSkbnpjCEkk | oEmbed title + author_name (video agent) |
| cs5 Modern C# | C# 11's new List Patterns are a bit too powerful | Nick Chapsas | https://www.youtube.com/watch?v=z7bW83Xr1R0 | oEmbed title + author_name (video agent) |
| cs6 ASP.NET Core Fundamentals | ASP.NET Core Full Course For Beginners (.NET 10) | Julio Casal | https://www.youtube.com/watch?v=YbRe4iIVYJk | oEmbed title + author_name (video agent) |
| cs6 ASP.NET Core Fundamentals | Structuring Dependency Injection In ASP.NET Core The Right Way | Milan Jovanović | https://www.youtube.com/watch?v=tKEF6xaeoig | oEmbed title + author_name (video agent) |
| cs6 ASP.NET Core Fundamentals | Middleware in ASP NET Core | kudvenkat | https://www.youtube.com/watch?v=ALu4jtvjSYw | oEmbed title + author_name (video agent) |
| cs7 Web APIs & EF Core | ASP.NET Core Full Course For Beginners (.NET 8) | Julio Casal | https://www.youtube.com/watch?v=AhAxLiGC7Pc | oEmbed title + author_name (video agent) |
| cs7 Web APIs & EF Core | .NET 8 Web API & Entity Framework 🚀 Full CRUD Course (with Code-First Migrations & SQL Server) | Patrick God | https://www.youtube.com/watch?v=b8fFRX0T38M | oEmbed title + author_name (video agent) |
| cs7 Web APIs & EF Core | Getting Started with Entity Framework Core [1 of 5] \| Entity Framework Core for Beginners | dotnet | https://www.youtube.com/watch?v=SryQxUeChMc | oEmbed title + author_name (video agent) |
| cs8 Production ASP.NET | .NET 8 Authentication with Identity in a Web API with Bearer Tokens & Cookies 🔒 | Patrick God | https://www.youtube.com/watch?v=8J3nuUegtL4 | oEmbed title + author_name (video agent) |
| cs8 Production ASP.NET | Intro to Unit Testing in C# using XUnit | IAmTimCorey | https://www.youtube.com/watch?v=ub3P8c87cwk | oEmbed title + author_name (video agent) |
| cs8 Production ASP.NET | Docker Full Course For .NET Developers | Julio Casal | https://www.youtube.com/watch?v=cWMztQwIQNs | oEmbed title + author_name (video agent) |

### Known gaps / compromises (JS/TS + C#)
- **cs3 (Object-Oriented C#):** only 2 videos (interfaces vs abstract classes, records). No famous-channel video for classes/properties/constructors was confirmed; one candidate ("C# Intermediate: Classes, Interfaces and OOP", WUQqnjJiyFc) was a re-upload by "Virginia Velasquez", not Programming with Mosh, so it was dropped. The freeCodeCamp C# course in cs2 also covers classes and constructors.
- **js3 (Arrays & Objects):** only 2 videos (array methods and JSON). No dedicated famous-channel "objects" video was confirmed.
- **cs4:** the kudvenkat LINQ intro is old (pre-.NET Core) but the LINQ basics are unchanged. The dotnet "Deep .NET" LINQ video is advanced (internals/performance). A .NET 9 LINQ video (unqWxgUmDAY) was dropped because it is by "Poorna Soysa", not a famous channel.
- **cs5:** covers async/await, exceptions and pattern matching. Generics and nullable reference types have no video. Every nullable-reference-types candidate found was from a small channel.
- **cs6:** the kudvenkat middleware video is from the ASP.NET Core 2.x era. The pipeline concept still applies, but it uses Startup.cs instead of minimal hosting.
- **cs6/cs7:** both Julio Casal full courses are used: the .NET 10 one for fundamentals and the .NET 8 one for the REST API, DTOs and EF Core build.
- **cs8:** covers Identity/bearer auth, xUnit and Docker. Logging has no video.
- **js6:** there is no standalone event-loop video. The Fireship async/await video opens with the event loop. Philip Roberts' "What the heck is the event loop anyway?" is on the JSConf channel, which is not on the approved list.

## Python and SQL

Source file: `src/data/videos3.js` (`VIDEOS3`). Checked by `node scripts/verify-videos.mjs`.

| Unit | Video title | Channel | Link | How verified |
|---|---|---|---|---|
| py1 Python Basics | Python for Beginners - Learn Coding with Python in 1 Hour (~60 min) | Programming with Mosh | https://www.youtube.com/watch?v=kqtD5dpn9C8 | oEmbed title + author_name (video agent) |
| py1 Python Basics | Python Tutorial for Beginners 2: Strings - Working with Textual Data | Corey Schafer | https://www.youtube.com/watch?v=k9TUPpGqYTo | oEmbed title + author_name (video agent) |
| py1 Python Basics | Python Full Course for free 🐍 | Bro Code | https://www.youtube.com/watch?v=ix9cRaBkVe0 | oEmbed title + author_name (video agent) |
| py2 Control Flow & Functions | Python Tutorial for Beginners 6: Conditionals and Booleans - If, Else, and Elif Statements | Corey Schafer | https://www.youtube.com/watch?v=DZwmZ8Usvnk | oEmbed title + author_name (video agent) |
| py2 Control Flow & Functions | Python Tutorial for Beginners 7: Loops and Iterations - For/While Loops | Corey Schafer | https://www.youtube.com/watch?v=6iF8Xb7Z3wQ | oEmbed title + author_name (video agent) |
| py2 Control Flow & Functions | Python Tutorial for Beginners 8: Functions | Corey Schafer | https://www.youtube.com/watch?v=9Os0o3wzS_I | oEmbed title + author_name (video agent) |
| py3 Data Structures | Python Tutorial for Beginners 4: Lists, Tuples, and Sets | Corey Schafer | https://www.youtube.com/watch?v=W8KRzm-HUcc | oEmbed title + author_name (video agent) |
| py3 Data Structures | Python Tutorial for Beginners 5: Dictionaries - Working with Key-Value Pairs | Corey Schafer | https://www.youtube.com/watch?v=daefaLgNkw0 | oEmbed title + author_name (video agent) |
| py3 Data Structures | Python Tutorial: Comprehensions - How they work and why you should be using them | Corey Schafer | https://www.youtube.com/watch?v=3dt4OGnU5sM | oEmbed title + author_name (video agent) |
| py4 Files, Errors & Modules | Python Tutorial: File Objects - Reading and Writing to Files | Corey Schafer | https://www.youtube.com/watch?v=Uh2ebFW8OYM | oEmbed title + author_name (video agent) |
| py4 Files, Errors & Modules | Python Tutorial: Using Try/Except Blocks for Error Handling | Corey Schafer | https://www.youtube.com/watch?v=NIWwJbo-9_8 | oEmbed title + author_name (video agent) |
| py4 Files, Errors & Modules | Python Tutorial for Beginners 9: Import Modules and Exploring The Standard Library | Corey Schafer | https://www.youtube.com/watch?v=CqvZ3vGoGs0 | oEmbed title + author_name (video agent) |
| py5 Object-Oriented Python | Python OOP Tutorial 1: Classes and Instances | Corey Schafer | https://www.youtube.com/watch?v=ZDa-Z5JzLYM | oEmbed title + author_name (video agent) |
| py5 Object-Oriented Python | Python OOP Tutorial 4: Inheritance - Creating Subclasses | Corey Schafer | https://www.youtube.com/watch?v=RSl87lqOXDE | oEmbed title + author_name (video agent) |
| py5 Object-Oriented Python | This Is Why Python Data Classes Are Awesome | ArjanCodes | https://www.youtube.com/watch?v=CvQ7e6yUtnw | oEmbed title + author_name (video agent) |
| py6 Pythonic Python | Python Tutorial: Generators - How to use them and the benefits you receive | Corey Schafer | https://www.youtube.com/watch?v=bD05uGo_sVI | oEmbed title + author_name (video agent) |
| py6 Pythonic Python | Python Tutorial: Decorators - Dynamically Alter The Functionality Of Your Functions | Corey Schafer | https://www.youtube.com/watch?v=FsAPt_9Bf3U | oEmbed title + author_name (video agent) |
| py6 Pythonic Python | Python Typing - Type Hints & Annotations | Tech With Tim | https://www.youtube.com/watch?v=QORvB-_mbZ0 | oEmbed title + author_name (video agent) |
| py7 Web with Flask | Python Flask Tutorial: Full-Featured Web App Part 1 - Getting Started | Corey Schafer | https://www.youtube.com/watch?v=MwZwr5Tvyxo | oEmbed title + author_name (video agent) |
| py7 Web with Flask | Getting Started With Flask-SQLAlchemy | Pretty Printed | https://www.youtube.com/watch?v=jTiyt6W1Qpo | oEmbed title + author_name (video agent) |
| py7 Web with Flask | Intro to Flask Blueprints | Pretty Printed | https://www.youtube.com/watch?v=pjVhrIJFUEs | oEmbed title + author_name (video agent) |
| py8 Production Python | Please Learn How To Write Tests in Python… • Pytest Tutorial | Tech With Tim | https://www.youtube.com/watch?v=EgpLj86ZHFQ | oEmbed title + author_name (video agent) |
| py8 Production Python | This Tool Replaces pip, Poetry, pyenv, and More (It's Fast) | ArjanCodes | https://www.youtube.com/watch?v=qh98qOND6MI | oEmbed title + author_name (video agent) |
| py8 Production Python | Python Tutorial: AsyncIO - Complete Guide to Asynchronous Programming with Animations | Corey Schafer | https://www.youtube.com/watch?v=oAkLSJNr5zY | oEmbed title + author_name (video agent) |
| sq1 Database & SELECT basics | SQL Tutorial - Full Database Course for Beginners | freeCodeCamp.org | https://www.youtube.com/watch?v=HXV3zeQKqGY | oEmbed title + author_name (video agent) |
| sq1 Database & SELECT basics | Select Statement in MySQL \| Beginner MySQL Series | Alex The Analyst | https://www.youtube.com/watch?v=HYD8KjPB9F8 | oEmbed title + author_name (video agent) |
| sq1 Database & SELECT basics | Limit + Aliasing in MySQL \| MySQL Beginner Series | Alex The Analyst | https://www.youtube.com/watch?v=ZnAydTqCtFU | oEmbed title + author_name (video agent) |
| sq2 Filtering & functions | Where Clause in MySQL \| Beginner MySQL Series | Alex The Analyst | https://www.youtube.com/watch?v=MARn_mssG4A | oEmbed title + author_name (video agent) |
| sq2 Filtering & functions | String Functions in MySQL \| Intermediate MySQL Series | Alex The Analyst | https://www.youtube.com/watch?v=KRXSJb9ql1Y | oEmbed title + author_name (video agent) |
| sq2 Filtering & functions | Case Statements in MySQL \| Intermediate MySQL | Alex The Analyst | https://www.youtube.com/watch?v=RYIiOG4LsvQ | oEmbed title + author_name (video agent) |
| sq3 Aggregation | Group By + Order By in MySQL \| Beginner MySQL Series | Alex The Analyst | https://www.youtube.com/watch?v=zgYqUP_PhQo | oEmbed title + author_name (video agent) |
| sq3 Aggregation | Having vs Where in MySQL \| Beginner MySQL Series | Alex The Analyst | https://www.youtube.com/watch?v=dCNjUOc1cBY | oEmbed title + author_name (video agent) |
| sq4 Joins | Joins in MySQL \| Intermediate MySQL | Alex The Analyst | https://www.youtube.com/watch?v=lXQzD09BOH0 | oEmbed title + author_name (video agent) |
| sq4 Joins | Unions in MySQL \| Intermediate MySQL | Alex The Analyst | https://www.youtube.com/watch?v=iTQW_nDp938 | oEmbed title + author_name (video agent) |
| sq4 Joins | SQL Course for Beginners [Full Course] | Programming with Mosh | https://www.youtube.com/watch?v=7S_tz1z_5bA | oEmbed title + author_name (video agent) |
| sq5 Subqueries & CTEs | Subqueries in MySQL \| Intermediate MySQL | Alex The Analyst | https://www.youtube.com/watch?v=Vj6RqA_X-IE | oEmbed title + author_name (video agent) |
| sq5 Subqueries & CTEs | CTEs in MySQL \| Advanced MySQL Series | Alex The Analyst | https://www.youtube.com/watch?v=UC7uvOqcUTs | oEmbed title + author_name (video agent) |
| sq5 Subqueries & CTEs | Window Functions in MySQL \| Intermediate MySQL | Alex The Analyst | https://www.youtube.com/watch?v=7NBt0V8ebGk | oEmbed title + author_name (video agent) |
| sq6 Database Design | Database Design Course - Learn how to design and plan a database for beginners | freeCodeCamp.org | https://www.youtube.com/watch?v=ztHopE5Wnpc | oEmbed title + author_name (video agent) |
| sq6 Database Design | MySQL: FOREIGN KEYS are easy (kind of) | Bro Code | https://www.youtube.com/watch?v=rFssfx37UJw | oEmbed title + author_name (video agent) |
| sq7 Modifying data & transactions | MySQL: How to UPDATE and DELETE data from a TABLE | Bro Code | https://www.youtube.com/watch?v=OB2leB2iZ6U | oEmbed title + author_name (video agent) |
| sq7 Modifying data & transactions | MySQL: AUTOCOMMIT, COMMIT, ROLLBACK | Bro Code | https://www.youtube.com/watch?v=GOQVlrQohtM | oEmbed title + author_name (video agent) |
| sq7 Modifying data & transactions | Relational Database ACID Transactions (Explained by Example) | Hussein Nasser | https://www.youtube.com/watch?v=pomxJOFVcQs | oEmbed title + author_name (video agent) |
| sq8 Performance & real-world SQL | MySQL: INDEXES are awesome | Bro Code | https://www.youtube.com/watch?v=t0grczCICMk | oEmbed title + author_name (video agent) |
| sq8 Performance & real-world SQL | MySQL VIEWS are awesome | Bro Code | https://www.youtube.com/watch?v=wciubfRhvtM | oEmbed title + author_name (video agent) |
| sq8 Performance & real-world SQL | Hacking Websites with SQL Injection - Computerphile | Computerphile | https://www.youtube.com/watch?v=_jKylhJtPmI | oEmbed title + author_name (video agent) |

### Known gaps / compromises (Python + SQL)
- **sq3 (Aggregation):** only 2 videos (GROUP BY/ORDER BY and HAVING vs WHERE). Aggregate functions (COUNT/SUM/AVG) are shown inside the GROUP BY video; no separate famous-channel video was added.
- **sq6 (Database Design):** only 2 videos (freeCodeCamp database design course, which covers keys, relationships, ER diagrams and normalization; Bro Code foreign keys). Dedicated normalization videos found were from channels not on the approved list (e.g. Decomplexify).
- **sq1-sq5:** mostly Alex The Analyst's MySQL series. The SQL is standard, but some syntax (LIMIT, string functions) is MySQL-flavoured.
- **sq7:** isolation levels have no video (Hussein Nasser's ACID video touches isolation; no dedicated isolation-levels video from an approved channel was confirmed). CREATE/ALTER TABLE are covered in the freeCodeCamp SQL course (sq1).
- **sq8:** covers indexes, views and SQL injection. EXPLAIN/query plans, parameterized queries and engine differences (PostgreSQL/MySQL/SQLite/SQL Server) have no dedicated video.
- **sq4:** the Mosh SQL course is a full 3-hour course. Its joins chapter is the relevant part. FULL/self join are not shown as separate videos.
- **py1:** the Bro Code course is ~12 hours (2024). Treat it as a reference course, not a single lesson.
- **py2:** covers if/elif, loops and functions. *args/**kwargs and scope have no separate video. The Corey Schafer functions video covers args/kwargs.
- **py4:** pathlib and pip/venv have no separate video here. Corey Schafer's venv video (Kg1Yvry_Ydk) was found in search but not oEmbed-checked, so it was left out.
- **py5:** dunder methods have no video here. Corey Schafer's OOP Tutorial 5 (3ohzBxoFHAY) was found in search but not oEmbed-checked, and the unit already has 3 videos.
- **py6:** context managers, lambdas, collections/itertools/datetime/json have no video. The unit is capped at 3.
- **py7:** the Corey Schafer Flask series is from 2018 (Flask 1.x). The concepts still apply. JSON APIs have no dedicated video.
- **py8:** covers pytest, uv and asyncio. Logging, packaging and deployment have no video.
- **Recency:** most Corey Schafer basics videos predate Python 3.12. The Bro Code course, ArjanCodes uv video, Tech With Tim pytest video and Corey Schafer AsyncIO video are recent.

## Vue and Flutter

Source file: `src/data/videos4.js` (`VIDEOS4`). Checked by `node scripts/verify-videos.mjs`.

| Unit | Video title | Channel | Link | How verified |
|---|---|---|---|---|
| vu1 Vue Basics | Vue.js Explained in 100 Seconds | Fireship | https://www.youtube.com/watch?v=nhBVL41-_Cw | oEmbed title + author_name (video agent) |
| vu1 Vue Basics | The Best way to learn Vue in 2025 - CRASH COURSE | Vue Mastery | https://www.youtube.com/watch?v=s9URD3PefTk | oEmbed title + author_name (video agent) |
| vu1 Vue Basics | Vue JS 3 Tutorial for Beginners #1 - Introduction | Net Ninja | https://www.youtube.com/watch?v=YrxBCBibVo0 | oEmbed title + author_name (video agent) |
| vu2 Reactivity & Rendering | Vue JS 3 Tutorial for Beginners #3 - Vue.js Basics (part 2) | Net Ninja | https://www.youtube.com/watch?v=CYPZBK8zUik | oEmbed title + author_name (video agent) |
| vu2 Reactivity & Rendering | Vue JS 3 Tutorial for Beginners #10 - The Composition API (part 1) | Net Ninja | https://www.youtube.com/watch?v=V-kxBWcPJfo | oEmbed title + author_name (video agent) |
| vu2 Reactivity & Rendering | Vue JS 3 Tutorial for Beginners #7 - Forms & Inputs | Net Ninja | https://www.youtube.com/watch?v=ixOcve5PX-Q | oEmbed title + author_name (video agent) |
| vu3 Components | Vue JS 3 Tutorial for Beginners #4 - The Vue CLI & Bigger Projects (part 1) | Net Ninja | https://www.youtube.com/watch?v=GWRvrSqnFbM | oEmbed title + author_name (video agent) |
| vu3 Components | Vue JS 3 Tutorial for Beginners #5 - The Vue CLI & Bigger Projects (part 2) | Net Ninja | https://www.youtube.com/watch?v=KM1U6DqZf8M | oEmbed title + author_name (video agent) |
| vu3 Components | Vue Slots Simplified | LearnVue | https://www.youtube.com/watch?v=orGcdmCRCc0 | oEmbed title + author_name (video agent) |
| vu4 Composition API in depth | Vue 3 Lifecycle Hooks Simplified | LearnVue | https://www.youtube.com/watch?v=xefB0ndqK0Y | oEmbed title + author_name (video agent) |
| vu4 Composition API in depth | Vue 3 Watch vs WatchEffect! Watch OUT, you'll probably get this wrong! | Program With Erik | https://www.youtube.com/watch?v=QkadKspKoJo | oEmbed title + author_name (video agent) |
| vu4 Composition API in depth | Vue JS 3 Tutorial for Beginners #11 - The Composition API (part 2) | Net Ninja | https://www.youtube.com/watch?v=0FwBjPeLqQ8 | oEmbed title + author_name (video agent) |
| vu5 Routing with Vue Router | Vue JS 3 Tutorial for Beginners #8 - The Vue Router | Net Ninja | https://www.youtube.com/watch?v=juocv4AtrHo | oEmbed title + author_name (video agent) |
| vu5 Routing with Vue Router | Vue.js Crash Course | Traversy Media | https://www.youtube.com/watch?v=VeNfHj6MhgA | oEmbed title + author_name (video agent) |
| vu6 State & Data | Pinia Crash Course #1 - What is Pinia? | Net Ninja | https://www.youtube.com/watch?v=u0B9dysw29A | oEmbed title + author_name (video agent) |
| vu6 State & Data | Vue State Management Pinia Crash Course - Pinia Tutorial Vue.js 3 | Program With Erik | https://www.youtube.com/watch?v=Ok6vO98RV_Q | oEmbed title + author_name (video agent) |
| vu6 State & Data | An Easy Vue 3 Skeleton Loading Screen with Suspense | LearnVue | https://www.youtube.com/watch?v=2-jQ1v6X7vA | oEmbed title + author_name (video agent) |
| vu7 TypeScript & Testing | Vue 3 TypeScript Crash Course 2023 | Program With Erik | https://www.youtube.com/watch?v=vf84v0e4q3Q | oEmbed title + author_name (video agent) |
| vu7 TypeScript & Testing | Vue 3 with TypeScript Tutorial #3 - Composition API & TypeScript | Net Ninja | https://www.youtube.com/watch?v=H-hXNym2CK8 | oEmbed title + author_name (video agent) |
| vu7 TypeScript & Testing | Learn Vitest and Testing Library In 40 Minutes | Program With Erik | https://www.youtube.com/watch?v=FJRuG85tXV0 | oEmbed title + author_name (video agent) |
| vu8 Production & Nuxt | Nuxt in 100 Seconds | Fireship | https://www.youtube.com/watch?v=dCxSsr5xuL8 | oEmbed title + author_name (video agent) |
| vu8 Production & Nuxt | Nuxt 3 Crash Course #1 - What is Nuxt? | Net Ninja | https://www.youtube.com/watch?v=GBdO5myZNsQ | oEmbed title + author_name (video agent) |
| vu8 Production & Nuxt | Nuxt 3 Crash Course #8 - Fetching Data | Net Ninja | https://www.youtube.com/watch?v=tGhMaMIYRiI | oEmbed title + author_name (video agent) |
| fl1 Dart Basics | Dart in 100 Seconds | Fireship | https://www.youtube.com/watch?v=NrO0CJCbYLA | oEmbed title + author_name (video agent) |
| fl1 Dart Basics | Dart Programming Tutorial - Full Course | freeCodeCamp.org | https://www.youtube.com/watch?v=Ej_Pcr4uC2Q | oEmbed title + author_name (video agent) |
| fl1 Dart Basics | Dart Crash Course #5 - Lists & Sets | Net Ninja | https://www.youtube.com/watch?v=OjX0lOCn-8Q | oEmbed title + author_name (video agent) |
| fl2 Dart OOP & Async | Dart Crash Course #8 - Classes | Net Ninja | https://www.youtube.com/watch?v=R5wAK_kgqjo | oEmbed title + author_name (video agent) |
| fl2 Dart OOP & Async | Patterns #DecodingFlutter | Flutter | https://www.youtube.com/watch?v=aLvlqD4QS7Y | oEmbed title + author_name (video agent) |
| fl2 Dart OOP & Async | Async/Await - Flutter in Focus | Flutter | https://www.youtube.com/watch?v=SmTCmDMi4BY | oEmbed title + author_name (video agent) |
| fl3 Flutter Basics | Flutter in 100 seconds | Fireship | https://www.youtube.com/watch?v=lHhRhPV--G0 | oEmbed title + author_name (video agent) |
| fl3 Flutter Basics | Flutter Crash Course #4 - Making a New Flutter Project | Net Ninja | https://www.youtube.com/watch?v=adNHZVBd284 | oEmbed title + author_name (video agent) |
| fl3 Flutter Basics | Flutter Crash Course #6 - Widgets | Net Ninja | https://www.youtube.com/watch?v=L0izVqsaxLI | oEmbed title + author_name (video agent) |
| fl4 Layouts | Flutter Crash Course #11 - Columns | Net Ninja | https://www.youtube.com/watch?v=dLnwHbbhABE | oEmbed title + author_name (video agent) |
| fl4 Layouts | ListView (Flutter Widget of the Week) | Flutter | https://www.youtube.com/watch?v=KJpkjHGiI5A | oEmbed title + author_name (video agent) |
| fl4 Layouts | LayoutBuilder (Flutter Widget of the Week) | Google for Developers | https://www.youtube.com/watch?v=IYDVcriKjsw | oEmbed title + author_name (video agent) |
| fl5 Interactivity & State | Flutter Crash Course #16 - Stateful Widgets | Net Ninja | https://www.youtube.com/watch?v=Ab6TWjayrR0 | oEmbed title + author_name (video agent) |
| fl5 Interactivity & State | Flutter Forms Tutorial #2 - TextField Widget | Net Ninja | https://www.youtube.com/watch?v=2QxzqkLzAG8 | oEmbed title + author_name (video agent) |
| fl5 Interactivity & State | GestureDetector (Widget of the Week) | Flutter | https://www.youtube.com/watch?v=WhVXkCFPmK4 | oEmbed title + author_name (video agent) |
| fl6 Navigation & Theming | Flutter Tutorial - How To Navigate to New Screen and Back \| Navigator Push/Pop Routes | HeyFlutter․com | https://www.youtube.com/watch?v=yuGaEsLRB38 | oEmbed title + author_name (video agent) |
| fl6 Navigation & Theming | How to Build a Bottom Navigation Bar with Nested Routes Using Flutter Go Router | HeyFlutter․com | https://www.youtube.com/watch?v=S8juKcQRyNI | oEmbed title + author_name (video agent) |
| fl6 Navigation & Theming | LIGHT ☀️🌘 DARK mode • Flutter Tutorial📱 | Mitch Koko | https://www.youtube.com/watch?v=-jdtfJe_sII | oEmbed title + author_name (video agent) |
| fl7 State Management & Data | Flutter Riverpod 2 Tutorial for Beginners \| Riverpod Generator | Rivaan Ranawat | https://www.youtube.com/watch?v=pwflXIA-6YQ | oEmbed title + author_name (video agent) |
| fl7 State Management & Data | Flutter Tutorial - FutureBuilder - Load JSON From Network & Local | HeyFlutter․com | https://www.youtube.com/watch?v=Rlf5q2EGHzc | oEmbed title + author_name (video agent) |
| fl7 State Management & Data | shared_preferences (Package of the Week) | Flutter | https://www.youtube.com/watch?v=sa_U0jffQII | oEmbed title + author_name (video agent) |
| fl8 Production Flutter | Flutter Testing For Beginners - The Ultimate Guide | Robert Brunhage | https://www.youtube.com/watch?v=RDY6UYh-nyg | oEmbed title + author_name (video agent) |
| fl8 Production Flutter | Get to know Firebase for Flutter \| Workshop | Firebase | https://www.youtube.com/watch?v=4wunbF29Kkg | oEmbed title + author_name (video agent) |
| fl8 Production Flutter | Flutter Tutorial - How To Publish Flutter App On Play Store [2024] Build, Release & Deploy App | HeyFlutter․com | https://www.youtube.com/watch?v=g0GNuoCOtaQ | oEmbed title + author_name (video agent) |

### Known gaps / compromises (Vue + Flutter)
- **Recency (Vue):** the Net Ninja "Vue JS 3 Tutorial for Beginners" series (vu1-vu5) is from 2020-2021. It uses the Vue CLI and `setup()` instead of create-vue/Vite and `<script setup>`. The concepts are the same. The Vue Mastery 2025 crash course (vu1) and the Traversy Media crash course (vu5, Vite) are the up-to-date ones.
- **vu3:** provide/inject and `v-model` on components (`defineModel`) have no video. Every famous-channel candidate found was from a channel not on the approved list (e.g. Andre Madarang, Justin Brooks, KoderHQ), so they were left out.
- **vu4:** template refs and composables have no dedicated video. Net Ninja #11 shows reusable composition functions. A Laracasts "Composables Example" episode was confirmed but not used.
- **vu5:** only 2 videos, and navigation guards and lazy-loaded routes have no dedicated video. Every guard/lazy-loading video found was from an obscure channel (Tony Xhepa, Build to Learn, Learning with Rodo). The Traversy Media crash course is a full course, and its router section is the relevant part.
- **vu6:** error handling has no video. Async components are shown only through Suspense (LearnVue).
- **vu7:** there is no dedicated Vue Test Utils video. The Program With Erik Vitest video uses Testing Library. A "Vitest Crash Course" (qtm3wjM2eGI) turned out to be a re-upload of Web Dev Simplified, so it was dropped.
- **vu8:** performance and build/deploy have no video. The unit covers Nuxt only (intro, file routing, `useFetch`/data fetching).
- **fl1:** null safety has no dedicated video. The freeCodeCamp Dart course and Fireship's 100 seconds cover it.
- **fl2:** mixins, records and Streams have no separate video because the unit is capped at 3. Flutter's "Records (Technique of the Week)" (r9asTZYLjF0), "Dart Futures - Flutter in Focus" (OTS-ap9_aXc) and "Dart Streams - Flutter in Focus" (nQBpOIHE4eE) were all oEmbed-confirmed and can be swapped in.
- **fl4:** Stack (liEGSeD3Zt8, Flutter) and Expanded (_rnZaagadyo, Google for Developers) Widget of the Week videos were confirmed but left out because of the 3-video cap. GridView has no video.
- **fl5:** form validation has no dedicated video. Net Ninja's Flutter Forms series covers TextField and user input.
- **fl6:** Material 3 theming is only covered by the Mitch Koko light/dark mode video. Flutter's "Material 3 from design to deployment" (7nrhTdS7dHg) was confirmed and is an alternative.
- **fl7:** Provider has no video (the unit uses Riverpod). The HeyFlutter FutureBuilder video covers HTTP + JSON loading.
- **fl8:** animations have no video because the unit is capped at 3 (testing, Firebase, release). The Firebase workshop is long-form.
- **Channel name:** the HeyFlutter channel name is `HeyFlutter․com` with U+2024 (one-dot leader), not an ASCII period. videos4.js stores it as `'HeyFlutter․com'` so the verify script's channel check matches.
- **Widget of the Week:** some Widget of the Week videos now report `Google for Developers` as author and others report `Flutter`. Each entry stores the author oEmbed returned.
