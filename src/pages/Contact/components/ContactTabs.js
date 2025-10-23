import React from "react"
import { Nav, NavItem, NavLink } from "reactstrap"

const ContactTabs = ({ activeTab, setActiveTab }) => {
    const tabs = [
        { id: 1, label: "All" },
        { id: 2, label: "Clients" },
        { id: 3, label: "Collaborators" },
    ]

    return (
        <Nav pills className="navtab-bg me-auto" style={{ background: "#fafbfe", padding: "8px 16px" }}>
            {tabs.map((tab) => (
                <NavItem key={tab.id} className="me-2">
                    <NavLink
                        style={{
                            cursor: "pointer",
                            padding: "12px 32px",
                            backgroundColor: activeTab === tab.id ? "#ffffff" : "#f3f4f6",
                            color: activeTab === tab.id ? "#183bad" : "#b7bac9",
                            border: "none",
                            borderBottom: activeTab === tab.id ? "3px solid #183bad" : "3px solid transparent",
                            borderRadius: 0,
                        }}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </NavLink>
                </NavItem>
            ))}
        </Nav>
    )
}

export default ContactTabs
