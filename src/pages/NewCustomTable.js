import React, { useState, useEffect } from "react";
import { Table, Pagination, PaginationItem, PaginationLink, Button, Input } from "reactstrap";
import 'bootstrap/dist/css/bootstrap.min.css';

const NewCustomTable = ({
    columns = [],       // Array of objects: { key: "name", label: "Name", filterable: true }
    data = [],          // Array of row objects
    rowsPerPageOptions = 10,
    singleSelect = true // true: only one row selectable
}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const [filters, setFilters] = useState({});

    const totalPages = Math.ceil(data.length / rowsPerPageOptions);
    const startIndex = (currentPage - 1) * rowsPerPageOptions;
    const currentData = data.slice(startIndex, startIndex + rowsPerPageOptions);

    // Handle row selection
    const handleRowSelect = (id) => {
        if (singleSelect) {
            setSelectedRows([id]);
        } else {
            if (selectedRows.includes(id)) {
                setSelectedRows(selectedRows.filter((row) => row !== id));
            } else {
                setSelectedRows([...selectedRows, id]);
            }
        }
    };

    // Handle select all rows on current page
    const handleSelectAll = () => {
        if (selectAll) {
            setSelectedRows([]);
            setSelectAll(false);
        } else {
            const ids = currentData.map(row => row.id);
            setSelectedRows(singleSelect ? [ids[0]] : ids);
            setSelectAll(true);
        }
    };

    // Handle column filters
    const handleFilterChange = (key, value) => {
        setFilters({ ...filters, [key]: value });
        setCurrentPage(1);
    };

    const filteredData = data.filter(row => {
        return Object.keys(filters).every(key => {
            if (!filters[key]) return true;
            return row[key].toString().toLowerCase().includes(filters[key].toLowerCase());
        });
    });

    const paginatedData = filteredData.slice(startIndex, startIndex + rowsPerPageOptions);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        setSelectAll(false);
        setSelectedRows([]);
    };

    return (
        <div>
            <Table bordered hover>
                <thead>
                    <tr>
                        <th>
                            <Input type="checkbox" checked={selectAll} onChange={handleSelectAll} />
                        </th>
                        {columns.map(col => (
                            <th key={col.key}>
                                {col.label}
                                {col.filterable && (
                                    <Input
                                        size="sm"
                                        placeholder="Filter"
                                        className="mt-1"
                                        value={filters[col.key] || ""}
                                        onChange={(e) => handleFilterChange(col.key, e.target.value)}
                                    />
                                )}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {paginatedData.length ? paginatedData.map(row => (
                        <tr key={row.id}>
                            <td>
                                <Input
                                    type="checkbox"
                                    checked={selectedRows.includes(row.id)}
                                    onChange={() => handleRowSelect(row.id)}
                                />
                            </td>
                            {columns.map(col => (
                                <td key={col.key}>{row[col.key]}</td>
                            ))}
                        </tr>
                    )) : (
                        <tr>
                            <td colSpan={columns.length + 1} className="text-center">No data found</td>
                        </tr>
                    )}
                </tbody>
            </Table>

            <Pagination>
                {[...Array(Math.ceil(filteredData.length / rowsPerPageOptions))].map((_, index) => (
                    <PaginationItem active={currentPage === index + 1} key={index}>
                        <PaginationLink onClick={() => handlePageChange(index + 1)}>
                            {index + 1}
                        </PaginationLink>
                    </PaginationItem>
                ))}
            </Pagination>
        </div>
    );
};

export default NewCustomTable;
