import Player from './Player';
import players from './players';

function PlayersList() {
  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px', // adds spacing between player cards
    marginTop: '50px',
    padding: '20px',
    backgroundColor: '#f0f2f5', // subtle background
    borderRadius: '10px',
  };

  const playerCardStyle = {
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'pointer',
  };

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'scale(1.05)';
    e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.2)';
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'scale(1)';
    e.currentTarget.style.boxShadow = 'none';
  };

  return (
    <div style={containerStyle}>
      {players.map((player, index) => (
        <div
          key={index}
          style={playerCardStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <Player {...player} />
        </div>
      ))}
    </div>
  );
}

export default PlayersList;
