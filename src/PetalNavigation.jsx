import { useEffect, useRef } from 'react'
import full from '../assets/pinkflower/ascii/flower_full.svg'
import petalOne from '../assets/pinkflower/ascii/flower_petal1.svg'
import petalTwo from '../assets/pinkflower/ascii/flower_petal2.svg'
import petalThree from '../assets/pinkflower/ascii/flower_petal3.svg'
import occlusion from '../assets/pinkflower/ascii/flower-occlusion.png'
import aboutLine from '../assets/home/about-line.svg'
import projectsLine from '../assets/home/projects-line.svg'
import projectsDrop from '../assets/home/projects-drop.svg'
import resumeLine from '../assets/home/resume-line.svg'
import petalDot from '../assets/home/petal-dot.svg'

const base = import.meta.env.BASE_URL

const petals = [
  {
    id: 'about',
    label: 'about_me.md',
    destination: 'About me',
    href: `${base}about/`,
    art: [petalOne, 840, 280, 182, 161],
    title: [1056, 296],
    dot: [992, 330],
    lines: [[aboutLine, 1012, 305, 102.5, 35]],
    hit: 'M915 311 Q918 294 925 282 Q950 282 968 295 Q978 303 982 318 Q1005 334 1006 352 L1003 366 Q1010 383 998 399 L987 424 L951 425 L978 397 L990 365 L988 348 L970 341 L952 325 Z',
    flight: [.9, -.68, 28],
  },
  {
    id: 'resume',
    label: 'resume.txt',
    destination: 'Résumé and experience',
    href: `${base}about/#experience-card`,
    art: [petalTwo, 720, 526, 239, 135],
    title: [1050, 626],
    dot: [939, 609],
    lines: [[resumeLine, 959, 619, 72.5, 2]],
    hit: 'M728 555 Q738 543 749 551 L774 563 L804 567 L847 569 L887 563 L926 552 L951 562 L957 584 L952 596 L959 609 L955 620 L944 630 L934 646 L917 656 L899 655 L884 653 L868 660 L851 657 L830 645 L809 638 L785 618 L764 596 L747 578 Z',
    flight: [.38, 1.14, 30],
  },
  {
    id: 'projects',
    label: 'projects.exe',
    destination: 'Projects',
    href: `${base}projects/`,
    art: [petalThree, 806, 412, 217, 154],
    title: [350, 409],
    dot: [1012, 495],
    lines: [[projectsLine, 403, 425, 619.5, 32], [projectsDrop, 1021.5, 455.5, 2, 40.5]],
    hit: 'M935 454 L953 424 Q976 423 997 423 L998 439 L1008 455 L1017 465 L1022 487 L1019 506 L1009 526 L995 545 L984 557 L970 562 L950 565 L927 529 L944 519 L961 503 L979 489 L987 471 L978 453 L964 455 Z',
    flight: [1.08, .28, -22],
  },
]

function Artwork({ asset, imageRef, petalId }) {
  const [href, x, y, width, height] = asset

  return <image ref={imageRef} data-petal={petalId} href={href} x={x} y={y} width={width} height={height} preserveAspectRatio="xMidYMid slice" />
}

export default function PetalNavigation() {
  const images = useRef(new Map())
  const pluck = useRef(null)

  useEffect(() => {
    function resetFlower() {
      pluck.current?.cancel()
      pluck.current = null
    }

    window.addEventListener('pageshow', resetFlower)
    return () => {
      window.removeEventListener('pageshow', resetFlower)
      resetFlower()
    }
  }, [])

  function navigate(event, petal) {
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const image = images.current.get(petal.id)
    if (!image?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    event.preventDefault()
    if (pluck.current) return

    const [, , , width, height] = petal.art
    const [x, y, tilt] = petal.flight
    const move = (fraction) => `translate(${width * x * fraction}px, ${height * y * fraction}px) rotate(${tilt * fraction}deg)`
    const animation = image.animate([
      { transform: move(0), opacity: 1, offset: 0 },
      { transform: move(-.07), opacity: 1, offset: .19 },
      { transform: move(.48), opacity: .96, offset: .59 },
      { transform: move(1), opacity: 0, offset: 1 },
    ], { duration: 620, easing: 'cubic-bezier(.35, .12, .27, 1)', fill: 'forwards' })

    pluck.current = animation
    animation.finished.then(
      () => window.location.assign(petal.href),
      () => { if (pluck.current === animation) pluck.current = null },
    )
  }

  return (
    <nav className="flower-stage" aria-label="Portfolio pages">
      <svg className="petal-map" viewBox="324 236 814 672">
        <defs>
          <filter id="flower-bloom-glow" x="-45%" y="-45%" width="190%" height="190%" colorInterpolationFilters="sRGB">
            {/* Lift the source tones into rose shadows and warm ivory highlights. */}
            <feColorMatrix in="SourceGraphic" result="night-ink" values="
              .40 .10 .04 0 .49
              .12 .46 .08 0 .30
              .08 .22 .23 0 .30
              0 0 0 1 0
            " />
            <feGaussianBlur in="night-ink" stdDeviation="16" result="ambient" />
            <feGaussianBlur in="night-ink" stdDeviation="2" result="near" />
            <feMerge>
              <feMergeNode in="ambient" />
              <feMergeNode in="near" />
              <feMergeNode in="night-ink" />
            </feMerge>
          </filter>
          <filter id="flower-petal-glow" x="-40%" y="-40%" width="180%" height="180%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="halo" />
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="near" />
            <feMerge>
              <feMergeNode in="halo" />
              <feMergeNode in="near" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <mask id="flower-occlusion" maskUnits="userSpaceOnUse" x="324" y="236" width="814" height="672">
            <rect x="324" y="236" width="814" height="672" fill="white" />
            <Artwork asset={[occlusion, 474, 236, 515, 672]} />
          </mask>
        </defs>
        <g className="petal-art" aria-hidden="true" filter="url(#flower-bloom-glow)">
          <g mask="url(#flower-occlusion)">
            {petals.map((petal) => (
              <Artwork key={petal.id} petalId={petal.id} asset={petal.art} imageRef={(element) => {
                if (element) images.current.set(petal.id, element)
                else images.current.delete(petal.id)
              }} />
            ))}
          </g>
          <Artwork asset={[full, 474, 236, 515, 672]} />
        </g>
        {petals.map((petal) => {
          const [x, y] = petal.title
          const [dotX, dotY] = petal.dot

          return (
            <a key={petal.id} className={`petal-link petal-link-${petal.id}`} href={petal.href}
              aria-label={petal.destination} onClick={(event) => navigate(event, petal)}>
              {petal.lines.map((line) => <Artwork key={line[0]} asset={line} />)}
              <Artwork asset={[petalDot, dotX, dotY, 20, 20]} />
              <path className="petal-hit" d={petal.hit} />
              <circle className="petal-dot-hit" cx={dotX + 10} cy={dotY + 10} r="25" />
              <rect className="petal-label-hit" x={x - 8} y={y - 26} width="128" height="40" />
              <text className="petal-label" x={x} y={y}>{petal.label}</text>
            </a>
          )
        })}
      </svg>
    </nav>
  )
}
