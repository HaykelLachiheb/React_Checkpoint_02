import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function Player({ name, team, nationality, jerseyNumber, age, imageUrl }) {
  const cardStyle = {
    width: '18rem',
    margin: '20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    borderRadius: '10px'
  };

  return (
    <Card style={cardStyle}>
      <Card.Img variant="top" src={imageUrl} alt={name} style={{height:'450px' , backgroundSize:'cover'}} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
        <Button variant="primary">View Profile</Button>
      </Card.Body>
    </Card>
  );
}

// ✅ Default Props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  imageUrl: "https://via.placeholder.com/300x200?text=No+Image"
};

export default Player;
