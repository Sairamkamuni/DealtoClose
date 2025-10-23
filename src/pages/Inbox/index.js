import React from "react";
import { MetaTags } from "react-meta-tags"
import { Container } from "reactstrap";

const Inbox = () => {

    return (
        <React.Fragment>
            <div className="page-content">
                <MetaTags>
                    <title>Inbox</title>
                </MetaTags>
                <Container fluid={true}>

                    <h1> This is Inbox Page</h1>
                </Container>
            </div>
        </React.Fragment>
    )
}

export default Inbox