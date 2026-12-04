import lotus from '../assets/pinkflower/ascii/flower_full.svg'
import resumePdf from '../assets/resume/MadisonLinResume.pdf'
import './Resume.css'

function ResumeEntry({ title, dates, children }) {
  return (
    <div className="resume-entry">
      <h3>{title}</h3>
      <p className="resume-entry-meta">{dates}</p>
      {children}
    </div>
  )
}

export default function Resume({ homeHref }) {
  return (
    <main className="resume-page garden-page">
      <div className="resume-frame">
        <header className="resume-header">
          <a className="garden-home-link" href={homeHref}>← Home</a>
          <p className="resume-file">resume.txt</p>
          <h1 className="garden-title">Résumé</h1>
          <p className="resume-name">Madison Lin</p>
          <a className="resume-download" href={resumePdf} download="MadisonLinResume.pdf">
            <span aria-hidden="true">↓&nbsp;</span> Download PDF
          </a>
          <img className="resume-lotus" src={lotus} alt="" />
        </header>

        <div className="resume-content">
          <section className="resume-section">
            <h2>Education</h2>
            <ResumeEntry title="University of Wisconsin–Madison" dates="May 2027">
              <p>B.S. in Computer Sciences and Data Sciences. Certificate in Game Design.</p>
              <p>GPA: 3.610 · Mercile J. Lee Scholar and Lumen Scholar</p>
              <p><strong>Coursework:</strong> Algorithms, Software Engineering, Database Management Systems (C, SQL), Java Programming, Machine Organization and Programming, Discrete Math, Computer Graphics, UI/UX, Intro to Computer Engineering</p>
            </ResumeEntry>
          </section>

          <section className="resume-section">
            <h2>Technical Skills</h2>
            <p><strong>Languages:</strong> Java, Python, C++, C, SQL, Bash, MATLAB</p>
            <p><strong>Systems:</strong> Multithreading, mutexes and condition variables, real-time pipelines, memory and buffer management, Linux/Unix</p>
            <p><strong>Tools and practices:</strong> Git, GitLab, GitHub, Jenkins, GitLab CI, Docker, CI/CD, Agile/Scrum, AI-assisted development, GDB, SonarQube, unit and integration testing, test automation</p>
          </section>

          <section className="resume-section">
            <h2>Experience</h2>
            <ResumeEntry title="Software Engineer Intern, MR Team | GE Healthcare" dates="May 2025 – Present">
              <h4>Scan Archive to ISMRMRD Converter (May 2026 – Present)</h4>
              <ul>
                <li>Own the design and development of a C++ framework that converts proprietary MRI scan archives to the vendor-neutral ISMRMRD standard while preserving data integrity.</li>
                <li>Design modular interfaces for real-time and offline execution, incorporating engineering team feedback.</li>
              </ul>
              <h4>Orchestra SDK (May 2025 – May 2026)</h4>
              <ul>
                <li>Developed and tested C++-to-MATLAB bindings for a research SDK. Expanded command support 64% (73 to 120) and coordinated with researchers to preserve workflows while retiring legacy code.</li>
                <li>Integrated SonarQube coverage analysis into Jenkins CI/CD and wrote tests to reach over 80% coverage.</li>
                <li>Traced cross-language data loss to type conversions with GDB and fixed the underlying defects.</li>
                <li>Wrote Python scripts to render DICOM slices and identify patient scans among phantom scans in shared test data.</li>
                <li>Open-sourced and released the SDK, announced at ISMRM, with approximately 100 GitHub downloads.</li>
              </ul>
            </ResumeEntry>
            <ResumeEntry title="IT Student Help Desk Technician | UW–Madison" dates="Feb. 2024 – Oct. 2025">
              <ul>
                <li>Handled over 100 support tickets, troubleshooting networks, hardware, and software and explaining fixes to users.</li>
                <li>Automated installations with Bash and Python, performed system updates, and trained a new technician on troubleshooting and ticketing workflows.</li>
              </ul>
            </ResumeEntry>
          </section>

          <section className="resume-section">
            <h2>Technical Projects</h2>
            <ResumeEntry title="ForkLore: Collaborative Branching-Story Platform" dates="Sept. 2026 – Present">
              <p>Java, Spring Boot, JPA/Hibernate, MySQL, React, Docker</p>
              <ul>
                <li>Built 8 REST endpoints that enforce story graph connectivity and wrote 71 automated tests (37 JUnit/MockMvc, 34 Vitest).</li>
                <li>Fixed GitLab CI to run tests automatically and served as product owner for two sprints on a four-person Agile team.</li>
              </ul>
            </ResumeEntry>
            <ResumeEntry title="Multithreaded Real-Time Audio DSP Pipeline | C++" dates="July 2026">
              <ul>
                <li>Built a real-time WAV pipeline with a tuned FIR filter and a thread-safe circular buffer. Used mutexes and condition variables to decouple producer and consumer threads and prevent buffer overflow and underflow.</li>
                <li>Measured 1.5–2.5 ms average end-to-end latency across 239 audio chunks at 44.1 kHz.</li>
              </ul>
            </ResumeEntry>
            <ResumeEntry title="Minirel DBMS Heap File Manager | C" dates="Apr. 2026">
              <ul>
                <li>Implemented page-linked heap storage, buffer pool pinning and unpinning, record I/O, and predicate scans with mark/reset positioning.</li>
              </ul>
            </ResumeEntry>
          </section>

          <section className="resume-section">
            <h2>Research</h2>
            <ResumeEntry title="Undergraduate Research Scholar | UW–Madison" dates="Sept. 2023 – June 2024">
              <ul>
                <li>Wrote 300+ multilingual natural language inference tests to evaluate model bias and built a Python pipeline for preprocessing, model execution, and analysis. Presented findings at the 2024 Undergraduate Research Symposium.</li>
              </ul>
            </ResumeEntry>
          </section>
        </div>
      </div>
    </main>
  )
}
