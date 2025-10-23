import React, { useState } from "react";
import { Row, Col } from "reactstrap";
import { EmailButton, AddFolderButton, RegStickyNoteButton, HistoryButton } from "pages/unils/allButton";
import ComposeEmail from "pages/Inbox/composeEmail";
import AddTeamMember from "pages/Modals/AddTeamMember";
import AddDocumentModal from "pages/Modals/AddDocumentModal";

const CenterButtons = ({ onAddNote }) => {
    const [modalOpen, setModalOpen] = useState(false);
    const [docModalOpen, setDocModalOpen] = useState(false);
    const [teamModalOpen, setTeamModalOpen] = useState(false);


    return (
        <>
            <Row className="mb-2">
                <Col md={6}>
                    <p className="text-start text-black" style={{ cursor: "pointer" }} > FileIDTeamName@DealToClose.App </p>
                </Col>
                <Col md={6}>
                    <div className="d-flex flex-wrap gap-2 w-100 justify-content-center text-center">
                        <EmailButton label="Compose Email" width="160px" onClick={(e) => { e.stopPropagation(); setModalOpen(true) }} />
                        <AddFolderButton label="Add Document" width={160} color="primary" onClick={(e) => { e.stopPropagation(); setDocModalOpen(true) }} />
                        <AddTeamMember isOpen={teamModalOpen} toggle={() => setTeamModalOpen(!teamModalOpen)} style={{ marginTop: "2px" }} />
                        <RegStickyNoteButton label="Add Note" width={160} color="primary" onClick={onAddNote} />
                        <HistoryButton label="Activity Log" width={160} color="primary" onClick={() => console.log("Button Click")} />
                    </div>
                </Col>
            </Row>

            <ComposeEmail isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} />
            <AddDocumentModal isOpen={docModalOpen} toggle={() => setDocModalOpen(!docModalOpen)} />
        </>
    );
};

export default CenterButtons;
