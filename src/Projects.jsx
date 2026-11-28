import { useRef, useState } from 'react'
import background from '../assets/projects/background.png'
import lotus from '../assets/projects/lotus.png'
import dots from '../assets/projects/lotus-dots.png'
import { projects } from './projects.js'
import './Projects.css'

const waveHeights = [26, 48, 70, 38, 90, 54, 32, 66, 42, 24, 56, 34]
const projectCount = projects.length
const sector = 360 / projectCount

function projectIndex(turn) {
  return ((turn % projectCount) + projectCount) % projectCount
}

function ProjectWheel({ turn, active, onStep }) {
  const gesture = useRef(null)
  const [dragAngle, setDragAngle] = useState(null)

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return
    const vertical = event.pointerType !== 'mouse' &&
      getComputedStyle(event.currentTarget).getPropertyValue('--project-swipe-axis').trim() === 'vertical'
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, vertical }
    event.currentTarget.setPointerCapture(event.pointerId)
    setDragAngle(0)
  }

  function moveDrag(event) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return
    const distance = start.vertical ? start.y - event.clientY : event.clientX - start.x
    const size = start.vertical ? event.currentTarget.clientHeight : event.currentTarget.clientWidth
    const angle = distance / size * sector * 1.6
    setDragAngle(Math.max(-sector, Math.min(sector, angle)))
  }

  function endDrag(event) {
    const start = gesture.current
    if (start?.id !== event.pointerId) return
    gesture.current = null
    setDragAngle(null)

    const horizontal = event.clientX - start.x
    const vertical = event.clientY - start.y
    const distance = start.vertical ? -vertical : horizontal
    const crossDistance = start.vertical ? horizontal : vertical
    if (event.type === 'pointerup' && Math.abs(distance) > Math.max(36, Math.abs(crossDistance))) {
      onStep(distance < 0 ? 1 : -1)
    }
  }

  return (
    <div
      className="project-wheel"
      data-dragging={dragAngle !== null}
      style={{ '--wheel-angle': `${-turn * sector + (dragAngle ?? 0)}deg` }}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onLostPointerCapture={endDrag}
    >
      <div className="project-wheel-track">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className="project-wheel-face"
            style={{ '--face-angle': `${index * sector}deg` }}
            inert={index !== active}
          >
            <Pipeline project={project} />
          </div>
        ))}
      </div>
    </div>
  )
}

function StageVisual({ visual, stage }) {
  if (visual === 'audio') {
    if (stage === 0) {
      return <div className="project-wave" aria-hidden="true">
        {waveHeights.map((height, index) => <span key={index} style={{ '--height': height }} />)}
      </div>
    }
    if (stage === 1) {
      return <div className="project-buffer" aria-hidden="true">
        {Array.from({ length: 8 }, (_, index) => (
          <span key={index} data-slot={index + 1} />
        ))}
      </div>
    }
  }

  if (stage === 1 && visual === 'heap') {
    return <div className="project-sketch project-page-chain" aria-hidden="true">
      <span>p01</span><b>→</b><span>p02</span><b>→</b><span>p03</span>
    </div>
  }

  if (stage === 1 && visual === 'story') {
    return <div className="project-sketch project-story-tree" aria-hidden="true">
      <span>Opening</span>
      <div><span>Choice A</span><span>Choice B</span></div>
    </div>
  }
}

