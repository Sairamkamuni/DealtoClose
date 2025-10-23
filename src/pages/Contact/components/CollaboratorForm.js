import React, { useState } from "react"
import { Row, Col } from "reactstrap"
import Select from "react-select"
import Flatpickr from "react-flatpickr"
import CreatableSelect from "react-select/creatable"
import FamilyMemberSection from "./FamilyMemberSection"
import { TitleOption, TypeOption, SourceOption, RelationshipTypeOption } from "constants/config"
import AllButton from "pages/unils/allButton"

const CollaboratorForm = ({ toggle }) => {
    const [selectedOption, setSelectedOption] = useState(null)

    return (
        <form>
            <Row>
                <Col>
                    <div className="mb-2">
                        <label>First Name</label>
                        <input type="text" className="form-control" placeholder="Enter First Name" />
                    </div>
                </Col>
                <Col>
                    <div className="mb-2">
                        <label>Last Name</label>
                        <input type="text" className="form-control" placeholder="Enter Last Name" />
                    </div>
                </Col>
            </Row>

            <Row className="mt-2">
                <Col>
                    <div className="mb-2">
                        <label>Company Name</label>
                        <input type="text" className="form-control" placeholder="Enter Company Name" />
                    </div>
                </Col>
            </Row>

            <Row className="mt-2">
                <Col>
                    <div className="mb-2">
                        <label>Phone Number</label>
                        <input type="text" className="form-control" placeholder="Enter Phone Number" />
                    </div>
                </Col>
                <Col>
                    <div className="mb-2">
                        <label>Email Address</label>
                        <input type="text" className="form-control" placeholder="Enter Email Address" />
                    </div>
                </Col>
            </Row>

            <Row className="mt-2">
                <Col>
                    <div className="mb-2">
                        <label>Title</label>
                        <Select value={selectedOption} onChange={setSelectedOption} options={TitleOption} isClearable={true} classNamePrefix="select2-selection" />
                    </div>
                </Col>
            </Row>

            <Row className="mt-2">
                <Col>
                    <div className="mb-2">
                        <label>Type</label>
                        <Select value={selectedOption} onChange={setSelectedOption} options={TypeOption} isClearable={true} classNamePrefix="select2-selection" />
                    </div>
                </Col>
            </Row>

            <Row className="mt-2">
                <Col>
                    <div className="mb-2">
                        <label>Date Of Birth</label>
                        <Flatpickr className="form-control d-block" options={{ altInput: true, altFormat: "F j, Y" }} placeholder="MM, DD, YYYY" />
                    </div>
                </Col>
                <Col>
                    <div className="mb-2">
                        <label>Home Anniversary Date</label>
                        <Flatpickr className="form-control d-block" options={{ altInput: true, altFormat: "F j, Y" }} placeholder="MM, DD, YYYY" />
                    </div>
                </Col>
            </Row>

            <Row className="mt-2">
                <Col>
                    <div className="mb-2">
                        <label>Source</label>
                        <CreatableSelect isClearable={true} options={SourceOption} classNamePrefix="select2-selection" />
                    </div>
                </Col>
            </Row>

            <Row className="mt-2">
                <Col>
                    <div className="mb-2">
                        <label>Tags</label>
                        <CreatableSelect isMulti={true} isClearable={true} classNamePrefix="select2-selection" />
                    </div>
                </Col>
            </Row>

            <FamilyMemberSection />

            <Row className="mt-2">
                <Col>
                    <div className="mb-2">
                        <label>Agent Name</label>
                        <Select value={selectedOption} onChange={setSelectedOption} options={RelationshipTypeOption} isClearable={true} classNamePrefix="select2-selection" />
                    </div>
                </Col>
            </Row>

            <Row>
                <Col>
                    <div className="modal-footer mt-2">
                        <AllButton onClick={toggle} label="Close" color="danger" width="110px" outline={false} />
                        <AllButton label="Save Contact" width="130px" outline={false} />
                    </div>
                </Col>
            </Row>
        </form>
    )
}

export default CollaboratorForm
