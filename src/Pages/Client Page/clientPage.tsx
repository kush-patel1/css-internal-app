import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button, Spinner } from "react-bootstrap";
// import { uploadDocuments } from "../../Services/uploadService"; // Ensure this service is updated for API calls
import { Props } from "../../Interfaces";

function ClientPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [client, setClient] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await fetch(`http://localhost:3001/cases/${id}`);
        if (!response.ok) throw new Error("Client not found");
        const data = await response.json();
        setClient(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchClient();
  }, [id]);

  if (loading) {
    return (
      <div className="ccs-root d-flex justify-content-center align-items-center">
        <Spinner animation="border" variant="light" />
      </div>
    );
  }

  if (!client) {
    return (
      <div className="ccs-root text-center py-5">
        <h3 className="text-light">Client not found</h3>
        <Button variant="link" className="text-light" onClick={() => navigate("/")}>
          Return Home
        </Button>
      </div>
    );
  }

  return (
    <div className="ccs-root">
      {/* Background elements to match your CSS */}
      <div className="ccs-bg" />
      <div className="ccs-bg-grid" />
      
      <Container className="py-5" style={{ position: "relative", zIndex: 1 }}>
        <Row className="mb-4">
          <Col>
            <Button 
              variant="outline-light" 
              size="sm" 
              className="mb-3" 
              onClick={() => navigate("/HomePage")}
            >
              ← Back
            </Button>
            <h2 className="text-light fw-bold">{client.name}</h2>
          </Col>
        </Row>

        <Row>
          <Col lg={8}>
            <Card className="ccs-card">
              <Card.Body className="p-4">
                <Card.Title className="mb-4 fw-bold">Client Overview</Card.Title>

                <p><strong>Description:</strong> {client.description || "No description provided."}</p>
                <p><strong>Loan Amount:</strong> ${client.loanAmount || "0"}</p>
                <p><strong>Credit Score:</strong> {client.creditScore || "N/A"}</p>

                <hr className="my-4 border-light opacity-25" />

                {/* DOCUMENT LIST */}
                <h6 className="fw-bold mb-3">Documents</h6>
                {client.documents && client.documents.length > 0 ? (
                  <ul className="list-unstyled">
                    {client.documents.map((doc: any, index: number) => (
                      <li key={index} className="mb-2 p-2 bg-white bg-opacity-10 rounded">
                        📄 {doc.filename || doc.name}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="opacity-50">No documents uploaded.</p>
                )}

                {/* ACTIONS */}
                <div className="d-grid gap-2 mt-4">
                  <label className="ccs-primary text-center py-2" style={{ cursor: 'pointer' }}>
                    Upload Docs
                    <input
                      type="file"
                      multiple
                      hidden
                      onChange={(e) => {
                        // Handle upload logic here
                        console.log("Uploading to case:", client.id, e.target.files);
                      }}
                    />
                  </label>

                  <Button className="ccs-secondary">Auto-Fill Application</Button>
                  <Button className="ccs-secondary">Chat with AI</Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default ClientPage;