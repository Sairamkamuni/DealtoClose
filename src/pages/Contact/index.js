import React, { useState } from "react";
import { Row, Col, Card, CardBody } from "reactstrap";
import ContactTabs from "./components/ContactTabs";
import ContactTable from "./components/ContactTable";
import ContactModal from "./components/ContactModal";
import "./styles/customCss.css";
import Searchbar from "pages/unils/search_bar";
import { FaPlusButton } from "pages/unils/allButton";
import { allContacts, clientContacts, collaboratorContacts } from "pages/Z_dummyData/dummyData";
import { FilterOptions } from "constants/config";
import { FilterDropdown } from "pages/unils/filterDropdown";

const Contacts = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState(1);
    const [selectedOption, setSelectedOption] = useState("every_one");
    const [selectedContact, setSelectedContact] = useState(null);

    const handleEdit = (contact) => {
        setSelectedContact(contact);
        setModalOpen(true);
    };

    const tableRows =
        activeTab === 1
            ? allContacts
            : activeTab === 2
                ? clientContacts
                : collaboratorContacts;

    return (
        <>
            <Row>
                <Col>
                    <Card>
                        <CardBody>
                            <Row className="mt-5">
                                <Col className="mt-4 ms-2">
                                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 fs-5">
                                        <ContactTabs activeTab={activeTab} setActiveTab={setActiveTab} />
                                        <Searchbar />
                                        <FilterDropdown dropdownFilterOptions={FilterOptions} selectedOption={selectedOption} setSelectedOption={setSelectedOption}
                                            width="140px" />
                                        <FaPlusButton label="Add New" width="120px" outline={false} onClick={() => setModalOpen(true)} />
                                    </div>
                                </Col>
                            </Row>

                            <Row>
                                <Col className="mt-3">
                                    <ContactTable rows={tableRows} callback={{ edit: handleEdit }} />
                                </Col>
                            </Row>
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            {/* Contact Modal */}
            <ContactModal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} contact={selectedContact} />
        </>
    );
};

export default Contacts;
