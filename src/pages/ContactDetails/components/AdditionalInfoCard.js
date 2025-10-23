import React, { useState } from "react";
import { Card, CardBody } from "reactstrap";

const AdditionalInfoCard = () => {
    const [showFamily, setShowFamily] = useState(false);
    const [newFamily, setNewFamily] = useState("");

    return (
        <Card className="shadow-sm">
            <CardBody>
                <h5 className="text-center mb-4"> Additional Information </h5>

                <p><i className="fas fa-user-alt me-2" /> Agent: Alice Smith</p>
                <p><i className="fas fa-globe me-2" /> Source: Zillow.com</p>
                <p><i className="fas fa-birthday-cake me-2" /> DOB: June 15th, 1990</p>

                {/* Tags */}
                <div className="mt-4">
                    <div className="d-flex justify-content-between align-items-center">
                        <h6 className="mb-0 fw-semibold">Tags</h6>
                        <button className="btn btn-add-sm">
                            <i className="fas fa-plus-circle me-1" /> Add
                        </button>
                    </div>
                    <div className="d-flex flex-wrap gap-2 mt-1">
                        <span className="badge rounded-pill bg-light text-dark px-3 py-2 d-flex align-items-center">
                            VIP <i className="fas fa-times ms-2" style={{ cursor: "pointer" }}></i>
                        </span>
                    </div>
                </div>

                {/* Family Members */}
                <div className="d-flex justify-content-between align-items-center mt-3">
                    <h6 className="mb-0 fw-semibold">Family Members</h6>
                    <button className="btn btn-add-sm" onClick={() => setShowFamily(true)}>
                        <i className="fas fa-plus-circle me-1" /> Add
                    </button>
                </div>
                <p><i className="fas fa-user-friends me-2" /> Robert Smith (Spouse)</p>

                {showFamily && (
                    <div className="d-flex align-items-center gap-2 mt-2">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter family member"
                            value={newFamily}
                            onChange={(e) => setNewFamily(e.target.value)}
                        />
                        <button
                            className="btn btn-success btn-sm"
                            onClick={() => {
                                console.log("Family added:", newFamily);
                                setShowFamily(false);
                                setNewFamily("");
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

export default AdditionalInfoCard;
