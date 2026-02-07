
import './pacman.css';

export default function Pacman() {
  const [pacmanPosition, setPacmanPosition] = React.useState({ x: 100, y: 100 });
  const [score, setScore] = React.useState(0);
  const [ghosts, setGhosts] = React.useState([
    { x: 200, y: 200 },
    { x: 300, y: 300 },
    { x: 400, y: 400 }
  ]);

  const handleMouseMove = (e) => {
    setPacmanPosition({ x: e.clientX, y: e.clientY });
  };

  const handleMouseClick = () => {
    setScore(score + 1);
  };

  return (
    <div style={{
      position: 'relative',
      width: 600,
      height: 600,
      border: '1px solid black'
    }}
    onMouseMove={handleMouseMove} onMouseDown={handleMouseClick}
    >
      <div style={{
        position: 'absolute',
        top: pacmanPosition.y,
        left: pacmanPosition.x,
        width: 20,
        height: 20,
        borderRadius: '50%',
        backgroundColor: 'yellow',
        cursor: 'pointer'
      }}
      >
        P
      </div>
      {ghosts.map((ghost, index) => (
        <div key={index} style={{
          position: 'absolute',
          top: ghost.y,
          left: ghost.x,
          width: 20,
          height: 20,
          borderRadius: '50%',
          backgroundColor: 'red'
        }}
        />
      ))}
      <div style={{
        position: 'absolute',
        bottom: 10,
        left: 10,
        fontSize: 24,
        fontWeight: 'bold'
      }}
      >
        Score: {score}
      </div>
    </div>
  );
}
