
import './Snowfall.css'

const snowflakes = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  left: `${(i * 37 + 13) % 100}%`,
  delay: `${(i * 0.7) % 12}s`,
  duration: `${8 + (i % 7)}s`,
  size: `${10 + (i % 12)}px`,
  opacity: 0.35 + (i % 5) * 0.12
}))

function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          className="snowflake"
          style={{
            left: flake.left,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
            fontSize: flake.size,
            opacity: flake.opacity
          }}
        >
          ❄
        </span>
      ))}
    </div>
  )
}

export default Snowfall
