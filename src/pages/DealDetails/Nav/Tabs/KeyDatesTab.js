import React, { useState } from "react";
import { Row, Col, Card, CardBody, Table } from "reactstrap";
import AllButton, { PencilButton } from "pages/unils/allButton";
import Flatpickr from "react-flatpickr";
import moment from "moment";
import "../../../../assets/scss/custom.scss"

const KeyDatesTab = () => {
    const [dateChangeMode, setDateChangeMode] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);

    const details = {
        status: "Under Contract",
        officeName: "Jupiter",
        sellerCredit: "$5,000",
        purchasePrice: "$520,000",
        fileID: "259452",
        brokerCredit: "$0.00",
        representing: "Seller",
        officeLead: "No",
        lenderCredit: "$0.00",
        source: "Zillow",
        teamAgent: "Ashley Niemela",
        tags: "Seller, 2025",
        tcName: "Raj Kamuni",
        listingPrice: "$550,000",
        propertyType: "Single Family Detached",
        beds: "3",
        mls: "A1256421",
        yearBuilt: "1990",
        baths: "2",
        parcelID: "12564785476582",
        sqft: "2,985",
        county: "Broward",
    };

    const keyDates = [
        "Effective Date",
        "1st Escrow Due",
        "Loan Application Due",
        "Association App Due",
        "2nd Escrow Due",
        "Inspection Due",
        "Loan Commitment Due",
        "Closing Date",
    ];

    const renderField = (label, value, name) => (
        <tr key={name}>
            <td style={{ width: "40%" }}>
                <label className="text-muted">{label}</label>
            </td>
            <td>
                {isEditMode ? (
                    <input type="text" name={name} defaultValue={value} className="form-control w-75" />
                ) : (
                    <p className="fw-medium text-black mb-0">{value}</p>
                )}
            </td>
        </tr>
    );

    return (
        <Row className="pe-3" style={{ fontSize: "12px" }}>
            {/* Left Column - Key Dates */}
            <Col md={3}>
                <Card
                    className="p-3"
                    style={{ border: "1px solid #dad1e0", borderRadius: "12px" }}
                >
                    {/* Header */}
                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <h6 className="text-start fw-bolder mb-0">Key Dates</h6>
                        <PencilButton
                            className={dateChangeMode ? "active" : ""}
                            title={`Edit Mode ${dateChangeMode ? "Active" : "Disabled"}`}
                            width="36px"
                            borderless
                            onClick={() => setDateChangeMode(!dateChangeMode)}
                        />
                    </div>

                    {/* Table */}
                    <div className="table-responsive">
                        <table className="table table-borderless align-middle mb-0 key-dates-table">
                            <tbody>
                                {keyDates.map((item, index) => (
                                    <tr key={index}>
                                        <td className="fw-medium text-nowrap" style={{ width: "55%" }}>
                                            {item}:
                                        </td>
                                        <td style={{ width: "45%" }}>
                                            {dateChangeMode ? (
                                                <div className="w-100">
                                                    <Flatpickr
                                                        className="form-control form-control-sm"
                                                        value={moment(`Sep ${index + 1}, 2025`).format(
                                                            "YYYY-MM-DD"
                                                        )}
                                                        options={{
                                                            altInput: true,
                                                            altFormat: "F j, Y",
                                                            dateFormat: "Y-m-d",
                                                        }}
                                                        placeholder="MM, DD, YYYY"
                                                    />
                                                </div>
                                            ) : (
                                                <div className="w-100">
                                                    <span className="text-black fw-bold">
                                                        {`Sep ${index + 1}, 2025`}
                                                    </span>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </Col>


            {/* Right Column - Property Details */}
            <Col md={9}>
                <div className="ms-4">
                    <div className="d-flex justify-content-end align-items-end mb-3">
                        <AllButton
                            label="Edit"
                            width="60px"
                            color="primary"
                            className={isEditMode ? "active" : ""}
                            title={`Edit Mode ${isEditMode ? "Active" : "Disabled"}`}
                            onClick={() => setIsEditMode(!isEditMode)}
                        />
                    </div>

                    {/* First Section */}
                    <Row>
                        <Col md={4}>
                            <Table borderless className="mb-0">
                                <tbody>
                                    {renderField("Status", details.status, "status")}
                                    {renderField("Purchase Price", details.purchasePrice, "purchasePrice")}
                                    {renderField("Representing", details.representing, "representing")}
                                    {renderField("Source", details.source, "source")}
                                    {renderField("Tags", details.tags, "tags")}
                                </tbody>
                            </Table>
                        </Col>

                        <Col md={4}>
                            <Table borderless className="mb-0">
                                <tbody>
                                    {renderField("Office Name", details.officeName, "officeName")}
                                    {renderField("File ID", details.fileID, "fileID")}
                                    {renderField("Office Lead Yes/No", details.officeLead, "officeLead")}
                                    {renderField("Team Agent Name", details.teamAgent, "teamAgent")}
                                    {renderField("TC Name", details.tcName, "tcName")}
                                </tbody>
                            </Table>
                        </Col>

                        <Col md={4}>
                            <Table borderless className="mb-0">
                                <tbody>
                                    {renderField("Seller Credit to Buyer", details.sellerCredit, "sellerCredit")}
                                    {renderField("Broker Credit", details.brokerCredit, "brokerCredit")}
                                    {renderField("Lender Credit", details.lenderCredit, "lenderCredit")}
                                </tbody>
                            </Table>
                        </Col>
                    </Row>

                    <hr />

                    {/* Second Section */}
                    <Row>
                        <Col md={4}>
                            <Table borderless className="mb-0">
                                <tbody>
                                    {renderField("Listing Price", details.listingPrice, "listingPrice")}
                                    {renderField("MLS#", details.mls, "mls")}
                                    {renderField("Parcel ID", details.parcelID, "parcelID")}
                                    {renderField("County Name", details.county, "county")}
                                </tbody>
                            </Table>
                        </Col>

                        <Col md={4}>
                            <Table borderless className="mb-0">
                                <tbody>
                                    {renderField("Property Type", details.propertyType, "propertyType")}
                                    {renderField("Year Built", details.yearBuilt, "yearBuilt")}
                                </tbody>
                            </Table>
                        </Col>

                        <Col md={4}>
                            <Table borderless className="mb-0">
                                <tbody>
                                    {renderField("Beds", details.beds, "beds")}
                                    {renderField("Baths", details.baths, "baths")}
                                    {renderField("SqFt", details.sqft, "sqft")}
                                </tbody>
                            </Table>
                        </Col>
                    </Row>
                </div>
            </Col>
        </Row>
    );
};

export default KeyDatesTab;
