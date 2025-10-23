import React, { useState } from "react";
import { Table, Pagination, PaginationItem, PaginationLink } from "reactstrap";
import { TableFilterDropdown } from "./unils/filterDropdown";

const ReusableTable = ({ columns = [], data = [], filters = {} }) => {
    const [filteredData, setFilteredData] = useState(data);
    const [currentPage, setCurrentPage] = useState(1);
    const perPage = 5;

    const handleFilterApply = (key, selected) => {
        if (selected.length === 0) {
            setFilteredData(data);
            return;
        }
        const filtered = data.filter((row) => selected.includes(row[key]));
        setFilteredData(filtered);
        setCurrentPage(1);
    };

    const totalPages = Math.ceil(filteredData.length / perPage);
    const paginatedData = filteredData.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );

    return (
        <>
            <div className="table-responsive">
                <Table hover striped bordered>
                    <thead>
                        <tr>
                            {columns.map((col) => (
                                <th key={col.key} className="align-middle">
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span>{col.label}</span>
                                        {filters[col.key] && (
                                            <TableFilterDropdown
                                                label={`Filter ${col.label}`}
                                                options={filters[col.key]}
                                                onApply={(selected) =>
                                                    handleFilterApply(col.key, selected)
                                                }
                                            />
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {paginatedData.length > 0 ? (
                            paginatedData.map((row, i) => (
                                <tr key={i}>
                                    {columns.map((col) => (
                                        <td key={col.key}>{row[col.key] || "N/A"}</td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="text-center">
                                    No data available
                                </td>
                            </tr>
                        )}
                    </tbody>
                </Table>
            </div>

            <Pagination className="justify-content-end">
                {[...Array(totalPages)].map((_, i) => (
                    <PaginationItem
                        key={i}
                        active={i + 1 === currentPage}
                        onClick={() => setCurrentPage(i + 1)}
                    >
                        <PaginationLink>{i + 1}</PaginationLink>
                    </PaginationItem>
                ))}
            </Pagination>
        </>
    );
};

export default ReusableTable;
