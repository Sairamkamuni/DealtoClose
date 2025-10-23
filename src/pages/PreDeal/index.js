import React, { useState } from "react";
import MetaTags from "react-meta-tags";
import { Container, Row, Col } from "reactstrap";
import Searchbar from "pages/unils/search_bar";
import MenuTabs from "pages/unils/menuTabs";
import PreDealsModal from "./PreDealsModal";
import DealsTableTabs from "./DealsTableTabs";

import { predealStatusFilters } from "constants/config";
import AllButton, { AddPlusCircleButton } from "pages/unils/allButton";
import { All, Buyer, Seller } from "pages/Z_dummyData/dummyData";
import ReusableTable from "pages/AGTable";

const PreDeals = () => {
    const [modalScroll, setModalScroll] = useState(false);
    const [activeFilterTab, setActiveFilterTab] = useState(0);
    const [selectedPreDeal, setSelectedPreDeal] = useState(null);

    const handleEdit = (preDeal) => {
        setSelectedPreDeal(preDeal);
        setModalScroll(true);
    };

    const columns = [
        { key: "name", label: "Name" },
        { key: "phone", label: "Phone Number" },
        { key: "email", label: "Email Address" },
        { key: "type", label: "Type" },
        { key: "status", label: "Status" },
    ];

    const data = [
        { name: "Alice Smith", phone: "555-1234", email: "alice@example.com", type: "Buyer", status: "Active" },
        { name: "Bob Johnson", phone: "555-5678", email: "bob@example.com", type: "Seller", status: "Closed" },
        { name: "Carol Williams", phone: "555-8765", email: "carol@example.com", type: "Tenant", status: "Active" },
        { name: "David Brown", phone: "555-4321", email: "david@example.com", type: "Realtor", status: "Pending" },
    ];

    const filters = {
        type: ["Buyer", "Seller", "Tenant", "Realtor", "Lender", "Inspector"],
        status: ["Active", "Closed", "Pending"],
    };




    return (
        <div className="page-content">
            <MetaTags>
                <title>Pre-Deals | {process.env.REACT_APP_TITLE}</title>
            </MetaTags>
            <Container fluid>
                {/* Search + Buttons */}
                <Row className="align-items-center">
                    <Col md={8}>
                        <Searchbar />
                    </Col>
                    <Col md={4}>
                        <div className="d-flex justify-content-end gap-2">
                            <AllButton label="Activity Log" outline={false} width="200px" height="42px" onClick={() => setModalScroll(true)} />
                            <AddPlusCircleButton label="Add Pre-Deal" outline={false} width="200px" height="42px" onClick={() => setModalScroll(true)} />
                        </div>
                    </Col>
                </Row>

                {/* Tabs with table */}
                <Row className="mt-3">
                    <Col className="d-flex justify-content-start">
                        <MenuTabs menus={predealStatusFilters} activeTab={predealStatusFilters[activeFilterTab].id} setActiveTab={setActiveFilterTab} />
                    </Col>
                </Row>
                <Row>
                    <Col>
                        <DealsTableTabs activeTab={predealStatusFilters[activeFilterTab].id} allRows={All} buyerRows={Buyer} sellerRows={Seller} callback={{ edit: handleEdit }} />
                        <div className="p-4">
                            <ReusableTable columns={columns} data={data} filters={filters} />
                        </div>
                    </Col>
                </Row>
            </Container>

            {/* Modal */}
            <PreDealsModal isOpen={modalScroll} toggle={() => setModalScroll(!modalScroll)} preDeal={selectedPreDeal} />
        </div>
    );
};

export default PreDeals;
