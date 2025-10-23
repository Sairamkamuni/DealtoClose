import MetaTags from "react-meta-tags";
import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, CardBody, CardTitle } from "reactstrap";
import { withRouter } from "react-router-dom";
import { Dropzone } from 'helpers/Dropzone'
import AllButton from "pages/unils/allButton";
import { PreferencesDateFormat, PreferencesCurrencyFormat } from "constants/config";
import Select from 'react-select'

// Import Breadcrumb
import Breadcrumb from "../../components/Common/Breadcrumb";
import avatar4 from "../../assets/images/users/avatar-4.jpg"

const PersonalCompanySettings = (props) => {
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
                  <Row>
                    <Row className="mb-2">
                      <Col>
                        <label>Full Name</label>
                        <input type="text" name="full_name" className="form-control" />
                      </Col>
                      <Col>
                        <label>Job Title</label>
                        <input type="text" name="job_title" className="form-control" />
                      </Col>
                    </Row>
                    <Row className="mb-2">
                      <Col>
                        <label>Email Address</label>
                        <input type="email" name="email" className="form-control" />
                      </Col>
                      <Col>
                        <label>Phone Number</label>
                        <input type="number" name="phone" className="form-control" />
                      </Col>
                    </Row>
                    <Row className="mb-2 mt-2">
                      <Col>
                        <label>Bio / About Me</label>
                        <textarea name="custom_terms" className="form-control" rows={4} />
                      </Col>
                    </Row>
                    <hr />
                    <Row className="d-flex justify-content-end">
                      <Col xs="auto">
                        <AllButton label="Save Profile" outline={false} onClick={() => console.log("Button Clicked")} />
                      </Col>
                    </Row>
                  </Row>
                </CardBody>
              </Card>

              {/* Company & Team Information */}
              <Card>
                <CardBody>
                  <Row className="align-items-center">
                    <Col xs="auto">
                      {/* <i className="mdi mdi-file-chart-outline" style={{ fontSize: '2rem', color: "#243d78" }} /> */}
                      {/* <i className="mdi mdi-file-table-outline" style={{ fontSize: '2rem', color: "#243d78" }} /> */}
                      <i className="mdi mdi-file-tree-outline" style={{ fontSize: '2rem', color: "#243d78" }} />
                    </Col>
                    <Col>
                      <h5 className="mb-0">Company & Team Information</h5>
                      <p className="mb-0">Manage your company, team details, and logos.</p>
                    </Col>
                  </Row>

                  <Row>
                    <Row className="mt-4 mb-2">
                      <Col>
                        <label>Company Name</label>
                        <input type="text" name="company_name" className="form-control" />
                      </Col>
                      <Col>
                        <label>Team Name (Optional)</label>
                        <input type="text" name="team_name" className="form-control" />
                      </Col>
                    </Row>
                    <Row className="mb-2 mt-2">
                      <Col>
                        <label>Stree Address</label>
                        <input type="text" name="stree_address" className="form-control" />
                      </Col>
                    </Row>
                    <Row className="mb-2 mt-2">
                      <Col>
                        <label>City</label>
                        <input type="text" name="city" className="form-control" />
                      </Col>
                      <Col>
                        <label>State</label>
                        <input type="text" name="state" className="form-control" />
                      </Col>
                      <Col>
                        <label>Zip Code</label>
                        <input type="text" name="zip_code" className="form-control" />
                      </Col>
                    </Row>
                    <Row className="mb-3 mt-2">
                      <Col>
                        <label>Company Logo</label>
                        <div className="d-flex align-items-center">
                          <img className="avatar-lg me-4" alt="Skote" src={avatar4} />
                          <div>
                            <Dropzone callback={handleFilesData} />
                          </div>
                        </div>
                      </Col>
                      <Col>
                        <label>Team Logo</label>
                        <div className="d-flex align-items-center">
                          <img className="avatar-lg me-4" alt="Skote" src={avatar4} />
                          <div>
                            <Dropzone callback={handleFilesData} />
                          </div>
                        </div>
                      </Col>
                    </Row>
                  </Row>

                  <hr />
                  <Row className="d-flex justify-content-end">
                    <Col xs="auto">
                      <AllButton label="Save Company Info" width="180px" outline={false} onClick={() => console.log("Button Clicked")} />
                    </Col>
                  </Row>
                </CardBody>
              </Card>

              {/* Gmail Integrations */}
              <Card>
                <CardBody>
                  <Row className="align-items-center">
                    <Col xs="auto">
                      <i className="mdi mdi-link" style={{ fontSize: '2rem', color: "#243d78" }} />
                    </Col>
                    <Col>
                      <h5 className="mb-0">Integrations</h5>
                      <p className="mb-0">Connect your SalesBoard account with other services.</p>
                    </Col>
                  </Row>


                  <div className="mt-4 mb-3 p-3 rounded border border-light mb-5">
                    <Row className="align-items-start">
                      <Col xs="auto">
                        <i className="mdi mdi-email-outline" style={{ fontSize: '2rem', color: "#FF0000" }} />
                      </Col>
                      <Col>
                        <h5 className="mb-0">Integrations</h5>
                        <p className="mb-0" style={{ color: "#FF0000" }}> Not linked. Required for sending emails via checklist tasks. </p>
                        <p className="mb-0"> Linking your Gmail account allows SalesBoard to send emails on your behalf for automated tasks </p>
                        <p className="mb-0"> and deal communications. We only request permission to compose and send emails. </p>
                      </Col>
                      <Col xs="auto" className="d-flex align-items-start justify-content-end">
                        <AllButton label="Link Gmail Account" width="180px" outline={false} onClick={() => console.log("Button Clicked")} />
                      </Col>
                    </Row>
                  </div>

                  <hr />
                  <Row className="d-flex justify-content-end">
                    <Col xs="auto">
                      <AllButton label="Save Integrations" width="180px" outline={false} onClick={() => console.log("Button Clicked")} />
                    </Col>
                  </Row>
                </CardBody>
              </Card>

              {/* Preferences & Links */}
              <Card>
                <CardBody>
                  <Row className="align-items-center">
                    <Col xs="auto">
                      <i className="bx bx-slider" style={{ fontSize: '2rem', color: "#243d78" }} />
                    </Col>
                    <Col>
                      <h5 className="mb-0">Preferences & Links</h5>
                      <p className="mb-0">Customize your experience and add external links.</p>
                    </Col>
                  </Row>

                  <Row className="mb-4">
                    <Row className="mt-4">
                      <Col>
                        <div className="mb-2">
                          <label>Date Format</label>
                          <Select className="basic-single" classNamePrefix="select" name="date_format" isClearable={true} options={PreferencesDateFormat}
                            placeholder="Select Date Format" />
                        </div>
                      </Col>
                      <Col>
                        <div className="mb-2">
                          <label>Currency</label>
                          <Select className="basic-single" classNamePrefix="select" name="date_format" isClearable={true} options={PreferencesCurrencyFormat}
                            placeholder="Select Date Format" />
                        </div>
                      </Col>
                    </Row>
                    <Row className="mt-2 mb-2">
                      <Col>
                        <label>Website URL</label>
                        <input type="text" name="website" className="form-control" />
                      </Col>
                      <Col>
                        <label>Linkedin Profile URL</label>
                        <input type="text" name="linkedin_profile" className="form-control" />
                      </Col>
                    </Row>
                    <Row className="mt-2 mb-2">
                      <Col>
                        <label>Twitter / X Profile URL</label>
                        <input type="text" name="twitter_profile" className="form-control" />
                      </Col>
                      <Col>
                        <label>Facebook Profile URL</label>
                        <input type="text" name="facebook_profile" className="form-control" />
                      </Col>
                    </Row>
                  </Row>

                  <hr />
                  <Row className="d-flex justify-content-end">
                    <Col xs="auto">
                      <AllButton label="Save Preferences" width="180px" outline={false} onClick={() => console.log("Button Clicked")} />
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

export default withRouter(PersonalCompanySettings);
