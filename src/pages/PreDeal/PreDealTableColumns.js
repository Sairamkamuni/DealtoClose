import React from "react";
import { Link } from "react-router-dom";

export const PreDealTableColumns = (callback) => [
    {
        dataField: "property_address",
        text: "Property Address",
        formatter: (cell) => (<Link to="/pre-deal" className="text-primary">{cell || "N/A"}</Link>),
    },
    { dataField: "client_name", text: "Client Name" },
    { dataField: "type", text: "Type" },
    { dataField: "sub_type", text: "Sub-Type" },
    { dataField: "source", text: "Source" },
    { dataField: "tags", text: "Tags" },
    { dataField: "creation_date", text: "Creation Date" },
    { dataField: "created_by", text: "Created By" },
    {
        dataField: "actions",
        text: "",
        isDummyField: true,
        formatter: (_, row) => (
            <Link
                to="#"
                className="btn btn-primary btn-sm edit"
                onClick={(e) => {
                    callback?.edit?.(row);
                }}
                title="Edit"
            >
                <i className="fas fa-pencil-alt" />
            </Link>
        ),
    },
];
