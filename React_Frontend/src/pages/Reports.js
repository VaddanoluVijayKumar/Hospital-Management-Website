import React, { useEffect, useState } from 'react';
import { Container, Table, Alert } from 'react-bootstrap';

const Reports = () => {
    const [reports, setReports] = useState([]);
    const [error, setError] = useState('');
    // This is a static patient ID for demonstration. In a real app, this would be from a user's session.
    const patientId = '60c72b2f9b1d8e001c8a1b2d'; 

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const response = await fetch(`http://localhost:5000/api/patients/${patientId}/reports`);
                if (!response.ok) {
                    throw new Error('Failed to fetch reports');
                }
                const data = await response.json();
                setReports(data);
            } catch (err) {
                setError('Could not fetch reports. Please try again later.');
                console.error(err);
            }
        };
        fetchReports();
    }, [patientId]);

    return (
        <Container className="my-5">
            <h2 className="text-center mb-4">Your Assessment & Reports</h2>
            {error && <Alert variant="danger">{error}</Alert>}
            {reports.length > 0 ? (
                <Table striped bordered hover responsive>
                    <thead>
                        <tr>
                            <th>Test Name</th>
                            <th>Result</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reports.map((report) => (
                            <tr key={report._id}>
                                <td>{report.testName}</td>
                                <td>{report.result}</td>
                                <td>{new Date(report.date).toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            ) : (
                <Alert variant="info" className="text-center">
                    No reports found for this patient.
                </Alert>
            )}
        </Container>
    );
};

export default Reports;