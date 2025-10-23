import React, { useState } from "react";
import { Row, Col, Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";
import classnames from "classnames";
import Searchbar from "pages/unils/search_bar";
import { dealsEmailTabs } from "constants/config";
import { EmailButton, DownButton, PrintButton } from "pages/unils/allButton";
import MailsList from "pages/Inbox/email-list"
import ComposeEmail from "pages/Inbox/composeEmail";
import { AdvancedSearchDropdown } from "pages/unils/filterDropdown";

const EmailsTab = () => {
    const [emailTags, setEmailTags] = useState(9);
    const [modalOpen, setModalOpen] = useState(false);

    const toggleEmail = (tab) => {
        if (emailTags !== tab) setEmailTags(tab);
    };

    return (
        <>
            <Row>
                <Col md={4}>
                    <div className="d-flex align-items-center">
                        <Nav pills className="navtab-bg mb-0 me-0">
                            {dealsEmailTabs.map((tab) => (
                                <NavItem key={tab.id} className="border border-light">
                                    <NavLink
                                        style={{ cursor: "pointer" }}
                                        className={classnames({ active: emailTags === tab.id })}
                                        onClick={() => toggleEmail(tab.id)}
                                    >
                                        {[9, 10, 11].includes(tab.id) && (
                                            <span className="d-none d-sm-block">{tab.label}</span>
                                        )}
                                    </NavLink>
                                </NavItem>
                            ))}
                        </Nav>
                        <EmailButton label="Compose Email" width="160px" onClick={(e) => { e.stopPropagation(); setModalOpen(true) }} className="ms-2" />
                    </div>
                </Col>

                <Col md={3}></Col>

                <Col md={5}>
                    <div className="d-flex align-items-center justify-content-end gap-2">
                        <Searchbar />
                        <AdvancedSearchDropdown />
                        <PrintButton width="38px" onClick={() => window.print()} />
                    </div>
                </Col>
            </Row>

            <TabContent activeTab={emailTags} className="p-2 text-muted">
                <TabPane tabId={9}>
                    <MailsList />
                </TabPane>

                <TabPane tabId={10}>
                    <div className="p-3">
                        <h5>Starred Emails</h5>
                    </div>
                </TabPane>

                <TabPane tabId={11}>
                    <div className="p-3">
                        <h5>Trash / Archived Emails</h5>
                        <p>No deleted emails yet 🎉</p>
                    </div>
                </TabPane>
            </TabContent>

            <ComposeEmail isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} />
        </>
    );
};

export default EmailsTab;
