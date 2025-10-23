import React from "react";
import AccordionSection from "./AccordionSection";

const OfferDetails = ({ isOpen, toggle }) => (
    <AccordionSection title="Offer Details" isOpen={isOpen} toggle={toggle}>
        <p><span className="fw-semibold  me-1">Purchase Price:</span> $1,000,000</p>
        <p><span className="fw-semibold  me-1">1st Deposit:</span> $5,000.00</p>
        <p><span className="fw-semibold  me-1">1st Deposit Due in:</span> 03 Days</p>
        <p><span className="fw-semibold  me-1">2nd Deposit:</span> $15,000.00</p>
        <p><span className="fw-semibold  me-1">2nd Deposit Due in:</span> 10 Days</p>
        <p><span className="fw-semibold  me-1">Loan to Value:</span> 80 % | $800,000</p>
        <p><span className="fw-semibold  me-1">Balance to Close:</span> $25,026.52</p>
        <p><span className="fw-semibold  me-1">Loan Commitment Period:</span> 10 Days</p>
        <p><span className="fw-semibold  me-1">Inspection Period:</span> 10 Days</p>
        <p><span className="fw-semibold  me-1">Compensation To Buyer‘s Broker:</span> 3 % | $30,000</p>
    </AccordionSection>
);

export default OfferDetails;
