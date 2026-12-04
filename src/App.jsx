import lettering from '../assets/lettering/portfolio.png'
import background from '../assets/background/background4.jpg'
import cat from '../assets/home/cat.png'
import flower from '../assets/home/flower.png'
import PetalNavigation from './PetalNavigation.jsx'
import './App.css'

const email = 'madisonblin05@gmail.com'

const heatmapColumns = [
  [0, '...0000'], [14.93, '0000000'], [29.85, '0000000'],
  [44.78, '0000000'], [59.7, '000000.'], [80.43, '......0'],
  [95.36, '0000000'], [110.28, '0000000'], [125.21, '0000000'],
  [140.14, '1134000'], [155.06, '11.....'], [179.11, '..22000'],
  [194.03, '0000000'], [208.96, '0000022'], [223.89, '0000000'],
  [238.81, '0000...'], [262.86, '....110'], [277.78, '0004000'],
  [292.71, '0000000'], [307.64, '0400400'], [322.56, '0440111'],
]

function LeetCode() {
  return (
    <aside className="leetcode" aria-label="LeetCode">
      <p>leetcode</p>
      <div className="heatmap" role="img" aria-label="LeetCode heatmap illustration">
        {heatmapColumns.map(([x, cells]) => (
          <div className="heatmap-column" key={x} style={{ '--column': x }}>
            {Array.from(cells, (level, row) => <span key={row} data-level={level} />)}
          </div>
        ))}
      </div>
      <p className="leetcode-caption">keeping skills sharp!</p>
      <p className="garden-note">[ grow a little, every day ]</p>
    </aside>
  )
}

function App() {
  return (
    <div className="site" style={{ '--background-art': `url(${background})` }}>
      <main className="home">
        <h1 className="site-title">
          <span className="visually-hidden">Madison Lin Portfolio</span>
          <span className="lettering lettering-name" aria-hidden="true"><img src={lettering} alt="" /></span>
          <span className="lettering lettering-portfolio" aria-hidden="true"><img src={lettering} alt="" /></span>
        </h1>

        <p className="garden-kicker">01 / DIGITAL GARDEN</p>
        <section className="about" id="about" aria-label="About me">
          <p>aspiring software engineer</p>
          <p>creative technologist</p>
          <p>cat owner</p>
        </section>

        <PetalNavigation />
        <LeetCode />

        <footer className="contact" id="connect">
          <p>Connect with me:</p>
          <ul>
            <li><a href="https://github.com/madibl">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/madison-lin-51a947269/">LinkedIn</a></li>
            <li><a href={`mailto:${email}`}>{email}</a></li>
          </ul>
        </footer>

        <p className="garden-credit">MADISON LIN&nbsp; / &nbsp;PORTFOLIO</p>

        <div className="doodle cat" aria-hidden="true"><span><img src={cat} alt="" /></span></div>
        <div className="doodle doodle-flower doodle-flower-upper" aria-hidden="true"><span><img src={flower} alt="" /></span></div>
        <div className="doodle doodle-flower doodle-flower-lower" aria-hidden="true"><span><img src={flower} alt="" /></span></div>
      </main>
    </div>
  )
}

export default App
