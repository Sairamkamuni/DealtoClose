import MetaTags from "react-meta-tags";
import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, CardBody, Table, Collapse } from "reactstrap";
import { withRouter } from "react-router-dom";
import AllButton, { BackButton, AddPlusCircleButton } from "pages/unils/allButton";
import Select from "react-select"
import { checklistTemplateOptionsFOR, checklistTemplateOptionsSTAGE } from "constants/config";
import { templateTableData, DocumentsData } from "pages/Z_dummyData/dummyData";
import UserTableRow from "./DataTable";
import classnames from "classnames"
import AddTaskModal from "pages/Modals/AddTaskModal";

const CustomTemplate = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [openFolders, setOpenFolders] = useState(true)

    const toggleFolder = () => {
        setOpenFolders(!openFolders)
    }

    return (
        <React.Fragment>
            <div className="page-content">
                <MetaTags>
                    <title>Templates | {process.env.REACT_APP_TITLE}</title>
                </MetaTags>
                <Container fluid>
                    <Row>
                        <Col md={2}> </Col>
                        {/* Profile */}
                        <Col md={8}>
                            <Row className="align-items-center mb-4">
                                <Col>
                                    <BackButton to="/templates" label="Back to Templates" width="180px" onClick={() => console.log("Button Clicked")} />
                                </Col>
                                <Col>
                                    <h2 className="mb-0 fw-bold">My Custom Buyer Flow</h2>
                                </Col>
                                <Col xs="auto" className="d-flex gap-2">
                                    <AllButton label="Save Template" width="180px" outline={false} onClick={() => console.log("Button Clicked")} />
                                </Col>
                            </Row>

                            {/* Template Details */}
                            <Card className="rounded border border-2">
                                <CardBody>
                                    <Row className="align-items-center mb-4">
                                        <Col>
                                            <h3 className="mb-0 fw-bold">Template Details</h3>
                                            <p className="mb-0"> Review and manage the settings for this template. </p>
                                        </Col>
                                    </Row>

                                    <Row >
                                        <Col>
                                            <label>Template Title</label>
                                            <input type="text" defaultValue="My Custom Buyer Flow" name="template_title" className="form-control" />
                                        </Col>
                                        <Col>
                                            <div className="">
                                                <label>Template For</label>
                                                <Select name="template_for" isClearable={true} className="basic-single" classNamePrefix="select"
                                                    options={checklistTemplateOptionsFOR} defaultValue={checklistTemplateOptionsFOR[0]}
                                                    onChange={(selectedOption) => console.log("Selected:", selectedOption)} />
                                            </div>
                                        </Col>
                                        <Col>
                                            <div className="">
                                                <label>Template Stage</label>
                                                <Select name="template_stage" isClearable={true} className="basic-single" classNamePrefix="select"
                                                    options={checklistTemplateOptionsSTAGE} defaultValue={checklistTemplateOptionsFOR[0]}
                                                    onChange={(selectedOption) => console.log("Selected:", selectedOption)} />
                                            </div>
                                        </Col>
                                    </Row>
                                </CardBody>
                            </Card>

                            {/* Checklist Steps */}
                            <Card className="rounded border border-2">
                                <CardBody>
                                    <Row className="align-items-center mb-4">
                                        <Col>
                                            <h3 className="mb-0 fw-bold">Checklist Steps</h3>
                                            <p className="mb-0"> Manage the individual tasks and emails for this template. </p>
                                        </Col>
                                        <Col xs="auto">
                                            <AddPlusCircleButton label="Add Step" outline={false} onClick={(e) => { e.stopPropagation(); setModalOpen(true) }} />
                                        </Col>
                                    </Row>

                                    <Row className="mt-4">
                                        <Col>
                                            <div className="table-responsive mt-3 rounded border border-2">
                                                <Table className="table table-hover table-sm mb-0 w-100">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th>Type</th>
                                                            <th>Name</th>
                                                            <th>Action Relative To</th>
                                                            <th>Timing</th>
                                                            <th style={{ width: "5%" }}>Days</th>
                                                            <th>Assigned To</th>
                                                            <th>Actions</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="mt-2">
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

                            {/* Documents */}
                            <Card className="rounded border border-4">
                                <Row className="align-items-center bg-purple text-white d-flex justify-content-between align-items-center mt-3 ms-3">
                                    <Col>
                                        <h3 className="mb-0 fw-bold">Documents</h3>
                                    </Col>
                                    <Col xs="auto">
                                        <AddPlusCircleButton label="Add Folder" onClick={() => console.log("Button Clicked")} className="mt-2 me-3" />
                                    </Col>
                                </Row>
                                <CardBody>
                                    <Col>
                                        <div className="accordion" id="accordion">
                                            <div className="accordion-item">
                                                <div className={classnames("accordion-button accordion-header", { collapsed: !openFolders })} onClick={toggleFolder}
                                                    style={{ cursor: "pointer" }}>
                                                    <div className="w-100 me-3 d-flex justify-content-between align-items-center">
                                                        <h2 style={{ fontSize: "18px", fontWeight: "bold", margin: 0 }} >Buyer Documents </h2>

                                                        <div className="d-flex gap-2">
                                                            <AddPlusCircleButton label="Add Folder" onClick={(e) => { console.log("Button 1 Clicked") }} />
                                                            <AddPlusCircleButton label="Add Folder" onClick={(e) => { console.log("Button 2 Clicked") }} />
                                                        </div>
                                                    </div>
                                                </div>

                                                <Collapse isOpen={openFolders} className="accordion-collapse">
                                                    <div className="">
                                                        <div className="table-responsive">
                                                            <Table className="mb-0 mt-0">
                                                                <thead  >
                                                                    <tr>
                                                                        <th className="fw-bold ">Document Name</th>
                                                                        <th style={{ width: "100px" }}>Actions</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {DocumentsData.map((docu, idx) =>
                                                                        docu.folderName.map((file, i) => (
                                                                            <tr key={`${idx}-${i}`}>
                                                                                <td>
                                                                                    <div className="fw-bold text-purple"
                                                                                        style={{ color: "#243d78", cursor: "pointer" }}>
                                                                                        {file.documentName}
                                                                                    </div>
                                                                                    <small className="text-muted">
                                                                                        Updated {file.documentDate} | Uploaded by {file.documentUploadedBy}
                                                                                    </small>
                                                                                </td>

                                                                            </tr>
                                                                        ))
                                                                    )}
                                                                </tbody>
                                                            </Table>
                                                        </div>
                                                    </div>
                                                </Collapse>
                                            </div>
                                        </div>
                                    </Col>
                                </CardBody>
                            </Card>

                        </Col>

                        <Col md={2}> </Col>
                    </Row>
                </Container>


                <AddTaskModal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} />

            </div >
        </React.Fragment >
    );
};

export default withRouter(CustomTemplate);
