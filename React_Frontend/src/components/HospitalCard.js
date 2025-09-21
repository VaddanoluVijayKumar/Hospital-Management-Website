import React from 'react';
import { Card, Button } from 'react-bootstrap';

const HospitalCard = ({ hospital }) => {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Img variant="top" src={hospital.imageUrl} />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{hospital.name}</Card.Title>
        <Card.Text>
          Location: {hospital.location}
        </Card.Text>
        <Card.Text className="mb-2 text-muted">
          Services: {hospital.services.join(', ')}
        </Card.Text>
        <Button variant="primary" className="mt-auto">View Details</Button>
      </Card.Body>
    </Card>
  );
};

export default HospitalCard;