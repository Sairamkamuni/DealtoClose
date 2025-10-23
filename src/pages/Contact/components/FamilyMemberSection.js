import React, { useState } from "react"
import { Row, Col } from "reactstrap"
import Select from "react-select"
import { FamilyMembersOption, RelationshipTypeOption } from "constants/config"

const FamilyMemberSection = () => {
    const [selectedOption, setSelectedOption] = useState(null)

    return (
        <div className="mt-2 p-4 rounded-4 border shadow-sm bg-light">
            <h5 className="mb-3 text-primary fw-semibold">Add Family Member</h5>
            <Row>
                <Col md={6} className="mb-3">
                    <label className="form-label fw-medium">Family Member</label>
                    <Select value={selectedOption} onChange={setSelectedOption} options={FamilyMembersOption} isClearable classNamePrefix="select2-selection" />
                </Col>
                <Col md={6} className="mb-3">
                    <label className="form-label fw-medium">Relation Type</label>
                    <Select value={selectedOption} onChange={setSelectedOption} options={RelationshipTypeOption} isClearable classNamePrefix="select2-selection" />
                </Col>
            </Row>
        </div>
    )
}

export default FamilyMemberSection
