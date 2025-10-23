import React, { useState } from "react";
import MetaTags from "react-meta-tags";
import { Row, Col, Container } from "reactstrap";
import "./styles/custom.css";

import ContactInfoCard from "./components/ContactInfoCard";
import AdditionalInfoCard from "./components/AdditionalInfoCard";
import ActivitySection from "./components/ActivitySection";
import AttachedDealsCard from "./components/AttachedDealsCard";
import TasksCard from "./components/TasksCard";
import ContactModal from "pages/Contact/components/ContactModal";
import { PencilButton } from "pages/unils/allButton";
import { Link } from "react-router-dom";

const ContactDetails = () => {
    const [modalOpen, setModalOpen] = useState(false)
    const [activeTab, setActiveTab] = useState(1);

    return (
        <div className="page-content">
            <MetaTags>
                <title>Contact Details | {process.env.REACT_APP_TITLE}</title>
            </MetaTags>
            <Container fluid>
                <Row>
                    {/* LEFT SIDEBAR */}
                    <Col md="2">
                        <Row className="align-items-center mb-3" >
                            <Col md="4" className="d-flex align-items-center">
                                <h6 className="back-link mb-0">
                                    <Link to="/contacts" className="d-flex align-items-center">
                                        <i className="bx bx-chevron-left me-1" />
                                        Back
                                    </Link>
                                </h6>
                            </Col>

                            <Col md="8" className="d-flex justify-content-end">
                                <PencilButton label="Edit Contact" width="100%" outline={false} onClick={() => setModalOpen(true)} />
                            </Col>
                        </Row>

                        <ContactInfoCard />
                        <AdditionalInfoCard />
                    </Col>

                    {/* MIDDLE CONTENT */}
                    <Col md="8">
                        <ActivitySection activeTab={activeTab} setActiveTab={setActiveTab} />
                    </Col>

                    {/* RIGHT SIDEBAR */}
                    <Col md="2">
                        <AttachedDealsCard />
                        <TasksCard />
                    </Col>
                </Row>
            </Container>

            {/* Modal */}
            <ContactModal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} />
        </div>
    );
};

export default ContactDetails;