function Pipeline({ project }) {
  return (
    <div className="project-diagram" role="group" aria-label="Project diagram">
      <ol className="project-stages">
        {project.stages.map(([label, lines, note, metric], index) => (
          <li className={index === 1 ? 'project-stage project-stage-featured' : 'project-stage'} key={label}>
            <p className="project-stage-label">{'0' + (index + 1)} / {label}</p>
            <h3>{lines.map((line) => <span key={line}>{line}</span>)}</h3>
            <StageVisual visual={project.visual} stage={index} />
            {metric && index !== 1 && <p className="project-stage-metric">{metric}</p>}
            <p className="project-stage-note">{note}</p>
            {metric && index === 1 && <p className="project-stage-metric">{metric}</p>}
            {index < project.stages.length - 1 && <span className="project-stage-arrow" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
      {project.caption && <p className="project-diagram-caption">{project.caption}</p>}
    </div>
  )
}

export default function Projects({ homeHref }) {
  const scroller = useRef(null)
  const scrollTrack = useRef(null)
  const [turn, setTurn] = useState(0)
  const active = projectIndex(turn)
  const project = projects[active]

  function step(offset) {
    const viewport = scroller.current
    if (scrollTrack.current.offsetHeight) {
      const current = Math.round(viewport.scrollTop / viewport.clientHeight)
      viewport.scrollTo({ top: projectIndex(current + offset) * viewport.clientHeight, behavior: 'instant' })
    } else {
      setTurn((current) => current + offset)
    }
  }

  function selectProject(index) {
    if (scrollTrack.current.offsetHeight) {
      scroller.current.scrollTo({ top: index * scroller.current.clientHeight, behavior: 'instant' })
      return
    }
    showProject(index)
  }

  function showProject(index) {
    setTurn((current) => {
      const forward = projectIndex(index - current)
      return current + (forward <= projectCount / 2 ? forward : forward - projectCount)
    })
  }

  function handleScroll({ currentTarget }) {
    if (!scrollTrack.current.offsetHeight) return
    const index = Math.round(currentTarget.scrollTop / currentTarget.clientHeight)
    showProject(Math.max(0, Math.min(projectCount - 1, index)))
  }

  function handleKeys(event) {
    if (event.target.tagName === 'SELECT' || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' ||
        (scrollTrack.current.offsetHeight && ['ArrowUp', 'ArrowDown'].includes(event.key))) {
      event.preventDefault()
      step(['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1)
    }
  }

  return (
    <main className="projects-page" style={{ '--project-background': `url(${background})` }}>
      <div className="projects-scroll" ref={scroller} onScroll={handleScroll} onKeyDown={handleKeys} tabIndex={0} aria-label="Scroll through projects">
        <section className="projects-frame" aria-roledescription="carousel" aria-labelledby="projects-heading">
          <div className="projects-lotus" aria-hidden="true"><img src={lotus} alt="" /></div>
          <header className="projects-header">
            <p className="projects-file">03 / PROJECTS.EXE</p>
            <h1 id="projects-heading">Projects</h1>
            <div className="project-heading" aria-live="polite" aria-atomic="true">
              <div className="project-heading-copy" key={project.title}>
                <h2>{project.title}</h2>
                <p>{project.category} / {project.stack}</p>
              </div>
            </div>
          </header>
          <article className="project-slide" aria-label={project.title}>
            <ProjectWheel turn={turn} active={active} onStep={step} />
            <footer className="project-summary">
              <div className="projects-dots" aria-hidden="true"><img src={dots} alt="" /></div>
              <div className="project-summary-copy" key={project.title}>
                <p>{project.overview}</p>
                {project.detail && <p>{project.detail}</p>}
              </div>
              <a className="projects-back" href={homeHref} aria-label="Back to home">←</a>
              <div className="project-controls" role="group" aria-label="Browse projects">
                <button type="button" onClick={() => step(-1)} aria-label="Previous project">←</button>
                <span className="project-count" aria-label={`Project ${active + 1} of ${projectCount}`}>{active + 1} / {projectCount}</span>
                <button type="button" onClick={() => step(1)} aria-label="Next project">→</button>
                <select aria-label="Choose a project" value="" onChange={(event) => selectProject(Number(event.target.value))}>
                  <option value="" disabled>Choose a project</option>
                  {projects.map(({ title }, index) => <option key={title} value={index}>{title}</option>)}
                </select>
              </div>
            </footer>
          </article>
        </section>
        <div className="projects-scroll-track" ref={scrollTrack} aria-hidden="true">
          {projects.map(({ title }) => <div className="projects-scroll-stop" key={title} />)}
        </div>
      </div>
    </main>
  )
}
