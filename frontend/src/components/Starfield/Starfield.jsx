import './Starfield.css'

const stars = Array.from({ length: 80 }, (_, index) => ({
  id: index,
  left: `${(index * 37.7) % 100}%`,
  top: `${(index * 61.3) % 100}%`,
  delay: `${(index % 8) * 0.4}s`,
  duration: `${2.5 + (index % 6) * 0.7}s`,
}))

function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  )
}

export default Starfield