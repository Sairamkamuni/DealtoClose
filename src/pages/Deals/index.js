import React, { useState } from "react";
import MetaTags from "react-meta-tags";
import { Container, Row, Col } from "reactstrap";
import Searchbar from "pages/unils/search_bar";
import MenuTabs from "pages/unils/menuTabs";

import PreDealsModal from "./DealsModal";
import DealsTableTabs from "./DealsTableTabs";
import CountCardBar from "./CountCartBar";
import { FaPlusButton } from "pages/unils/allButton";
import { FilterDropdown } from "pages/unils/filterDropdown"
import { dealStatusFilters, FilterOptions } from "constants/config";
import { All, Buyer, Seller } from "pages/Z_dummyData/dummyData";

const Deals = () => {
    const [modalScroll, setModalScroll] = useState(false)
    const [activeFilterTab, setActiveFilterTab] = useState(0);
    const [selectedOption, setSelectedOption] = useState("every_one");
    const [selectedDeal, setSelectedDeal] = useState(null);

    const togScroll = () => setModalScroll(!modalScroll);

    const handleEdit = (deal) => {
        setSelectedDeal(deal);
        setModalScroll(true);
    };

    return (
        <div className="page-content">
            <MetaTags>
                <title>Deals | {process.env.REACT_APP_TITLE}</title>
            </MetaTags>
            <Container fluid>
                {/* Table with filters */}
                <Row className="d-flex flex-wrap align-items-center justify-content-between fs-5">
                    {/* Tabs */}
                    <Col md={4} className="mb-2">
                        <MenuTabs menus={dealStatusFilters} activeTab={dealStatusFilters[activeFilterTab].id} setActiveTab={setActiveFilterTab} />
                    </Col>

                    {/* Dropdown & Button */}
                    <Col md={8} className="d-flex gap-1 mb-2 justify-content-end">
                        <Searchbar />
                        <FilterDropdown dropdownFilterOptions={FilterOptions} selectedOption={selectedOption} setSelectedOption={setSelectedOption} width="200px" />
                        <FaPlusButton width="200px" label="Add Deal" outline={false} color="primary" onClick={togScroll} />
                    </Col>
                </Row>

                <CountCardBar />

                <DealsTableTabs activeTab={dealStatusFilters[activeFilterTab].id} allRows={All} buyerRows={Buyer} sellerRows={Seller} callback={{ edit: handleEdit }} />

            </Container>

            {/* Modal */}
            <PreDealsModal isOpen={modalScroll} toggle={() => setModalScroll(!modalScroll)} deal={selectedDeal} />
        </div>
    );
};

export default Deals;
