import React from 'react';
import { Container, Jumbotron, Button } from 'react-bootstrap';

const HomePage = () => {
  return (
    <div className="text-center my-5">
      <Jumbotron>
        <Container>
          <h1 className="display-4">Welcome to Our Hospital Network</h1>
          <p className="lead">Your health is our priority. Explore our network of hospitals and services.</p>
          <hr className="my-4" />
          <p>Find the best care and get instant quotes for your medical needs.</p>
          <p className="lead">
            <Button variant="primary" href="/hospitals">Browse Hospitals</Button>
          </p>
        </Container>
      </Jumbotron>
    </div>
  );
};

export default HomePage;