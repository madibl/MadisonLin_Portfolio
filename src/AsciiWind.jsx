import './AsciiWind.css'

const gusts = [
  [7, 19, 13, -8, 5, '. : +'],
  [22, 23, 16, -15, -6, '+ - .'],
  [38, 18, 14, -4, 7, '· | :'],
  [51, 25, 12, -11, -4, '. + ·'],
  [67, 21, 16, -14, 5, ': - +'],
  [81, 27, 14, -3, -7, '+ · .'],
  [91, 20, 12, -10, -4, '- : ·'],
  [15, 29, 12, -19, 4, ': . |'],
  [59, 30, 15, -17, 6, '+ . :'],
]

export default function AsciiWind() {
  return (
    <div className="ascii-wind" aria-hidden="true">
      {gusts.map(([top, duration, size, delay, sway, characters]) => (
        <span key={top} style={{
          '--wind-top': `${top}%`,
          '--wind-duration': `${duration}s`,
          '--wind-size': `${size}px`,
          '--wind-delay': `${delay}s`,
          '--wind-sway': `${sway}vh`,
        }}>
          {characters}
        </span>
      ))}
    </div>
  )
}
