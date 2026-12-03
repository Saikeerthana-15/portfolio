import fs from 'node:fs'
import path from 'node:path'
import PDFDocument from 'pdfkit'

const publicDir = path.resolve(process.cwd(), 'public')
fs.mkdirSync(publicDir, { recursive: true })

const outputPath = path.join(publicDir, 'Sai_Keerthana_Vemula_Resume.pdf')
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 36, bottom: 32, left: 42, right: 42 },
  info: {
    Title: 'Sai Keerthana Vemula - Resume',
    Author: 'Sai Keerthana Vemula',
  },
})

const stream = fs.createWriteStream(outputPath)
doc.pipe(stream)

const pageWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right
const left = doc.page.margins.left

function sectionHeader(title) {
  doc.moveDown(0.55)
  doc
    .font('Helvetica-Bold')
    .fontSize(10.5)
    .fillColor('#111111')
    .text(title, left)
  const y = doc.y + 1
  doc
    .moveTo(left, y)
    .lineTo(left + pageWidth, y)
    .lineWidth(0.75)
    .strokeColor('#222222')
    .stroke()
  doc.moveDown(0.35)
}

function twoColRow(leftText, rightText, boldLeft = true, fontSize = 9.5) {
  const y = doc.y
  doc
    .font(boldLeft ? 'Helvetica-Bold' : 'Helvetica')
    .fontSize(fontSize)
    .fillColor('#111111')
    .text(leftText, left, y, { width: pageWidth * 0.72 })
  const leftEndY = doc.y
  doc
    .font('Helvetica-Bold')
    .fontSize(fontSize)
    .fillColor('#111111')
    .text(rightText, left + pageWidth * 0.72, y, {
      width: pageWidth * 0.28,
      align: 'right',
    })
  doc.y = Math.max(leftEndY, doc.y)
}

function bullet(text) {
  const y = doc.y
  doc.font('Helvetica').fontSize(9.1).fillColor('#1A1A1A').text('•', left + 6, y)
  doc.text(text, left + 18, y, { width: pageWidth - 18, lineGap: 1.2 })
  doc.moveDown(0.15)
}

// Header
doc
  .font('Helvetica-Bold')
  .fontSize(17)
  .fillColor('#0B0B0B')
  .text('SAI KEERTHANA VEMULA', left, 34, { width: pageWidth, align: 'center' })

doc.moveDown(0.25)
doc
  .font('Helvetica')
  .fontSize(9)
  .fillColor('#222222')
  .text(
    'Hyderabad, India | +91 9493080708 | email.keerthu@gmail.com | linkedin.com/in/sai-keerthana-vemula-1a82a02b7',
    left,
    doc.y,
    { width: pageWidth, align: 'center' }
  )
doc.text(
  'GitHub: https://github.com/Saikeerthana-15',
  left,
  doc.y + 1,
  { width: pageWidth, align: 'center' }
)
doc.text(
  'Final-year B.E. (graduating Jul 2027) | Open to internships and full-time roles',
  left,
  doc.y + 1,
  { width: pageWidth, align: 'center' }
)

// Summary
sectionHeader('SUMMARY')
doc
  .font('Helvetica')
  .fontSize(9.2)
  .fillColor('#1A1A1A')
  .text(
    'AI/ML-focused Computer Science undergraduate building LLM-agent and machine learning systems with Python, FastAPI and LangGraph. Built AgentShield, a governance layer for autonomous AI agents, and SupplyChainX, a demand-forecasting platform. Seeking AI/ML Engineer, Data Science and GenAI internship or entry-level roles.',
    left,
    doc.y,
    { width: pageWidth, lineGap: 1.5 }
  )

// Education
sectionHeader('EDUCATION')
twoColRow('Vasavi College of Engineering (Autonomous), Hyderabad', 'Sep 2023 – Jul 2027', true, 9.5)
twoColRow('B.E. in Computer Science with AI & ML', 'CGPA: 8.10', false, 9.2)
doc.moveDown(0.25)

twoColRow('Sri Abhida Junior College, Hyderabad', '2021 – 2023', true, 9.5)
twoColRow('Telangana State Board of Intermediate Education', 'Percentage: 89.1%', false, 9.2)
doc.moveDown(0.25)

twoColRow('Sri Chaitanya Techno School, Hyderabad', '2020 – 2021', true, 9.5)
twoColRow('Telangana State Board of Secondary Education', 'CGPA: 10.0', false, 9.2)

