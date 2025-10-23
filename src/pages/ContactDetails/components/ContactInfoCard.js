import React, { useState } from "react";
import { Card, CardBody } from "reactstrap";

const ContactInfoCard = () => {
    const [showPhoneInput, setShowPhoneInput] = useState(false);
    const [newPhone, setNewPhone] = useState("");
    const [showEmailInput, setShowEmailInput] = useState(false);
    const [newEmail, setNewEmail] = useState("");

    return (
        <Card className="shadow-sm">
            <CardBody>
                <h5 className="text-center mb-4"> Contact Information </h5>

                <p><i className="fas fa-user-alt me-2" /> Alice Smith</p>
                <p><i className="fas fa-shopping-bag me-2" /> Innovate Corp</p>

                {/* Phone Numbers */}
                <div className="d-flex justify-content-between align-items-center mt-2">
                    <h6 className="mb-0 fw-semibold">Phone Numbers</h6>
                    <button className="btn btn-add-sm" onClick={() => setShowPhoneInput(true)}>
                        <i className="fas fa-plus-circle me-1" /> Add
                    </button>
                </div>
                <p><i className="fas fa-phone-alt me-2" /> 123-456-7890</p>

                {showPhoneInput && (
                    <div className="d-flex align-items-center gap-2 mt-2">
                        <input type="text" className="form-control" placeholder="Enter phone number" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} />
                        <button className="btn btn-success btn-sm"
                            onClick={() => { console.log("Phone added:", newPhone); setShowPhoneInput(false); setNewPhone("") }} >
                            <i className="fas fa-check" />
                        </button>
                    </div>
                )}

                {/* Email Addresses */}
                <div className="d-flex justify-content-between align-items-center mt-3">
                    <h6 className="mb-0 fw-semibold">Email Address</h6>
                    <button className="btn btn-add-sm" onClick={() => setShowEmailInput(true)}>
                        <i className="fas fa-plus-circle me-1" /> Add
                    </button>
                </div>
                <p><i className="mdi mdi-email me-2" /> alice@example.com</p>

                {showEmailInput && (
                    <div className="d-flex align-items-center gap-2 mt-2">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email address"
                            value={newEmail}
                            onChange={(e) => setNewEmail(e.target.value)}
                        />
                        <button
                            className="btn btn-success btn-sm"
                            onClick={() => {
                                console.log("Email added:", newEmail);
                                setShowEmailInput(false);
                                setNewEmail("");
                            }}
                        >
                            <i className="fas fa-check" />
                        </button>
                    </div>
                )}
            </CardBody>
        </Card>
    );
};

export default ContactInfoCard;
