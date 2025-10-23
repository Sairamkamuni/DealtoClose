import React, { useState } from "react";
import { Row, Col, Nav, NavItem, NavLink, TabContent, TabPane, Table, Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import classnames from "classnames";
import Searchbar from "pages/unils/search_bar";
import { FaCheck } from "react-icons/fa";
import AllButton, { SideDotsButton } from "pages/unils/allButton";
import { complianceTabs, complianceOptions } from "constants/config";
import { omplianceTabsData } from "pages/Z_dummyData/dummyData"
import AddDocumentModal from "pages/Modals/AddDocumentModal";

const ComplianceTab = () => {
    const [complianceTab, setComplianceTab] = useState(2);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState("action1");
    const [docModalOpen, setDocModalOpen] = useState(false);

    const toggleCompliance = (tab) => {
        if (complianceTab !== tab) setComplianceTab(tab);
    };

    const toggle = () => setDropdownOpen((prev) => !prev);

    return (
        <>
            <Row>
                <Col md={6}>
                    <div className="d-flex align-items-center">
                        <Nav pills className="navtab-bg mb-0 me-0">
                            {complianceTabs.map((comp) => (
                                <NavItem key={comp.id} className="border border-light">
                                    <NavLink
                                        style={{ cursor: "pointer" }}
                                        className={classnames({ active: complianceTab === comp.id })}
                                        onClick={() => toggleCompliance(comp.id)}
                                    >
                                        {comp.label}
                                    </NavLink>
                                </NavItem>
                            ))}
                        </Nav>
                    </div>
                </Col>

                <Col md={6} className="d-flex justify-content-end">
                    <Searchbar />
                    <Dropdown isOpen={dropdownOpen} toggle={toggle} className="ms-3">
                        <DropdownToggle caret style={{ width: "150px", height: "36px", backgroundColor: "#243e79", border: "1px solid #243e79", color: "white" }} >
                            {complianceOptions.find((opt) => opt.value === selectedOption)?.label || "Select Action"}
                        </DropdownToggle>
                        <DropdownMenu>
                            {complianceOptions.map((opt) => (
                                <DropdownItem key={opt.value} onClick={() => setSelectedOption(opt.value)} >
                                    {selectedOption === opt.value && <FaCheck className="me-1" />}
                                    {opt.label}
                                </DropdownItem>
                            ))}
                        </DropdownMenu>
                    </Dropdown>
                </Col>
            </Row>

            <TabContent activeTab={complianceTab} className="mt-3">
                <TabPane tabId={2}>
                    <Table hover responsive bordered>
                        <thead>
                            <tr>
                                <th>View Doc</th>
                                <th>Sr. No.</th>
                                <th>Checklist Name</th>
                                <th>Comments</th>
                                <th>Attach</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {omplianceTabsData.map((item, index) => (
                                <tr key={item.id}>
                                    <td>
                                        <AllButton label="View" outline={false} width="110px" onClick={() => console.log("Button clicked")} />
                                    </td>
                                    <td>{item.id}</td>
                                    <td>{item.checklistName}</td>
                                    <td style={{ backgroundColor: "#f7fbff" }}> {item.comments} </td>
                                    <td>
                                        <AllButton label="Upload" outline={false} onClick={(e) => { e.stopPropagation(); setDocModalOpen(true) }} />
                                    </td>
                                    <td>
                                        <SideDotsButton width="28px" borderless onClick={() => console.log("Button clicked")} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </TabPane>
            </TabContent>

            <AddDocumentModal isOpen={docModalOpen} toggle={() => setDocModalOpen(!docModalOpen)} />
        </>
    );
};

export default ComplianceTab;
