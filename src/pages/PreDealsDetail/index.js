import React, { useState } from "react";
import MetaTags from "react-meta-tags";
import { Container, Row, Col } from "reactstrap";
import PreDealsHeader from "./PreDealsHeader/PreDealsHeader";
import PreDealLeftSide from "./PreDealLeftSide";
import PreDealRightSide from "./PreDealRightSide";
import PreDealsModal from "pages/PreDeal/PreDealsModal"
import "./Style.css";

const PreDealsDetails = () => {
    const [modalOpen, setModalOpen] = useState(false);

    return (
        <div className="page-content">
            <MetaTags>
                <title>Pre-Deals Details | {process.env.REACT_APP_TITLE}</title>
            </MetaTags>

            <Container fluid>
                {/* 🔹 Top Navigation */}
                <PreDealsHeader />

                <Row className="predeals-row">
                    {/* 🔹 Left Sidebar */}
                    <Col md={3} className="predeals-left">
                        <PreDealLeftSide setModalOpen={setModalOpen} />
                    </Col>

                    {/* 🔹 Right Content */}
                    <Col md={9} className="predeals-right">
                        <PreDealRightSide />
                    </Col>
                </Row>


                {/* 🔹 Modal */}
                <PreDealsModal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} />
            </Container>
        </div>
    );
};

export default PreDealsDetails;
