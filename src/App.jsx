import Nav from './components/Nav'
import Hero from './components/Hero'
import WhatWeBuild from './components/WhatWeBuild'
import CommandCenter from './components/CommandCenter'
import Pipeline from './components/Pipeline'
import IdeaToFlight from './components/IdeaToFlight'
import VisionLab from './components/VisionLab'
import DigitalTwin from './components/DigitalTwin'
import CloudPlatform from './components/CloudPlatform'
import MissionSimulator from './components/MissionSimulator'
import Projects from './components/Projects'
import Events from './components/Events'
import Achievements from './components/Achievements'
import Team from './components/Team'
import JoinCTA from './components/JoinCTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-void min-h-screen">
      <Nav />
      <Hero />
      <WhatWeBuild />
      <CommandCenter />
      <Pipeline />
      <IdeaToFlight />
      <VisionLab />
      <DigitalTwin />
      <CloudPlatform />
      <MissionSimulator />
      <Projects />
      <Events />
      <Achievements />
      <Team />
      <JoinCTA />
      <Footer />
    </div>
  )
}
