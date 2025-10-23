import React from "react";
import { Link } from "react-router-dom";

export let ContactTableColumns = (callback = {}) => [
    { dataField: 'contact_name', text: 'Name', formatter: (cell, row) => (<Link to="/contact" className="text-primary" onClick={(e) => { callback?.edit?.(row); }} > {cell} </Link>) },
    { dataField: 'phone', text: 'Phone Number' },
    { dataField: 'email', text: 'Email Address' },
    { dataField: 'type', text: 'Type' },
    { dataField: 'title', text: 'Title' },
    { dataField: 'status', text: 'Status' },
    { dataField: 'source', text: 'Source' },
    { dataField: 'tags', text: 'Tags' },
    { dataField: 'agent', text: 'Agent' },
    {
        dataField: 'actions', text: "", isDummyField: true,
        formatter: (cell, row) => (
            <Link to="#" className="btn btn-primary btn-sm edit"
                onClick={(e) => { callback?.edit?.(row); }} title="Edit" >
                <i className="fas fa-pencil-alt" />
            </Link>
        ),
    }
];
