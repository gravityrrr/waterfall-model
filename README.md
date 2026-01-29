Team 11
Project: Engineering GPA Suite (Dynamic Website)

Requirement Gathering:
● Develop a comprehensive GPA calculator specifically for Engineering students.
● Include functionality for both SGPA (Semester Grade Point Average) and CGPA (Cumulative Grade Point Average).
● Implement a novel "Goal Predictor" feature to help students plan their academic targets.
● Ensure the user interface is futuristic, highly responsive, and visually distinct (Black & White "Noir" theme).

Acceptance Criteria:
● The application must accurately calculate weighted averages for both SGPA and CGPA.
● The Goal Predictor must handle edge cases (e.g., targets that are mathematically impossible).
● The UI must be fully responsive, working seamlessly on mobile and desktop devices.
● The "Future Noir" aesthetic with floating animations must be consistent throughout the app.

Design Plan:
Sprint Planning
● Sprint 1: Requirement Analysis and setting up the multi-file architecture (HTML/CSS/JS).
● Sprint 2: Core Logic Implementation – Developing the algorithms for SGPA, CGPA, and Goal Prediction.
● Sprint 3: UI/UX Refinement – Implementing the futuristic black-and-white theme, glassmorphism effects, and floating background animations.

System Architecture
● Utilize a modular approach with separate files for logic (`script.js`), styling (`style.css`), and structure (`index.html`).
● Client-side architecture to ensure zero latency and offline capability.
● clear separation of concerns between calculation logic and DOM manipulation.

User Interface (UI)
● Navigation via smooth, interactive tabs (SGPA, CGPA, GOAL).
● Dynamic row addition/removal for subjects and semesters.
● High-contrast, glowing typography for results to match the futuristic theme.
● Floating background elements to enhance visual depth.

Implementation:
Development
● Created the application using HTML5, Tailwind CSS, and Vanilla JavaScript.
● Implemented custom CSS animations for the floating background objects.
● Integrated robust validation to prevent errors (e.g., checking that Total Credits > Completed Credits).

Testing:
● Tested logic with various credit/grade combinations to verify mathematical accuracy.
● Verified responsiveness and layout stability on mobile devices.
● Checked the Goal Predictor against "impossible" targets to ensure correct alert messages.

Deployment:
● Hosted as a static web application (ready for GitHub Pages).
● Ensured all assets are correctly linked and the Tailwind CDN is active.

Maintenance:
● Monitored for user feedback regarding grading scale adjustments.

GitHub Link:
[Insert Link Here]
