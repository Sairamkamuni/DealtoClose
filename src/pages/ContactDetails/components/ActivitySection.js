import React, { useState } from "react";
import { Card, CardBody, TabContent, TabPane } from "reactstrap";
import TabsNav from "./TabsNav";
import AllButton from "pages/unils/allButton";

import AllTab from "./Tabs/AllTab";
import NotesTab from "./Tabs/NotesTab";
import EmailTab from "./Tabs/EmailTab";

const ActivitySection = () => {
    const [activeTab, setActiveTab] = useState(1);

    const toggleTab = (tab) => {
        if (activeTab !== tab) setActiveTab(tab);
    };

    return (
        <Card className="shadow-sm">
            <CardBody>
                <h3 className="fw-bold mb-4 text-dark">Activity</h3>

                {/* Tabs */}
                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 fs-5">
                    <TabsNav activeTab={activeTab} toggleTab={toggleTab} />
                </div>

                {/* Tab Content */}
                <TabContent activeTab={activeTab} className="mt-4">
                    {/* All */}
                    <div className="mb-3">
                        <textarea rows="4" className="form-control" placeholder="Write your note here..." style={{ borderRadius: "8px" }} />
                        <AllButton width="140px" outline={false} label="Add Note" className="mt-3" />
                    </div>
                    <hr />
                    <h6 className="fw-semibold mb-3">History</h6>

                    <TabPane tabId={1}>
                        <AllTab note="Initial meeting with Alice." date="Aug 6, 2025, 5:40 AM" />
                    </TabPane>

                    <TabPane tabId={2}>
                        <NotesTab />
                    </TabPane>

                    <TabPane tabId={3}>
                        <EmailTab />
                    </TabPane>
                </TabContent>
            </CardBody>
        </Card>
    );
};

export default ActivitySection;
