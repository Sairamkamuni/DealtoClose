import MetaTags from "react-meta-tags";
import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, CardBody, CardTitle } from "reactstrap";
import { withRouter } from "react-router-dom";
import { Dropzone } from 'helpers/Dropzone'

// Import Breadcrumb
import Breadcrumb from "../../../components/Common/Breadcrumb";
import avatar4 from "../../../assets/images/users/avatar-4.jpg"

const UserHelp = (props) => {
    const [formData, setFormData] = useState({ file_type: '', remark: '', files: '' });

    const handleFilesData = (files) => {
        setFormData(p => ({ ...p, files: files }));
    }

    return (
        <React.Fragment>
            <div className="page-content">
                <MetaTags>
                    <title>Profile | {process.env.REACT_APP_TITLE}</title>
                </MetaTags>
                <Container fluid>
                    <Breadcrumb title="Profile" breadcrumbItem="Personal & Company" />
                    <Row>
                        <Col md={2}> </Col>
                        {/* Profile */}
                        <Col md={8}>
                            <Card>
                                <CardBody>
                                    <Row className="align-items-center">
                                        <Col xs="auto">
                                            <i className="bx bx-user" style={{ fontSize: '2rem', color: "#243d78" }} />
                                        </Col>
                                        <Col>
                                            <h5 className="mb-0">Your Profile</h5>
                                            <p className="mb-0">Update your personal information, profile picture, and bio.</p>
                                        </Col>
                                    </Row>

                                    <Row className="align-items-center mt-4">
                                        <Col xs="auto">
                                            <div className="mt-4 mt-md-0">
                                                <img className="img-thumbnail rounded-circle avatar-xl" alt="Skote" src={avatar4} />
                                            </div>
                                        </Col>
                                        <Col>
                                            <div className="mb-2">
                                                <Dropzone callback={handleFilesData} />
                                            </div>
                                        </Col>
                                    </Row>

                                    <hr />
                                </CardBody>
                            </Card>

                        </Col>

                        <Col md={2}> </Col>
                    </Row>

                </Container>
            </div>
        </React.Fragment>
    );
};

export default withRouter(UserHelp);
