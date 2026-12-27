
import "./NewYearFireworks.css";

const fireworks = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${8 + ((i * 37) % 84)}%`,
  top: `${5 + ((i * 29) % 85)}%`,
  delay: `${(i * 1.3) % 7}s`,
  size: `${0.65 + (i % 4) * 0.15}`,
}));

const NewYearFireworks = () => {
  return (
    <div className="new-year-fireworks" aria-hidden="true">
      {fireworks.map((item) => (
        <div
          key={item.id}
          className="firework"
          style={{
            left: item.left,
            top: item.top,
            animationDelay: item.delay,
            "--firework-size": item.size,
          }}
        />
      ))}
    </div>
  );
};

export default NewYearFireworks;
