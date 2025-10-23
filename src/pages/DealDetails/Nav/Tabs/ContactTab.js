import React, { useState } from "react";
import { Row, Col, Collapse } from "reactstrap"
import Searchbar from "pages/unils/search_bar";
import { contacts } from "pages/Z_dummyData/dummyData";
import { UserPlusButton, PencilButton } from "pages/unils/allButton";
import NewContactModal from "pages/Modals/ContactModal";

const ContactTab = () => {
    const [modalOpen, setModalOpen] = useState(false)
    const [openGroups, setOpenGroups] = useState(contacts.map((_, i) => i));

    const toggleContactGroup = (index) => {
        if (openGroups.includes(index)) {
            setOpenGroups(openGroups.filter((i) => i !== index));
        } else {
            setOpenGroups([...openGroups, index]);
        }
    };

    return (
        <>
            <div className="mt-2 d-flex align-items-center justify-content-end">
                <Searchbar />
                <UserPlusButton label="Add Contact" className="ms-2" color="primary" onClick={(e) => { e.stopPropagation(); setModalOpen(true) }} />
            </div>

            <Row className="mt-3">
                <Col>
                    <div className="accordion accordion-item" id="accordion">
                        {contacts.map((contact, index) => (
                            <div key={index} className="mb-3">
                                <div className="p-2 d-flex justify-content-between align-items-center bg-primary bg-opacity-10" style={{ cursor: "pointer" }}
                                    onClick={() => toggleContactGroup(index)} >
                                    <h5 className="fw-bold text-dark mb-0"> {contact.contactTitle} </h5>
                                    <i className={`mdi ${openGroups.includes(index) ? "mdi-chevron-up" : "mdi-chevron-down"}`} />
                                </div>

                                <Collapse isOpen={openGroups.includes(index)}>
                                    <div className="p-2">
                                        {contact.contactNames.length > 0 ? (
                                            contact.contactNames.map((c, i) => (
                                                <Row key={i} className="p-2 border-top align-items-center">
                                                    <Col>{c.name}</Col>
                                                    <Col>{c.role}</Col>
                                                    {c.company && <Col>{c.company}</Col>}
                                                    <Col>{c.phone}</Col>
                                                    <Col>{c.email}</Col>
                                                    <Col xs="auto">
                                                        <PencilButton width="30px" borderless onClick={() => console.log("Edit Contact Clicked")} />
                                                    </Col>
                                                </Row>
                                            ))
                                        ) : (
                                            <p className="text-muted p-2 mb-0">No contacts found</p>
                                        )}
                                    </div>
                                </Collapse>

                            </div>
                        ))}
                    </div>
                </Col>
            </Row>

            <NewContactModal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} />
        </>
    );
};

export default ContactTab;
