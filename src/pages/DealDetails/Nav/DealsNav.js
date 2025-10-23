import React from "react";
import { Nav, NavItem, NavLink } from "reactstrap";
import classnames from "classnames";
import { mainDealsTabs } from "constants/config";

const DealsNav = ({ activeTags, toggleTags }) => {
    return (
        <Nav pills className="navtab-bg nav-justified">
            {mainDealsTabs.map((tab) => (
                <NavItem key={tab.id} className="border border-secondary">
                    <NavLink
                        style={{ cursor: "pointer" }}
                        className={classnames({ active: activeTags === tab.id })}
                        onClick={() => toggleTags(tab.id)}
                    >
                        <span className="d-none d-sm-block fw-bold">{tab.label}</span>
                    </NavLink>
                </NavItem>
            ))}
        </Nav>
    );
};

export default DealsNav;
