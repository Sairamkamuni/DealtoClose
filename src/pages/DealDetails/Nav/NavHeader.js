import React from "react";
import { Card, CardBody, Row, Col, TabContent, TabPane } from "reactstrap";
import DealsNav from "./DealsNav";
import KeyDatesTab from "./Tabs/KeyDatesTab";
import EmailsTab from "./Tabs/EmailsTab";
import TaskTab from "./Tabs/TaskTab";
import DocumentTab from "./Tabs/DocumentTab";
import ContactTab from "./Tabs/ContactTab";
import NoteTab from "./Tabs/NoteTab";
import ComplianceTab from "./Tabs/ComplianceTab";
import CommissionTab from "./Tabs/CommissionTab";

const NavHeader = ({ activeTags, toggleTags }) => {
    return (
        <Row>
            <Col>
                <DealsNav activeTags={activeTags} toggleTags={toggleTags} />
                <Card>
                    <CardBody>
                        {/* Navigation */}

                        {/* Tabs Content */}
                        <TabContent activeTab={activeTags} className=" text-muted">
                            <TabPane tabId={1}>
                                <KeyDatesTab />
                            </TabPane>

                            <TabPane tabId={2}>
                                <EmailsTab />
                            </TabPane>

                            <TabPane tabId={3}>
                                <TaskTab />
                            </TabPane>

                            <TabPane tabId={4}>
                                <DocumentTab />
                            </TabPane>

                            <TabPane tabId={5}>
                                <ContactTab />
                            </TabPane>

                            <TabPane tabId={6}>
                                <ComplianceTab />
                            </TabPane>

                            <TabPane tabId={7}>
                                <CommissionTab />
                            </TabPane>

                            <TabPane tabId={8}>
                                <NoteTab />
                            </TabPane>

                        </TabContent>
                    </CardBody>
                </Card>
            </Col>
        </Row>

    );
};

export default NavHeader;