// Projects
sectionHeader('PROJECTS')

doc
  .font('Helvetica-Bold')
  .fontSize(9.5)
  .fillColor('#111111')
  .text('AgentShield – Security and Governance Platform for Autonomous AI Agents | GitHub', left)
doc
  .font('Helvetica-Oblique')
  .fontSize(9)
  .fillColor('#333333')
  .text('Tech Stack: Python, FastAPI, React, LangGraph, LLM, PostgreSQL, Redis, Neo4j, Docker', left)
doc.moveDown(0.15)
bullet(
  'Built a LangGraph and FastAPI monitoring layer that tracks autonomous agent tool usage and detects unsafe or unauthorized actions.'
)
bullet(
  'Enforced agent permissions and flagged suspicious behaviour through continuous monitoring, with execution records in PostgreSQL and agent–tool relationships in Neo4j.'
)

doc.moveDown(0.2)
doc
  .font('Helvetica-Bold')
  .fontSize(9.5)
  .fillColor('#111111')
  .text('SupplyChainX – AI-Powered Supply Chain Intelligence and Optimization Platform | GitHub', left)
doc
  .font('Helvetica-Oblique')
  .fontSize(9)
  .fillColor('#333333')
  .text('Tech Stack: Python, FastAPI, React, Scikit-learn, XGBoost, PostgreSQL, Neo4j, Redis, Docker', left)
doc.moveDown(0.15)
bullet(
  'Built demand-forecasting models with XGBoost and Scikit-learn to predict product demand and support inventory optimization.'
)
bullet(
  'Modelled supplier relationships in Neo4j for supplier risk analysis; served predictions via FastAPI with Redis caching.'
)

doc.moveDown(0.2)
doc
  .font('Helvetica-Bold')
  .fontSize(9.5)
  .fillColor('#111111')
  .text('Software Dependency Provenance Tracker (SDPT) | GitHub', left)
doc
  .font('Helvetica-Oblique')
  .fontSize(9)
  .fillColor('#333333')
  .text('Tech Stack: FastAPI, React, Python, PostgreSQL, Neo4j, Redis Cache, Docker', left)
doc.moveDown(0.15)
bullet(
  'Built a supply-chain security platform that maps software dependencies as a Neo4j graph and verifies package provenance to detect supply chain attacks.'
)
bullet(
  'Implemented package authenticity validation and risk identification for third-party components, exposed through FastAPI services and a React interface.'
)

// Technical Skills
sectionHeader('TECHNICAL SKILLS')
const skills = [
  ['AI & Generative AI:', 'Machine Learning, Deep Learning, LLMs, RAG, LangChain, LangGraph, AI Agents'],
  ['AI/ML Libraries & Frameworks:', 'TensorFlow, PyTorch, Scikit-learn, Pandas, NumPy, OpenCV'],
  ['Programming Languages:', 'Python, Java, C, JavaScript, SQL'],
  ['Web Development:', 'FastAPI, React.js, Node.js, Express.js, REST APIs, Microservices'],
  ['Databases & Caching:', 'PostgreSQL, MySQL, MongoDB, Neo4j, Redis'],
  ['Cloud & DevOps:', 'Git, GitHub, Docker, CI/CD'],
  ['Core Computer Science:', 'Data Structures & Algorithms, OOPS, DBMS, Operating Systems, Software Engineering'],
]
for (const [label, items] of skills) {
  doc
    .font('Helvetica-Bold')
    .fontSize(9.1)
    .fillColor('#111111')
    .text(`${label} `, left, doc.y, { continued: true })
  doc.font('Helvetica').fillColor('#1A1A1A').text(items)
  doc.moveDown(0.12)
}

// Achievements & Certifications
sectionHeader('ACHIEVEMENTS & CERTIFICATIONS')
bullet('Selected for Smart India Hackathon (SIH) 2025 (college round).')
bullet('Infosys Springboard – Java, Python, Introduction to AI, Deep Learning, NLP, ML and Angular.')
bullet('Cisco – Python Essentials 1 & 2, Introduction to Data Science, Introduction to Modern AI, Apply AI: Analyze Customer Reviews.')
bullet('NPTEL – Database Management Systems.')

doc.end()
stream.on('finish', () => {
  console.log('Generated resume PDF at', outputPath)
})
