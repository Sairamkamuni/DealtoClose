import MetaTags from "react-meta-tags";
import React, { useState } from "react";
import { Container, Row, Col, Card, CardBody, CardTitle, CardSubtitle, Table } from "reactstrap";
import { withRouter } from "react-router-dom";
import { AddPlusCircleButton } from "pages/unils/allButton";
import { userTableData } from "pages/Z_dummyData/dummyData";
import UserTableRow from "./DataTable";

// Import Breadcrumb
import Breadcrumb from "../../../components/Common/Breadcrumb";

const TeamSettings = (props) => {
    const [sourceInput, setSourceInput] = useState("");
    const [tagInput, setTagInput] = useState("");
    const [sources, setSources] = useState(["Sphere of Influence", "Personal Referral", "Office Lead"]);
    const [tags, setTags] = useState(["Hot Lead", "Past Client", "Investor", "Needs Follow-up", "VIP"]);

    const handleAddSource = () => {
        if (sourceInput.trim() !== "") {
            setSources([...sources, sourceInput.trim()]);
            setSourceInput("");
        }
    };

    const handleAddTag = () => {
        if (tagInput.trim() !== "") {
            setTags([...tags, tagInput.trim()]);
            setTagInput("");
        }
    };

    const handleRemoveSource = (index) => {
        setSources(sources.filter((_, i) => i !== index));
    };

    const handleRemoveTag = (index) => {
        setTags(tags.filter((_, i) => i !== index));
    };

    return (
        <React.Fragment>
            <div className="page-content">
                <MetaTags>
                    <title>Team Settings | {process.env.REACT_APP_TITLE}</title>
                </MetaTags>
                <Container fluid>
                    <Breadcrumb title="Setting" breadcrumbItem="Team Settings" />
                    <Row>
                        <Col md={2}></Col>
                        <Col md={8}>
                            {/* Sources Manage */}
                            <Card className="border border-2">
                                <CardBody>
                                    <Row className="align-items-center">
                                        <Col xs="auto">
                                            <i className="bx bx-data" style={{ fontSize: "2rem", color: "#243d78" }} />
                                        </Col>
                                        <Col>
                                            <h5 className="mb-0">Manage Sources</h5>
                                            <p className="mb-0"> Add or remove contact sources for your team. </p>
                                        </Col>
                                    </Row>

                                    {/* Input + Button */}
                                    <Row className="mt-4 mb-3">
                                        <Col md={10}>
                                            <input type="text" name="source" className="form-control" placeholder="Enter new source" value={sourceInput}
                                                onChange={(e) => setSourceInput(e.target.value)}
                                            />
                                        </Col>
                                        <Col md={2}>
                                            <AddPlusCircleButton label="Add Source" outline={false} onClick={handleAddSource} />
                                        </Col>
                                    </Row>

                                    {/* Dynamic Sources List */}
                                    <div style={{ width: "1115px" }} className="rounded border border-2 mt-4">
                                        {sources.map((item, index) => (
                                            <Row key={index} className={`align-items-center g-0 px-3 py-2 ${index !== sources.length - 1 ? "border-2 border-bottom" : ""}`} >
                                                <Col className="font-size-14 text-dark">{item}</Col>
                                                <Col xs="auto">
                                                    <button type="button" className="btn btn-link p-0 text-dark" onClick={() => handleRemoveSource(index)} >
                                                        <i className="mdi mdi-close" />
                                                    </button>
                                                </Col>
                                            </Row>
                                        ))}
                                    </div>

                                    <p className="mt-3"> These sources will be available when adding contacts or deals. </p>
                                </CardBody>
                            </Card>

                            {/* Manage Tags */}
                            <Card className="border border-2 mt-4">
                                <CardBody>
                                    <Row className="align-items-center">
                                        <Col xs="auto">
                                            <i className="bx bx-purchase-tag-alt" style={{ fontSize: "2rem", color: "#243d78" }} />
                                        </Col>
                                        <Col>
                                            <h5 className="mb-0">Manage Tags</h5>
                                            <p className="mb-0"> Add or remove tags for organizing contacts and deals. </p>
                                        </Col>
                                    </Row>

                                    {/* Input + Button */}
                                    <Row className="mt-4 mb-3">
                                        <Col md={10}>
                                            <input type="text" name="tag" className="form-control" placeholder="Enter new tag" value={tagInput}
                                                onChange={(e) => setTagInput(e.target.value)}
                                            />
                                        </Col>
                                        <Col md={2}>
                                            <AddPlusCircleButton label="Add Tag" outline={false} onClick={handleAddTag} />
                                        </Col>
                                    </Row>

                                    {/* Dynamic Tags List */}
                                    <div style={{ width: "1115px" }} className="rounded border border-2 mt-4 p-3 d-flex flex-wrap gap-2">
                                        {tags.map((item, index) => (
                                            <div key={index} className="d-flex align-items-center rounded-pill mb-1 px-3 py-1"
                                                style={{ backgroundColor: "#f2e5ff", color: "#243d78", fontWeight: "600", fontSize: "14px" }}
                                            >
                                                <span>{item}</span>
                                                <button type="button" className="btn btn-link p-0 ms-2" style={{ color: "#243d78", textDecoration: "none" }}
                                                    onClick={() => handleRemoveTag(index)}
                                                >
                                                    <i className="mdi mdi-close" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>

                                    <p className="mt-3"> Note: Tags added during contact/deal creation will need to be synced here (future enhancement). </p>
                                </CardBody>
                            </Card>

                            {/* Manage Team */}
                            <Card className="border border-2 mt-4">
                                <CardBody>
                                    <Row className="align-items-center">
                                        <Col xs="auto">
                                            <i className="bx bx-group" style={{ fontSize: "2rem", color: "#243d78" }} />
                                        </Col>
                                        <Col>
                                            <h5 className="mb-0">Manage Your Team</h5>
                                            <p className="mb-0"> Invite new members, manage roles, and oversee team access. </p>
                                        </Col>
                                        <Col xs="auto">
                                            <AddPlusCircleButton label="Add Team Member" width="180px" outline={false} onClick={handleAddTag} />
                                        </Col>
                                    </Row>

                                    <Col>
                                        <Card>
                                            <CardBody>
                                                <div className="table-responsive mt-3 rounded border border-2">
                                                    <Table className="table table-hover mb-0">
                                                        <thead className="table-light">
                                                            <tr>
                                                                <th>Avatar</th>
                                                                <th>Name</th>
                                                                <th>Phone</th>
                                                                <th>Email</th>
                                                                <th>Title/Designation</th>
                                                                <th>User Type</th>
                                                                <th>Actions</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {userTableData.map((user, index) => (
                                                                <UserTableRow key={index} user={user} />
                                                            ))}
                                                        </tbody>
                                                    </Table>
                                                </div>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                </CardBody>
                            </Card>
                        </Col>
                        <Col md={2}></Col>
                    </Row>
                </Container>
            </div>
        </React.Fragment>
    );
};

export default withRouter(TeamSettings);
