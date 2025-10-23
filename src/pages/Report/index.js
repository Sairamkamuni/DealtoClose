import React from "react";
import { MetaTags } from "react-meta-tags"
import { Container } from "reactstrap";

const Report = () => {

    return (
        <React.Fragment>
            <div className="page-content">
                <MetaTags>
                    <title>Report</title>
                </MetaTags>
                <Container fluid={true}>
                    <h1> This is Report Page</h1>
                </Container>
            </div>
        </React.Fragment>
    )
}

export default Report