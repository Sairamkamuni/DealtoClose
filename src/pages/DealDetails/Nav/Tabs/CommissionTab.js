import React, { useState } from "react";
import { Row, Col } from "reactstrap";
import "flatpickr/dist/themes/material_blue.css"
import Flatpickr from "react-flatpickr"
import Select, { components } from "react-select"
import { referralTypes } from "constants/config";
import AllButton from "pages/unils/allButton";

const CommissionTab = () => {

    const [inputFields, setInputFields] = useState([
        { agent_name: "", pecentage: "", commission: "" },
    ]);

    const handleAddFields = () => {
        setInputFields([...inputFields, { agent_name: "", pecentage: "", commission: "" }]);
    };

    const handleRemoveFields = (index) => {
        const values = [...inputFields];
        values.splice(index, 1);
        setInputFields(values);
    };

    return (
        <>
            <div className="d-flex justify-content-end mb-4 mt-2">
                <AllButton label="Edit" width="60px" onClick={() => console.log("Edit clicked")} />
            </div>

            <Row>
                {/* Commission Info */}
                <Col>
                    <h5 className="mb-3">Commission Info</h5>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Sales Price:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="sales_price" className="form-control ps-4" placeholder="Enter Sales Price" />
                            </div>
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Listing Commission:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="listing_commission" className="form-control ps-4" placeholder="Enter Listing Commission" />
                            </div>
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Sale Commission:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="sale_commission" className="form-control ps-4" placeholder="Enter Sale Commission" />
                            </div>
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Transaction Fee:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="transaction_fee" className="form-control ps-4" placeholder="Enter Transaction Fee" />
                            </div>
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Other Deduction:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="other_deduction" className="form-control ps-4" placeholder="Enter Other Deduction" />
                            </div>
                        </Col>
                    </Row>
                </Col>

                {/* Deal Info */}
                <Col>
                    <h5>Deal Info</h5>
                    <Row className="mb-3">
                        <Col sm="3" className="d-flex align-items-center">
                            <label className="d-block mb-3">Personal Deal :</label>
                        </Col>
                        <Col sm="3">
                            <div className="form-check form-check-inline">
                                <input type="radio" id="customRadioInline1" name="customRadioInline1" className="form-check-input" />
                                <label className="form-check-label" htmlFor="customRadioInline1" > Yes </label>
                            </div>
                            &nbsp;
                            <div className="form-check form-check-inline">
                                <input type="radio" id="customRadioInline2" name="customRadioInline1" className="form-check-input" />
                                <label className="form-check-label" htmlFor="customRadioInline2" > No </label>
                            </div>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Office Gross Commission on Sale:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="office_gross" className="form-control ps-4" placeholder="Enter Office Gross Commission on Sale" />
                            </div>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">TC Fee/Admin Brokerage Commission:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="admin_brokerage_commission" className="form-control ps-4" placeholder="Enter TC Fee/Admin Brokerage Commission" />
                            </div>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Transaction Coordinator Name:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="transaction_coordinator" className="form-control ps-4" placeholder="Enter Transaction Coordinator Name" />
                            </div>
                        </Col>
                    </Row>

                </Col>

                {/* Credits */}
                <Col>
                    <h5>Credits</h5>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Seller Credit to Buyer:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="seller_creatid_to_buyer" className="form-control ps-4" placeholder="Enter Seller Credit to Buyer" />
                            </div>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Broker Credit:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="broker_credit" className="form-control ps-4" placeholder="Broker Credit" />
                            </div>
                        </Col>
                    </Row>
                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Lender Credit:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="lender_credit" className="form-control ps-4" placeholder="Lender Credit" />
                            </div>
                        </Col>
                    </Row>
                </Col>
            </Row>

            <hr />
            <Row>
                <h5>Commission Split between Agents </h5>

                <div className="inner-repeater">
                    <div className="inner form-group mb-0">
                        <div id="repeater">
                            {inputFields.map((field, key) => (
                                <div key={key} id={`nested${key}`}>
                                    <Row>
                                        <Col>
                                            <div className="mb-3">
                                                <label>Agent Split</label>
                                                <input type="text" name="contact" className="form-control" placeholder="Search and Select Agent"
                                                    onChange={(e) => {
                                                        setInputFields(prev => {
                                                            const updated = [...prev]; updated[key] = { ...updated[key], agent_name: e.target.value };
                                                            return updated;
                                                        });
                                                    }}
                                                />
                                            </div>
                                        </Col>

                                        <Col>
                                            <div style={{ marginTop: "28px" }}>
                                                <input type="text" name="pecentage" className="form-control" onChange={(e) => {
                                                    setInputFields(prev => {
                                                        const updated = [...prev]; updated[key] = { ...updated[key], contact_name: e.target.value };
                                                        return updated;
                                                    });
                                                }}
                                                />
                                            </div>
                                        </Col>
                                        <Col>
                                            <div style={{ marginTop: "28px" }}>
                                                <input type="text" name="commission" className="form-control" onChange={(e) => {
                                                    setInputFields(prev => {
                                                        const updated = [...prev]; updated[key] = { ...updated[key], contact_name: e.target.value };
                                                        return updated;
                                                    });
                                                }}
                                                />
                                            </div>
                                        </Col>


                                        <Col md={1} className="d-flex flex-column justify-content-end" style={{ marginBottom: "20px" }}>
                                            {(inputFields.length - 1) === key ? (
                                                <button
                                                    type="button"
                                                    className="btn btn-primary"
                                                    onClick={handleAddFields}
                                                >
                                                    <i className="mdi mdi-plus" />
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="btn btn-danger"
                                                    onClick={() => handleRemoveFields(key)}
                                                >
                                                    <i className="mdi mdi-delete" />
                                                </button>
                                            )}
                                        </Col>
                                    </Row>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Row>

            <hr />
            <Row>
                <h5>Additional Commission Information</h5>
                <div className="mb-3">
                    <textarea rows="4" className="form-control" placeholder="Write your note here..." />
                    <div className="d-flex justify-content-start mt-3">
                        <AllButton width="140px" label="Add Comment" onClick={() => console.log("Edit clicked")} />
                    </div>
                </div>
            </Row>

            <hr />
            <Row>
                <Col>
                    <h5>Deal Info</h5>
                    <Row className="mb-3">
                        <Col sm="3" className="d-flex align-items-center">
                            <label className="d-block mb-3">Will Your Brokerage Hold Earnest Money :</label>
                        </Col>
                        <Col sm="3">
                            <div className="form-check form-check-inline">
                                <input type="radio" id="customRadioInline3" name="customRadioInline3" className="form-check-input" />
                                <label className="form-check-label" htmlFor="customRadioInline3" > Yes </label>
                            </div>
                            &nbsp;
                            <div className="form-check form-check-inline">
                                <input type="radio" id="customRadioInline4" name="customRadioInline3" className="form-check-input" />
                                <label className="form-check-label" htmlFor="customRadioInline4" > No </label>
                            </div>
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Deposit Amount:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="deposit_amount" className="form-control ps-4" placeholder="Enter Deposit Amount" />
                            </div>
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Date of Check:</label>
                        </Col>
                        <Col sm="8">
                            <Flatpickr className="form-control d-block" options={{ altInput: true, time_24hr: false, altFormat: "F j, Y" }} placeholder="MM, DD, YYYY" />
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Date Posted to Log Book:</label>
                        </Col>
                        <Col sm="8">
                            <Flatpickr className="form-control d-block" options={{ altInput: true, time_24hr: false, altFormat: "F j, Y" }} placeholder="MM, DD, YYYY" />
                        </Col>
                    </Row>
                </Col>

                <Col>
                    <h5>Referral Details</h5>
                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Referral Type:</label>
                        </Col>
                        <Col sm="8">
                            <Select className="basic-single" classNamePrefix="select" name="referral_type" isClearable={true} options={referralTypes} placeholder="Select Referral Type"
                            />
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Referral Amount:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <span className="position-absolute" style={{ top: "50%", left: "8px", transform: "translateY(-50%)", color: "#6c757d" }} > $ </span>
                                <input type="text" name="referral_amount" className="form-control ps-4" placeholder="Enter Referral Amount" />
                            </div>
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Referral Agent:</label>
                        </Col>
                        <Col sm="7">
                            <div className="position-relative">
                                <input type="text" name="referral_agent" className="form-control" placeholder="Enter Referral Agent" />
                            </div>
                        </Col>
                        <Col sm="1" className="d-flex align-items-center">
                            <AllButton label="Add" outline={false} width="60px" color="primary" />
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">W9 Form (PDF Only):</label>
                        </Col>
                        <Col sm="6">
                            <div className="position-relative">
                                <input type="file" name="W9_form" className="form-control" placeholder="Enter W9 Form (PDF Only)" />
                            </div>
                        </Col>
                        <Col sm="2" className="d-flex align-items-center">
                            <AllButton label="Upload" outline={false} width="120px" color="primary" />
                        </Col>
                    </Row>

                    <Row className="mb-3">
                        <Col sm="4" className="d-flex align-items-center">
                            <label className="mb-0">Referral Brokerage Name:</label>
                        </Col>
                        <Col sm="8">
                            <div className="position-relative">
                                <input type="text" name="referral_brokerage_name" className="form-control" placeholder="Enter Referral Brokerage Name" />
                            </div>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </>
    );
};

export default CommissionTab;
