import React, { useState } from "react";
import { CheckButton, EmailButton, FileSignatureButton, AddFolderButton, HistoryButton, ArchiveButton } from "pages/unils/allButton";
import { Link } from "react-router-dom";
import ComposeEmail from "pages/Inbox/composeEmail";
import AddTeamMember from "../../Modals/AddTeamMember";
import CreateFolder from "../MainButton/CreateFolder";

const MainButtons = () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [teamModalOpen, setTeamModalOpen] = useState(false);
    const [folderModalOpen, setFolderModalOpen] = useState(false);

    return (
        <>
            <div className="mb-3">
                <div className="d-flex justify-content-center gap-2 text-center w-100">
                    <Link to="/deal" style={{ textDecoration: "none" }}>
                        <CheckButton label="Open Executed Deal" width="200px" outline={false} />
                    </Link>
                    <EmailButton label="Compose Email" width="200px" onClick={(e) => { e.stopPropagation(); setModalOpen(true) }} />
                    <FileSignatureButton label="Submit Offer to LA" width="200px" onClick={() => console.log('Button Clicked')} />
                    <AddTeamMember isOpen={teamModalOpen} toggle={() => setTeamModalOpen(!teamModalOpen)} />
                    <AddFolderButton label="Create Folder" width="200px" onClick={(e) => { e.stopPropagation(); setFolderModalOpen(true) }} />
                    <HistoryButton label="Activity Log" width="200px" onClick={() => console.log('Button Clicked')} />
                    <ArchiveButton label="Archive" width="200px" onClick={() => console.log('Button Clicked')} />
                </div>
            </div>

            <ComposeEmail isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} />
            <CreateFolder isOpen={folderModalOpen} toggle={() => setFolderModalOpen(!folderModalOpen)} />
        </>
    )
}

export default MainButtons;
