import React from "react";
import AccordionSection from "./AccordionSection";

const AdditionalInfo = ({ isOpen, toggle }) => (
    <AccordionSection title="Additional" isOpen={isOpen} toggle={toggle}>
        <p className="fw-semibold  me-1" >Linked Pre-Deal or Deal - Title of Deal</p>
        <p>Web Link - 1</p>
        <p>Web Link - 2</p>
    </AccordionSection>
);

export default AdditionalInfo;
