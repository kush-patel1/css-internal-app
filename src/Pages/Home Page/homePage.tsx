import { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Form,
  Tabs,
  Tab,
} from "react-bootstrap";
import "./homePage.css";
import { useNavigate } from "react-router-dom";
import { Client, Props } from "../../Interfaces";

function HomePage({ clients, setClients }: Props) {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [validated, setValidated] = useState(false);
  const [activeTab, setActiveTab] = useState("client");
  const [uploadedDocs, setUploadedDocs] = useState<File[]>([]);
  const [formData, setFormData] = useState({
    clientName: "",
    creditScore: "",
    contact: "",
    businessName: "",
    loanAmount: "",
    businessType: "",
    description: "",
    reason: "",
    website: "",
    additional: "",
  });

  // Fetch cases from backend on mount
  useEffect(() => {
    fetch("http://localhost:3001/cases")
      .then((res) => res.json())
      .then((data) => {
        // Ensure data is an array before setting
        if (Array.isArray(data)) {
          setClients(data);
        }
      })
      .catch((err) => console.error("Error fetching cases:", err));
  }, [setClients]);

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    const form = event.currentTarget;

    if (form.checkValidity() === false) {
      event.stopPropagation();
      setValidated(true);
      return;
    }

    try {
      // STEP 1: Create the Case
      const caseResponse = await fetch("http://localhost:3001/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.businessName,
          description: formData.description,
          loanAmount: formData.loanAmount,
          creditScore: formData.creditScore,
        }),
      });

      if (!caseResponse.ok) throw new Error("Failed to create case");
      const createdCase = await caseResponse.json();

      // STEP 2: Upload Documents (if any)
      if (uploadedDocs.length > 0) {
        for (const file of uploadedDocs) {
          const docFormData = new FormData();
          docFormData.append("file", file);

          await fetch(`http://localhost:3001/cases/${createdCase.id}/documents`, {
            method: "POST",
            body: docFormData,
          });
        }
      }

      // STEP 3: Refresh local state with new data
      // We add an empty array for documents if none were uploaded to prevent crashes
      const newClientEntry = { 
        ...createdCase, 
        documents: uploadedDocs.length > 0 ? uploadedDocs : [] 
      };
      setClients([newClientEntry, ...clients]);

      // Reset UI
      setShowModal(false);
      setValidated(false);
      setUploadedDocs([]);
      setFormData({
        clientName: "",
        creditScore: "",
        contact: "",
        businessName: "",
        loanAmount: "",
        businessType: "",
        description: "",
        reason: "",
        website: "",
        additional: "",
      });
    } catch (error) {
      console.error("Error creating case:", error);
      alert("Failed to save client profile.");
    }
  };

  return (
    <div className="ccs-bg">
      <Container className="py-5">
        {/* Header */}
        <Row className="mb-4 align-items-center">
          <Col>
            <h2 className="fw-bold text-light">Home Page</h2>
          </Col>
          <Col className="text-end">
            <Button className="ccs-primary" onClick={() => setShowModal(true)}>
              + Create Client Profile
            </Button>
          </Col>
        </Row>

        {/* Client Cards */}
        <Row>
          {clients.map((client) => (
            <Col key={client.id} lg={4} md={6} sm={12} className="mb-4">
              <Card
                className="ccs-card h-100 clickable-card"
                onClick={() => navigate(`/client/${client.id}`)}
              >
                <Card.Body>
                  <Card.Title className="fw-bold">{client.name}</Card.Title>

                  <Card.Text>
                    <strong>Description:</strong> {client.description}
                  </Card.Text>

                  <Card.Text>
                    <strong>Loan Amount:</strong> {client.loanAmount}
                  </Card.Text>
                  <Card.Text>
                    <strong>Credit Score:</strong> {client.creditScore}
                  </Card.Text>
                  
                  {/* FIXED: Using optional chaining ?. and nullish coalescing ?? 0 */}
                  {(client.documents?.length ?? 0) > 0 && (
                    <div className="mt-3">
                      <strong>Documents:</strong>
                      <ul className="small">
                        {client.documents?.map((doc: any, index: number) => (
                          <li key={index}>
                            {/* DB uses 'filename', local state uses 'name' */}
                            {doc.filename || doc.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          size="lg"
          centered
          scrollable
        >
          <Form noValidate validated={validated} onSubmit={handleSubmit}>
            <Modal.Header closeButton>
              <Modal.Title>Create Client Profile</Modal.Title>
            </Modal.Header>

            <Modal.Body>
              <Tabs
                activeKey={activeTab}
                onSelect={(k) => setActiveTab(k || "client")}
                className="mb-3"
              >
                {/* CLIENT INFO TAB */}
                <Tab eventKey="client" title="Client Info">
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Name *</Form.Label>
                        <Form.Control
                          required
                          name="clientName"
                          value={formData.clientName}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Credit Score *</Form.Label>
                        <Form.Control
                          required
                          type="number"
                          name="creditScore"
                          value={formData.creditScore}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Contact / Address *</Form.Label>
                    <Form.Control
                      required
                      name="contact"
                      value={formData.contact}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Tab>

                {/* BUSINESS TAB */}
                <Tab eventKey="business" title="Business">
                  <Form.Group className="mb-3">
                    <Form.Label>Business Name *</Form.Label>
                    <Form.Control
                      required
                      name="businessName"
                      value={formData.businessName}
                      onChange={handleChange}
                    />
                  </Form.Group>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Loan Amount *</Form.Label>
                        <Form.Control
                          required
                          name="loanAmount"
                          value={formData.loanAmount}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Business Type</Form.Label>
                        <Form.Control
                          name="businessType"
                          value={formData.businessType}
                          onChange={handleChange}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Description *</Form.Label>
                    <Form.Control
                      required
                      as="textarea"
                      rows={3}
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Tab>

                {/* DOCUMENTS TAB */}
                <Tab eventKey="docs" title="Documents">
                  <Form.Group className="mb-3">
                    <Form.Label>Upload Documents</Form.Label>
                    <Form.Control
                      type="file"
                      multiple
                      onChange={(e) => {
                        const target = e.target as HTMLInputElement;
                        if (target.files) {
                          setUploadedDocs(Array.from(target.files));
                        }
                      }}
                    />
                  </Form.Group>
                  <Form.Group className="mb-3">
                    <Form.Label>Additional Info</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      name="additional"
                      value={formData.additional}
                      onChange={handleChange}
                    />
                  </Form.Group>
                </Tab>
              </Tabs>
            </Modal.Body>

            <Modal.Footer>
              <Button variant="secondary" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button type="submit" className="ccs-primary">
                Save Client
              </Button>
            </Modal.Footer>
          </Form>
        </Modal>
      </Container>
    </div>
  );
}

export default HomePage;