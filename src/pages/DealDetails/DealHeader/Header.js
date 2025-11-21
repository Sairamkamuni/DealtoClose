import React from "react";
import { Row, Col } from "reactstrap";
import ProgressSlider from "./ProgressBar";
import { Link } from "react-router-dom";

const Header = () => {
    return (
        <>
            <Row className="mb-3 align-items-center">
                <Col md={4} className="d-flex">
                    <h6 className="back-link mb-0">
                        <Link to="/pre-deals" className="d-flex align-items-center">
                            <i className="bx bx-chevron-left"></i>
                            Back
                        </Link>
                    </h6>

                </Col>
                <Col md={8}>
                    <div className="d-flex align-items-center flex-wrap">
                        <h6 className="mb-0 me-4">
                            <i className="bx bx-home-alt me-2"></i>
                            2650 SW 76th Ave #101, Miami, FL 33155, USA
                        </h6>
                        <h6 className="mb-0 text-muted">|</h6>
                        <h6 className="mb-0 ms-4">
                            <i className="fas fa-user-alt me-2"></i>
                            Client 1 First, Last Name & Client 2 First, Last Name
                        </h6>
                    </div>
                </Col>
            </Row>

            <Row>
                <Col>
                    <ProgressSlider animated bar color="success" value="30" />
                </Col>
            </Row>
        </>


    );
};

export default Header;
