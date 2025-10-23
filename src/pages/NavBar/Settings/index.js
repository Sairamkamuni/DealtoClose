import MetaTags from "react-meta-tags";
import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, CardBody, InputGroup, Input, InputGroupText } from "reactstrap";
import { withRouter } from "react-router-dom";
import AllButton from "pages/unils/allButton";

// Import Breadcrumb
import Breadcrumb from "../../../components/Common/Breadcrumb";

const Settings = (props) => {
    const [formData, setFormData] = useState({ file_type: '', remark: '', files: '' });
    const [showPassword, setShowPassword] = useState({ current: false, new: false, confirm: false })

    const togglePassword = (field) => {
        setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }))
    }
    const handleFilesData = (files) => {
        setFormData(p => ({ ...p, files: files }));
    }

    return (
        <React.Fragment>
            <div className="page-content">
                <MetaTags>
                    <title>Setting | {process.env.REACT_APP_TITLE}</title>
                </MetaTags>
                <Container fluid>
                    <Breadcrumb title="Settings" breadcrumbItem="Account Settings" />
                    <Row>
                        <Col md={2}> </Col>
                        {/* Password Section */}
                        <Col md={8}>
                            <Card>
                                <CardBody>
                                    <Row className="align-items-center">
                                        <Col xs="auto">
                                            <i className="bx bx-lock-alt" style={{ fontSize: '2rem', color: "#243d78" }} />
                                        </Col>
                                        <Col>
                                            <h5 className="mb-0">Reset Password</h5>
                                            <p className="mb-0 fs-6">Update your account password.</p>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Row className="mt-4">
                                            <Col>
                                                <label>Current Password</label>
                                                <InputGroup>
                                                    <Input type={showPassword.current ? "text" : "password"} name="current_password" className="form-control" />
                                                    <InputGroupText onClick={() => togglePassword("current")} style={{ cursor: "pointer" }}>
                                                        <i className={`mdi ${showPassword.current ? "mdi-eye-off" : "mdi-eye"}`} />
                                                    </InputGroupText>
                                                </InputGroup>
                                            </Col>
                                        </Row>

                                        <Row className="mt-3">
                                            <Col>
                                                <label>New Password</label>
                                                <InputGroup>
                                                    <Input type={showPassword.new ? "text" : "password"} name="new_password" className="form-control" />
                                                    <InputGroupText onClick={() => togglePassword("new")} style={{ cursor: "pointer" }}>
                                                        <i className={`mdi ${showPassword.new ? "mdi-eye-off" : "mdi-eye"}`} />
                                                    </InputGroupText>
                                                </InputGroup>
                                            </Col>
                                        </Row>

                                        <Row className="mt-3 mb-4">
                                            <Col>
                                                <label>Confirm New Password</label>
                                                <InputGroup>
                                                    <Input type={showPassword.confirm ? "text" : "password"} name="confirm_new_password" className="form-control" />
                                                    <InputGroupText onClick={() => togglePassword("confirm")} style={{ cursor: "pointer" }}>
                                                        <i className={`mdi ${showPassword.confirm ? "mdi-eye-off" : "mdi-eye"}`} />
                                                    </InputGroupText>
                                                </InputGroup>
                                            </Col>
                                        </Row>
                                    </Row>
                                    <hr />
                                    <Row className="d-flex justify-content-end">
                                        <Col xs="auto">
                                            <AllButton label="Update Password" width="180px" outline={false} onClick={() => console.log("Button Clicked")} />
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>

                            {/* Billing Information */}
                            <Card>
                                <CardBody>
                                    <Row className="align-items-center">
                                        <Col xs="auto">
                                            <i className="bx bx-credit-card" style={{ fontSize: '2rem', color: "#243d78" }} />
                                        </Col>
                                        <Col>
                                            <h5 className="mb-0">Billing Information</h5>
                                            <p className="mb-0 fs-6">Manage your subscription and payment details.</p>
                                        </Col>
                                    </Row>

                                    <Row className="align-items-start mt-4" >
                                        <Col>
                                            <div className="d-flex align-items-center">
                                                <p className="mb-0 fw-bold me-2 fs-6">Current Plan:</p>
                                                <p className="mb-0 fs-6">Pro Tier</p>
                                            </div>
                                            <div className="d-flex align-items-center mt-2">
                                                <p className="mb-0 fw-bold me-2 fs-6">Next Billing Date:</p>
                                                <p className="mb-0" fs-6>September 24, 2025</p>
                                            </div>
                                            <div className="d-flex align-items-center mt-2" >
                                                <p className="mb-0 fw-bold me-2 fs-6">Payment Method:</p>
                                                <p className="mb-0 fs-6">Visa ending in **** 1234</p>
                                            </div>
                                            <p className="mb-0 mt-3 me-2 fs-6" >To update your billing details or change your plan, please visit our secure billing portal.</p>
                                        </Col>
                                    </Row>
                                    <hr />

                                    <Row className="d-flex justify-content-end">
                                        <Col xs="auto">
                                            <AllButton label="Manage Subscription" width="180px" onClick={() => console.log("Button Clicked")} />
                                        </Col>
                                    </Row>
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

export default withRouter(Settings);
