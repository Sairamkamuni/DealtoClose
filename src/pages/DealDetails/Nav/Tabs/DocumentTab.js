import React, { useState } from "react";
import { Card, Row, Col, Nav, NavItem, NavLink, TabContent, TabPane, Table, Input, Badge } from "reactstrap";
import classnames from "classnames";
import { dealsDocumentsTabs } from "constants/config";
import Searchbar from "pages/unils/search_bar";
import { folders } from "pages/Z_dummyData/dummyData";
import AllButton, { AddPlusCircleButton, EllipsisVButton, ShareButton, EmailButton, ScissorsButton, DownloadButton, PrintButton, CopyButton, MovetButton, CertificateButton, CancelButton, ArchiveButton } from "pages/unils/allButton";
import AddDocumentModal from "pages/Modals/AddDocumentModal";

const DocumentTab = () => {
    const [docTags, setDocTags] = useState(16)
    const [selectedDocs, setSelectedDocs] = useState({});
    const [docModalOpen, setDocModalOpen] = useState(false);

    const toggleDocs = (tab) => {
        if (docTags !== tab) setDocTags(tab);
    };

    const handleFolderCheckbox = (folderIndex, documents) => {
        setSelectedDocs((prev) => {
            const newSelected = { ...prev };
            const allChecked = documents.every(
                (_, i) => prev[`${folderIndex}-${i}`]
            );

            documents.forEach((_, i) => { newSelected[`${folderIndex}-${i}`] = !allChecked });

            return newSelected;
        });
    };

    const handleDocCheckbox = (folderIndex, docIndex) => {
        setSelectedDocs((prev) => ({
            ...prev,
            [`${folderIndex}-${docIndex}`]: !prev[`${folderIndex}-${docIndex}`],
        }));
    };

    return (
        <>
            <Row>
                <Col md={5} style={{ fontSize: '12px' }}>
                    <div className="d-flex align-items-center">
                        <Nav pills className="navtab-bg mb-0 me-0">
                            {dealsDocumentsTabs.map(tab => (
                                <NavItem key={tab.id} className="border border-light">
                                    <NavLink
                                        style={{ cursor: "pointer" }}
                                        className={classnames({ active: docTags === tab.id })}
                                        onClick={() => toggleDocs(tab.id)}
                                    >
                                        {[16, 17, 18, 19].includes(tab.id) && (
                                            <span className="d-none d-sm-block">{tab.label}</span>
                                        )}
                                    </NavLink>
                                </NavItem>
                            ))}
                        </Nav>
                        <AddPlusCircleButton width="36px" onClick={() => console.log("clicked")} className="ms-2" />

                    </div>
                </Col>

                <Col md={2}></Col>

                <Col md={5}>
                    <div className="d-flex align-items-center justify-content-end">
                        <Searchbar callback={(e) => setSearchText(e)} />
                        <AllButton label="Add Document" color="primary" onClick={(e) => { e.stopPropagation(); setDocModalOpen(true) }} className="ms-2" />
                        <AllButton label="Archived Docs" color="primary" onClick={() => console.log("Click")} className="ms-2" />
                    </div>
                </Col>
            </Row>
            <TabContent activeTab={docTags} className="p-3 text-muted">
                <TabPane tabId={16}>
                    <div >
                        {folders.map((folder, index) => {
                            const allDocsChecked = folder.documents.every((_, i) => selectedDocs[`${index}-${i}`]);

                            // Find the last folder index with selected docs
                            const lastSelectedFolderIndex = folders
                                .map((f, idx) => f.documents.some((_, i) => selectedDocs[`${idx}-${i}`]) ? idx : -1)
                                .filter(idx => idx !== -1)
                                .pop();

                            return (
                                <React.Fragment key={index}>
                                    {/* Insert action buttons above the last selected folder */}
                                    {index === lastSelectedFolderIndex && (
                                        <Row >
                                            <Col>
                                                <Card className="border rounded p-3 d-flex flex-row justify-content-around align-items-center flex-wrap">
                                                    <div className="d-flex flex-wrap gap-2 w-100 justify-content-center text-center">
                                                        <ShareButton label="Send to Review" width={150} onClick={() => console.log("clicked")} className="ms-2" />
                                                        <EmailButton label="Send Sign Request" width={170} onClick={() => console.log("clicked")} className="ms-2" />
                                                        <ScissorsButton label="Split Docs" width={140} onClick={() => console.log("clicked")} className="ms-2" />
                                                        <DownloadButton label="Download" width={140} onClick={() => console.log("clicked")} className="ms-2" />
                                                        <PrintButton label="Print" width={110} onClick={() => window.print()} className="ms-2" />
                                                        <CopyButton label="Copy" width={110} onClick={() => console.log("clicked")} className="ms-2" />
                                                        <MovetButton label="Move" width={110} onClick={() => console.log("clicked")} className="ms-2" />
                                                        <CertificateButton label="Create Auth Cert" width={170} onClick={() => console.log("clicked")} className="ms-2" />
                                                        <CancelButton label="Cancel Sign Request" width={180} onClick={() => console.log("clicked")} className="ms-2" />
                                                        <ArchiveButton label="Archive" width={130} onClick={() => console.log("clicked")} className="ms-2" />
                                                    </div>
                                                </Card>
                                            </Col>
                                        </Row>
                                    )}

                                    <div style={{ fontSize: '12px' }} className="table-responsive">
                                        <Table hover className="align-middle">
                                            <thead className="table-light">
                                                <tr>
                                                    <th style={{ width: "50px", cursor: "pointer" }}>
                                                        <Input
                                                            type="checkbox"
                                                            checked={allDocsChecked}
                                                            onClick={(e) => e.stopPropagation()}
                                                            onChange={() => handleFolderCheckbox(index, folder.documents)}
                                                            className="me-3 mb-2"
                                                        />
                                                    </th>
                                                    <th>File Name</th>
                                                    <th>Added By</th>
                                                    <th>Time & Date</th>
                                                    <th>Signature Status</th>
                                                    <th>Download</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {folders[0].documents.map((doc, index) => {
                                                    const status = (doc.status || "").trim().toLowerCase();
                                                    return (
                                                        <tr key={index}>
                                                            <td>
                                                                <Input
                                                                    type="checkbox"
                                                                    checked={!!selectedDocs[`0-${index}`]}
                                                                    onChange={() => handleDocCheckbox(0, index)}
                                                                />
                                                            </td>
                                                            <td className="text-primary fw-bold">{doc.title}</td>
                                                            <td>{doc.addedBy}</td>
                                                            <td>
                                                                {doc.Date ? (
                                                                    <>
                                                                        {doc.Date}
                                                                        <br />
                                                                        <small>{doc.Time}</small>
                                                                    </>
                                                                ) : (
                                                                    "-"
                                                                )}
                                                            </td>
                                                            <td>
                                                                {doc.status === "Signed" ? (
                                                                    <AllButton label="Signed" color="success" width="160px" borderless={true} onClick={() => console.log("Click")} />
                                                                ) : doc.status === "Request Signature" ? (
                                                                    <AllButton label="Request Signature" color="warning" width="160px" borderless={true} onClick={() => console.log("Click")} />
                                                                ) : doc.status === "Signature Requested" ? (
                                                                    <AllButton label="Request Signature" color="info" width="160px" borderless={true} onClick={() => console.log("Click")} />
                                                                ) : (
                                                                    <Badge color="secondary" pill className="px-3 py-2 border">
                                                                        Unknown
                                                                    </Badge>
                                                                )}
                                                            </td>
                                                            <td>
                                                                <AllButton label="Download" color="primary" borderless={true} outline={false} onClick={() => console.log("Click")} />
                                                            </td>
                                                            <td>
                                                                <EllipsisVButton width={28} color="primary" onClick={() => console.log("Click")} />
                                                            </td>
                                                        </tr>
                                                    );
                                                })}

                                            </tbody>
                                        </Table>
                                    </div>
                                </React.Fragment>
                            );
                        })}
                    </div>
                </TabPane>

                <TabPane tabId={17}>
                    <div className="p-3"><h5>Starred Emails</h5></div>
                </TabPane>

                <TabPane tabId={18}>
                    <div className="p-3"><h5>Trash / Archived Emails</h5><p>No deleted emails yet 🎉</p></div>
                </TabPane>
                <TabPane tabId={19}>
                    <div className="p-3"><h5>Trash / Archived Emails</h5><p>No deleted emails yet 🎉</p></div>
                </TabPane>
            </TabContent>

            <AddDocumentModal isOpen={docModalOpen} toggle={() => setDocModalOpen(!docModalOpen)} />
        </>
    );
};

export default DocumentTab;
