import React, { useState } from 'react';
import { Form, Button, Container } from 'react-bootstrap';

const QuoteForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        service: '',
        details: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Send data to backend API at port 5000
            const response = await fetch('http://localhost:5000/api/quotes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();
            console.log('Quote request submitted:', data);
            alert('Your quote request has been sent!');
        } catch (error) {
            console.error('Error submitting quote:', error);
            alert('There was an error submitting your request.');
        }
    };

    return (
        <Container className="my-5">
            <h2>Get an Instant Quote</h2>
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" name="email" value={formData.email} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Service Required</Form.Label>
                    <Form.Control type="text" name="service" value={formData.service} onChange={handleChange} required />
                </Form.Group>
                <Form.Group className="mb-3">
                    <Form.Label>Additional Details</Form.Label>
                    <Form.Control as="textarea" rows={3} name="details" value={formData.details} onChange={handleChange} />
                </Form.Group>
                <Button variant="primary" type="submit">
                    Submit Request
                </Button>
            </Form>
        </Container>
    );
};

export default QuoteForm;