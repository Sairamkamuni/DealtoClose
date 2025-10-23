import React from "react";
import AccordionSection from "./AccordionSection";

const DatesInfo = ({ isOpen, toggle }) => (
    <AccordionSection title="Dates" isOpen={isOpen} toggle={toggle}>
        <p><span className="fw-semibold  me-1">Offer Expiry Date:</span> MMM DD, YYYY</p>
        <p><span className="fw-semibold  me-1">Close Date:</span> MMM DD, YYYY</p>
    </AccordionSection>
);

export default DatesInfo;
