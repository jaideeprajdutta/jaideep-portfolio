import React, { useState } from 'react'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const App = () => {
  const [showStory, setShowStory] = useState(false)
  const [showExperience, setShowExperience] = useState(false)
  const [showProjects, setShowProjects] = useState(false)
  const [showGrowth, setShowGrowth] = useState(false)
  const [showEducation, setShowEducation] = useState(false)
  const [showResume, setShowResume] = useState(false)
  const [showContact, setShowContact] = useState(false)

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto', fontFamily: 'system-ui, sans-serif' }}>
      <h1 style={{ fontSize: '24px', color: '#333', marginBottom: '30px', textDecoration: 'underline yellow' }}>building things</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '15px', marginBottom: '40px' }}>
        <button onClick={() => setShowStory(true)} style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', cursor: 'pointer' }}>My Story</button>
        <button onClick={() => setShowExperience(true)} style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', cursor: 'pointer' }}>Experience</button>
        <button onClick={() => setShowProjects(true)} style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', cursor: 'pointer' }}>Projects</button>
        <button onClick={() => setShowGrowth(true)} style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', cursor: 'pointer' }}>Growth & GTM</button>
        <button onClick={() => setShowEducation(true)} style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', cursor: 'pointer' }}>Education</button>
        <button onClick={() => setShowResume(true)} style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', cursor: 'pointer' }}>Resume</button>
        <button onClick={() => setShowContact(true)} style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', cursor: 'pointer' }}>Contact</button>
      </div>

      {showStory && (
        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '20px', color: '#555', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Where It Started</h2>
          <p style={{ lineHeight: '1.8', color: '#666', fontSize: '15px' }}>
            I first messed around with websites around age 15. Started with Wix and Webflow,
            built some Amazon affiliate sites, experimented with high-ticket sales, even made
            about $200 from ClickBank affiliate commissions. Those early days were fun —
            figuring out how the web actually works, one broken site at a time.
          </p>
          <p style={{ lineHeight: '1.8', color: '#666', fontSize: '15px' }}>
            Tech became more than just tinkering. Went all in on Computer Science at Chaitanya
            Bharathi Institute of Technology in Hyderabad. Expected graduation 2027. The
            curriculum, the projects, the late nights — it all solidified what I wanted to
            build and who I wanted to become as a developer.
          </p>
        </div>
      )}

      {showExperience && (
        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '20px', color: '#555', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Experience</h2>
          <p style={{ lineHeight: '1.8', color: '#666', fontSize: '15px' }}>
            Celume Studios — AR/VR and immersive experience startup. I worked on the product,
            contributing to CallNova, its AI voice assistant. Helped bring in an early client
            and worked across business activities.
          </p>
          <p style={{ lineHeight: '1.8', color: '#666', fontSize: '15px' }}>
            Oasis Infobyte — Cybersecurity and technical experience. Solid foundation in
            security thinking, technical execution, and the discipline that comes with working
            in a structured environment. Learned a lot about the fundamentals that still apply
            today.
          </p>
        </div>
      )}

      {showProjects && (
        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '20px', color: '#555', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Projects</h2>
          <div style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #eee' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#555' }}>SCOUT: Automated Reconnaissance CLI Tool</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Built as a CLI tool for automated reconnaissance. Written in Python, handles subdomain enumeration, port scanning, and basic vulnerability mapping. Open source on GitHub.</p>
            <a href="https://github.com/jaideeprajdutta/Scout-Tool" style={{ color: '#0066cc', textDecoration: 'none' }}>GitHub</a>
          </div>
          <div style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #eee' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#555' }}>Oasis Infobyte Security Analyst Intern Tasks</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Security analyst intern tasks — security audits, lab work, real-world security assessment experience.</p>
            <a href="https://github.com/jaideeprajdutta/Oasis-Infobyte-Security-Analyst-Intern-Tasks" style={{ color: '#0066cc', textDecoration: 'none' }}>GitHub</a>
          </div>
          <div style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #eee' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#555' }}>PeerMart: User-to-User Exchange</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Peer-to-peer exchange platform. Built a full-stack web app with React + Node + Express + MongoDB.</p>
            <a href="https://github.com/jaideeprajdutta/Peer-Mart" style={{ color: '#0066cc', textDecoration: 'none' }}>GitHub</a>
          </div>
          <div style={{ marginBottom: '20px', paddingBottom: '10px', borderBottom: '1px solid #eee' }}>
            <h3 style={{ margin: '0 0 8px 0', color: '#555' }}>HomeWorth AI: Property Price Prediction</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>Machine learning project — property price prediction model. Trained on historical data, experimented with different features.</p>
            <a href="https://github.com/jaideeprajdutta/HomeWorth-AI" style={{ color: '#0066cc', textDecoration: 'none' }}>GitHub</a>
          </div>
        </div>
      )}

      {showGrowth && (
        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '20px', color: '#555', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Growth & GTM</h2>
          <p style={{ lineHeight: '1.8', color: '#666', fontSize: '15px' }}>
            Marketing was never just about posting and hoping. The GTM Operations Lab phase
            taught me how to think systematically about customer acquisition. Signalbase,
            Agentcard growth campaign — each gave a different perspective on what works and
            what's noise. My AI-powered Growth Operating System — GrowthOS — is the framework
            I've built to structure growth operations, customer acquisition channels, and
            distribution metrics.
          </p>
        </div>
      )}

      {showEducation && (
        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '20px', color: '#555', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Education</h2>
          <p style={{ lineHeight: '1.8', color: '#666', fontSize: '15px' }}>
            B.E. Computer Science at Chaitanya Bharathi Institute of Technology, Hyderabad.
            Expected graduation 2027. The four years were a mix of concrete fundamentals,
            experimental projects, and figuring out what I actually enjoyed building.
          </p>
        </div>
      )}

      {showResume && (
        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '20px', color: '#555', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Resume</h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
            <div><a href="Jaideep_Raj_Dutta_Resume_Full_Stack.pdf" style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', display: 'block', textAlign: 'center' }}>Full Stack Resume (PDF)</a></div>
            <div><a href="Jaideep_Raj_Dutta_Resume.pdf" style={{ background: '#fff', border: '1px solid #ccc', padding: '10px', borderRadius: '6px', display: 'block', textAlign: 'center' }}>Resume PDF</a></div>
          </div>
          <p style={{ lineHeight: '1.6', color: '#666', fontSize: '14px', marginTop: '20px' }}>
            Both resumes available for download above. Contains education, projects, experience,
            and the things I've built over the years.
          </p>
        </div>
      )}

      {showContact && (
        <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)', maxWidth: '500px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '20px', color: '#555', marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '8px' }}>Contact</h2>
          <p style={{ lineHeight: '1.8', color: '#666', fontSize: '15px' }}>
            jaideeprajdutta@gmail.com is the best way to reach me. Always up for conversation —
            whether it's about projects, opportunities, or just geeking out over something you're
            building. Also on GitHub and LinkedIn.
          </p>
          <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #eee' }}>
            <a href="https://github.com/jaideeprajdutta" style={{ color: '#0066cc', textDecoration: 'none', marginRight: '20px' }}>GitHub</a>
            <a href="https://www.linkedin.com/in/jaideep-raj-dutta-s-2907a7289/" style={{ color: '#0066cc', textDecoration: 'none', marginRight: '20px' }}>LinkedIn</a>
            <a href="https://x.com/jaideeprajdutta" style={{ color: '#0066cc', textDecoration: 'none' }}>X</a>
          </div>
        </div>
      )}
    </div>
  )
}
export default App