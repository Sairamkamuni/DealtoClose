import React, { useState } from "react";
import { Row, Col } from "reactstrap";
import PreDealsModal from "pages/PreDeal/PreDealsModal"
import MainButtons from "./PreDealRightSide/MainButtons";
import ContactModal from "../Modals/ContactModal";
import FolderList from "./PreDealRightSide/FolderList";
import ContactList from "./PreDealRightSide/ContactList";
import Tasks from "./PreDealRightSide/Tasks";
import Notes from "./PreDealRightSide/Notes";
import { folders, contacts } from "pages/Z_dummyData/dummyData";

const PreDealRightSide = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [contactModalOpen, setContactModalOpen] = useState(false);
    const [selectedDocs, setSelectedDocs] = useState({});

    return (
        <>
            <Row>
                <Col>
                    {/* Top Action Buttons */}
                    <MainButtons />

                    {/* Folder Section */}
                    <FolderList folders={folders} selectedDocs={selectedDocs} setSelectedDocs={setSelectedDocs} />

                    {/* Contacts Section */}
                    <ContactList contacts={contacts} isOpen={contactModalOpen} toggle={() => setContactModalOpen(!contactModalOpen)} />

                    {/* Tasks Section */}
                    <Tasks />

                    {/* Notes Section */}
                    <Notes />
                </Col>
            </Row>
            <PreDealsModal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} />

            {/* Contact Modal */}
            <ContactModal isOpen={contactModalOpen} toggle={() => setContactModalOpen(!contactModalOpen)} />
        </>

    );
};

export default PreDealRightSide;
