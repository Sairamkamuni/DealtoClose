import React from 'react';
import { Col } from 'reactstrap'

const Searchbar = ({ callback }) => {
    return (
        <Col md="4" className="d-flex justify-content-end">
            <div className="position-relative" style={{ width: "100%", maxWidth: "600px" }}>
                <input
                    type="text"
                    className="form-control rounded"
                    placeholder="Search..."
                    aria-label="Search contacts"
                    onChange={(e) => callback(e.target.value)}
                />
                <i
                    className="bx bx-search-alt"
                    style={{
                        position: "absolute",
                        top: "50%",
                        right: "20px",
                        transform: "translateY(-50%)",
                        fontSize: "22px",
                        color: "#aaa"
                    }}
                />
            </div>
        </Col>
    );
}

export default Searchbar;