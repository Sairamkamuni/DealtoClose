import MetaTags from "react-meta-tags";
import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, CardBody, Modal, Table } from "reactstrap";
import { withRouter } from "react-router-dom";
import { AddPlusCircleButton, FaFileAltButton } from "pages/unils/allButton";
import Searchbar from "pages/unils/search_bar";
import Select from "react-select"
import { checklistTemplateOptionsFOR, checklistTemplateOptionsSTAGE } from "constants/config";
import { templateTableData } from "pages/Z_dummyData/dummyData";
import UserTableRow from "./DataTable";

// Import Breadcrumb
import Breadcrumb from "../../../components/Common/Breadcrumb";


const Templates = () => {
    const [modalOpen, setModalOpen] = useState(false)

    const toggleModal = () => {
        setModalOpen(prev => !prev);
    };

    return (
        <React.Fragment>
            <div className="page-content">
                <MetaTags>
                    <title>Templates | {process.env.REACT_APP_TITLE}</title>
                </MetaTags>
                <Container fluid>
                    <Breadcrumb title="Templates" breadcrumbItem="Checklist Templates" />
                    <Row>
                        <Col md={2}> </Col>
                        {/* Profile */}
                        <Col md={8}>
                            <Card>
                                <CardBody>
                                    <Row className="align-items-center">
                                        <Col xs="auto">
                                            <i className="mdi mdi-format-list-checks" style={{ fontSize: "2rem", color: "#243d78" }} />
                                        </Col>
                                        <Col>
                                            <h3 className="mb-0 fw-bold">Your Checklist Templates</h3>
                                            <p className="mb-0"> Manage your custom checklist templates. </p>
                                        </Col>
                                        <Col xs="auto" className="d-flex gap-2">
                                            <FaFileAltButton label="Universal Templates" width="180px" onClick={() => console.log("Button Clicked")} />
                                            <AddPlusCircleButton label="Add Template" width="180px" outline={false} onClick={toggleModal} />
                                        </Col>
                                    </Row>

                                    <Row className="mt-4">
                                        <Col>
                                            <Searchbar />
                                            <div className="table-responsive mt-3 rounded border border-2">
                                                <Table className="table table-hover mb-0">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th>Template Title</th>
                                                            <th>Template For</th>
                                                            <th>Template Stage</th>
                                                            <th>Date Added</th>
                                                            <th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {templateTableData.map((user, index) => (
                                                            <UserTableRow key={index} user={user} />
                                                        ))}
                                                    </tbody>
                                                </Table>
                                            </div>

                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>
                        </Col>

                        <Col md={2}> </Col>
                    </Row>
                </Container>

                <Modal style={{ maxWidth: "600px" }} isOpen={modalOpen} toggle={toggleModal} className="custom-modal">
                    <div className="modal-header d-block">
                        <h4 className="modal-title fw-bold mb-1">Add New Checklist Template</h4>
                        <h6 className="modal-subtitle text-muted">Create a new template to streamline your workflow.</h6>
                        <button type="button" onClick={() => setModalOpen(false)} className="close" data-dismiss="modal" aria-label="Close" >
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div className="modal-body">
                        <Row className="mb-3">
                            <Col>
                                <div className="mt-2">
                                    <label>New Checklist Template Title</label>
                                    <input type="text" name="new_checklist_template" className="form-control" />
                                </div>
                            </Col>
                        </Row>
                        <Row className="mb-3">
                            <Col>
                                <div className="">
                                    <label>For</label>
                                    <Select name="template_for" isClearable={true} className="basic-single" classNamePrefix="select" options={checklistTemplateOptionsFOR} />
                                </div>
                            </Col>
                        </Row>
                        <Row>
                            <Col>
                                <div className="">
                                    <label>Stage</label>
                                    <Select name="template_stage" isClearable={true} className="basic-single" classNamePrefix="select" options={checklistTemplateOptionsSTAGE} />
                                </div>
                            </Col>
                        </Row>

                        <Row>
                            <Col>
                                <div className="d-flex justify-content-end mt-3 gap-2">
                                    <button type="button" className="btn btn-danger d-flex align-items-center" onClick={toggleModal} >
                                        <i className="mdi mdi-close me-1" /> Close
                                    </button>
                                    <button type="button" className="btn btn-primary d-flex align-items-center" >
                                        <i className="mdi mdi-plus me-1" /> Add Contact
                                    </button>
                                </div>

                            </Col>
                        </Row>
                    </div>
                </Modal>
            </div>
        </React.Fragment>
    );
};

export default withRouter(Templates);
