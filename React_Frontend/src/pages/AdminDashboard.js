import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const AdminDashboard = () => {
  const [quoteCount, setQuoteCount] = useState(0);

  useEffect(() => {
    const fetchQuoteCount = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/quotes');
        const data = await response.json();
        setQuoteCount(data.length);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchQuoteCount();
  }, []);

  return (
    <Container className="my-5">
      <h2 className="mb-4 text-center">Admin Dashboard</h2>
      <Row>
        <Col md={4}>
          <Card className="text-center p-3 mb-4">
            <h4>Total Quote Inquiries</h4>
            <h3>{quoteCount}</h3>
          </Card>
        </Col>
        <Col md={8}>
          {/* Add more admin panels here, e.g., for managing hospitals, patients, etc. */}
          <h4>Management Panels</h4>
          <ul>
            <li>Manage Hospitals (Add, Edit, Delete)</li>
            <li>Manage Patients (Add, Edit, Delete)</li>
            <li>Manage Tests & Reports</li>
            <li>View Payments</li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;