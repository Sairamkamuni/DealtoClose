import React from "react";
import { Collapse } from "reactstrap";
import classnames from "classnames";

const AccordionSection = ({ title, isOpen, toggle, children }) => {
    return (
        <div className="accordion">
            <h2 className="accordion-header">
                <button
                    className={classnames(
                        "accordion-button",
                        "fw-medium",
                        "no-bg-accordion",
                        { collapsed: !isOpen }
                    )}
                    type="button"
                    onClick={toggle}
                    style={{
                        padding: "0px",
                        fontWeight: "550",
                        cursor: "pointer",
                        color: "#000000",
                        fontSize: "18px",
                        marginBottom: "15px",
                        marginTop: "15px",
                    }}
                >
                    {title}
                </button>
            </h2>

            <Collapse isOpen={isOpen} className="accordion-collapse">
                <div className="text-black">{children}</div>
            </Collapse>
        </div>
    );
};

export default AccordionSection;
