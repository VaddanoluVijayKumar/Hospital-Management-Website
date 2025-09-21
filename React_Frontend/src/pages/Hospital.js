import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import HospitalCard from '../components/HospitalCard';

const Hospitals = () => {
  const [hospitals, setHospitals] = useState([]);

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/hospitals');
        const data = await response.json();
        setHospitals(data);
      } catch (error) {
        console.error('Error fetching hospitals:', error);
      }
    };
    fetchHospitals();
  }, []);

  return (
    <Container className="my-5">
      <h2 className="text-center mb-4">Our Hospitals</h2>
      <Row xs={1} md={2} lg={3} className="g-4">
        {hospitals.map((hospital) => (
          <Col key={hospital._id}>
            <HospitalCard hospital={hospital} />
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Hospitals;