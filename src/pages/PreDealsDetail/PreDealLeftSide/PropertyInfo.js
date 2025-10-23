import React from "react";
import AccordionSection from "./AccordionSection";
import { Row, Col } from "reactstrap"

const PropertyInfo = ({ isOpen, toggle }) => (
    <AccordionSection title="Property Information" isOpen={isOpen} toggle={toggle}>
        <p>2650 SW 76th Ave #101,</p>
        <p>Miami, FL 33155, USA</p>
        <p><span className="fw-semibold  me-1">County: </span> Palm Beach</p>
        <p><span className="fw-semibold me-1">MLS: </span> RX-1234568</p>
        <p><span className="fw-semibold me-1">Subdivision: </span> Silver Lakes</p>
        <p><span className="fw-semibold me-1">HOA Fee: </span> $1,500.00</p>
        {/* <Row>
            <Col xs="auto">
                <p className="fw-semibold">County: </p>
            </Col>
            <Col >
                <p style={{ marginLeft: "-15px" }}>Palm Beach </p>
            </Col>
        </Row> */}
    </AccordionSection>
);

export default PropertyInfo;
