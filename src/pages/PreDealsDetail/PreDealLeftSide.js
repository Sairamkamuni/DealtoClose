import React, { useState } from "react";
import { Card, CardBody, Row, Col } from "reactstrap";
import PropertyInfo from "./PreDealLeftSide/PropertyInfo";
import OfferDetails from "./PreDealLeftSide/OfferDetails";
import DatesInfo from "./PreDealLeftSide/DatesInfo";
import AdditionalInfo from "./PreDealLeftSide/AdditionalInfo";
import { PencilButton } from "pages/unils/allButton";

const PreDealLeftSide = ({ setModalOpen }) => {
    const [cols, setCols] = useState({ col1: true, col2: true, col3: true, col4: true });

    const toggleCol = (colName) => {
        setCols((prev) => ({ ...prev, [colName]: !prev[colName], }));
    };

    return (
        <Card style={{ border: "1px solid #dad1e0", borderRadius: "12px" }}>
            <CardBody>
                {/* Header */}
                <div className="d-flex justify-content-between align-items-center mb-3">
                    <h4 className="text-start fw-semibold mb-0"> Pre-Deal Overview </h4>
                    <PencilButton label="Edit" outline={false} onClick={() => setModalOpen(true)} />
                </div>

                {/* Representing & Type */}
                <div className="mb-4">
                    <p>
                        <span className="me-1 text-black fw-semibold">
                            Representing:
                        </span>
                        Buyer
                    </p>
                    <p>
                        <span className="me-1 text-black fw-semibold">
                            Type:
                        </span>
                        Purchase Offer
                    </p>
                </div>

                <Row>
                    <Col>
                        {/* <hr /> */}
                        <PropertyInfo isOpen={cols.col1} toggle={() => toggleCol("col1")} />
                        <hr />
                        <OfferDetails isOpen={cols.col2} toggle={() => toggleCol("col2")} />
                        <hr />
                        <DatesInfo isOpen={cols.col3} toggle={() => toggleCol("col3")} />
                        <hr />
                        <AdditionalInfo isOpen={cols.col4} toggle={() => toggleCol("col4")} />
                        <hr />
                    </Col>
                </Row>
            </CardBody>
        </Card>
    );
};

export default PreDealLeftSide;
