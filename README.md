# AERONEX — Drone Club Website

A premium, futuristic single-page site for a college drone club, built as a dark
aerospace/cyberpunk experience around the theme **DRONE → DATA → CLOUD → AI → INTELLIGENCE**.

## Stack
- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion (scroll reveals, transitions, micro-interactions)
- @react-three/fiber + drei (procedural 3D drone model)
- Lucide React (icons)

## Getting started

```bash
npm install
npm run dev
```

Open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    ui/            Reusable primitives (SectionHeading, AnimatedCounter, ParticleField)
    three/          3D drone model (react-three-fiber)
    Hero.jsx        Cinematic hero with 3D drone + live telemetry HUD
    CommandCenter.jsx   Mission Control dashboard
    Pipeline.jsx    Drone → Cloud → AI architecture diagram
    VisionLab.jsx   AI Vision Lab (simulated detections + before/after slider)
    DigitalTwin.jsx Interactive 3D drone component explorer
    CloudPlatform.jsx  Cloud architecture + animated stats
    MissionSimulator.jsx  Step-by-step simulated mission run
    Projects.jsx    Project showcase cards
    Events.jsx      Vertical events timeline
    Achievements.jsx  Stats + achievement cards
    Team.jsx        Mission Crew team grid
    JoinCTA.jsx     Recruitment CTA + registration form
    Footer.jsx
  App.jsx
  index.css         Tailwind + custom glass/glow/grid utilities
  main.jsx
```

## Notes

- All telemetry, AI detections, cloud stats and mission results are **simulated
  demo data** for presentation purposes — clearly labeled in the UI.
- Team members and achievements use **placeholder content**; swap in real names,
  photos and figures before publishing.
- The 3D drone is a procedural low-poly model built from Three.js primitives
  (no external model files needed).
- Colors, type and layout tokens live in `tailwind.config.js` — adjust the
  `cyan` / `violet` palette there to restyle globally.
- Registration form currently just shows a success state client-side; wire the
  `handleSubmit` in `JoinCTA.jsx` to your backend or a form service (e.g.
  Formspree, Google Forms) to actually collect submissions.
"# aeronex-drone-club" 
