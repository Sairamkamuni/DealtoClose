import React, { useState } from "react";
import MetaTags from "react-meta-tags";
import { Container } from "reactstrap";
import Header from "./DealHeader/Header";
import CenterButtons from "./DealHeader/CenterButtons";
import NavHeader from "./Nav/NavHeader";

const DealDetails = () => {
    const [activeTags, setActiveTags] = useState(1);

    const toggleTags = (tab) => {
        if (activeTags !== tab) setActiveTags(tab);
    };

    return (
        <div className="page-content">
            <MetaTags>
                <title>Deals Details | {process.env.REACT_APP_TITLE}</title>
            </MetaTags>

            <Container fluid>
                <Header />

                <CenterButtons onAddNote={() => toggleTags(8)} />

                <NavHeader activeTags={activeTags} toggleTags={toggleTags} />
            </Container>
        </div>
    );
};

export default DealDetails;
