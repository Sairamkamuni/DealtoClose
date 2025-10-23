import React, { useEffect, useState } from "react"
import MetaTags from 'react-meta-tags';
import { Container, Row, Col, Card, CardBody } from "reactstrap"
import CountCardBar from "./CountCartBar";
import MyDataTable from "./Table";
const Dashboard = () => {


  return (
    <React.Fragment>
      <div className="page-content">
        <MetaTags>
          <title>Dashboard | {process.env.REACT_APP_TITLE}</title>
        </MetaTags>
        <Container fluid>
          <Row>
            <CountCardBar />
          </Row>

          <Row>
            <Col>
              <Card className="p-3">
                <div className="mt-4">
                  <h3 className="mb-0 fw-bold">Products Table</h3>
                  <MyDataTable />
                </div>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </React.Fragment>
  )
}

export default Dashboard;
