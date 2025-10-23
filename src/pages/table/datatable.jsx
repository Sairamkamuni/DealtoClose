import React, { useEffect, useState } from "react";
import { Button, CardTitle, Col, Row } from "reactstrap";
import "./datatables.scss";

// datatable related plugins
import BootstrapTable from "react-bootstrap-table-next";
import paginationFactory from "react-bootstrap-table2-paginator";
import ToolkitProvider, { CSVExport } from "react-bootstrap-table2-toolkit";

const { ExportCSVButton } = CSVExport;

const Datatables = ({
  showTableOnly = false,
  filename = "",
  isSearch = false,
  placeholder = "Search",
  rowsLength = 0,
  rows = [],
  handleAddButton,
  title,
  columns,
  loading,
  selectField,
  defaultSorted,
  keyField = "id",
  btnTitle = "Add",
  isAdd = false,
  isTableHead = false,
  isDisabled = false,
  fas = false,
  isCheckbox = false,
  is_remote = false,
  ssr = () => { },
}) => {
  const [page, setPage] = useState(1);
  const [sizePerPage, setSizePerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  const [selectedRows, setSelectedRows] = useState([]);

  // Debounce search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 800);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  // Trigger SSR when search term changes
  useEffect(() => {
    if (debouncedSearchTerm !== "") {
      ssr({ page, sizePerPage, searchTerm: debouncedSearchTerm });
    }
  }, [debouncedSearchTerm]);

  // Handle pagination change
  const handleTableChange = (type, { page, sizePerPage }) => {
    setPage(page);
    setSizePerPage(sizePerPage);
    ssr({ page, sizePerPage, searchTerm });
  };

  // Pagination options
  const pageOptions = {
    sizePerPage,
    totalSize: rowsLength,
    page: page || 1,
    hideSizePerPage: false,
    sizePerPageList: [
      { text: "10", value: 10 },
      { text: "25", value: 25 },
      { text: "50", value: 50 },
      { text: "100", value: 100 },
      { text: "All", value: rowsLength },
    ],
  };

  // ✅ Checkbox selection config
  const selectRow = isCheckbox
    ? {
      mode: "checkbox",
      clickToSelect: true,
      bgColor: "#f1f3f5",
      selected: selectedRows,
      onSelect: (row, isSelect) => {
        if (isSelect) {
          setSelectedRows([...selectedRows, row[keyField]]);
        } else {
          setSelectedRows(selectedRows.filter((id) => id !== row[keyField]));
        }
      },
      onSelectAll: (isSelect, rows) => {
        if (isSelect) {
          setSelectedRows(rows.map((r) => r[keyField]));
        } else {
          setSelectedRows([]);
        }
      },
    }
    : undefined;

  return (
    <Row>
      <Col className="col-12">
        {loading ? (
          <div style={{ height: "160px" }}>
            <div id="status" style={{ height: "100vh", width: "auto" }}>
              <div className="spinner-chase">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="chase-dot"></div>
                ))}
              </div>
              <div style={{ margin: "30px auto", textAlign: "center" }}>
                Loading Please Wait...
              </div>
            </div>
          </div>
        ) : (
          <ToolkitProvider
            keyField={keyField}
            data={rows}
            columns={columns}
            search
            exportCSV={{ fileName: filename }}
          >
            {(props) => (
              <div>
                {isTableHead && (
                  <Row className="align-items-center mb-3">
                    <Col sm="7">
                      <CardTitle className="h2 mt-2">{title}</CardTitle>
                    </Col>

                    {selectField}

                    <Col className="d-flex justify-content-end">
                      {isSearch && (
                        <div
                          className="search-box me-2 d-inline-block"
                          style={{ width: "100%" }}
                        >
                          <div className="position-relative">
                            <input
                              className="form-control"
                              placeholder={placeholder}
                              value={searchTerm}
                              onChange={(e) =>
                                setSearchTerm(e.target.value.trim())
                              }
                            />
                            <i className="bx bx-search-alt search-icon" />
                          </div>
                        </div>
                      )}

                      {isAdd && (
                        <Button
                          disabled={isDisabled}
                          color="primary"
                          style={{ width: "160px" }}
                          onClick={handleAddButton}
                        >
                          <i
                            className={`fas ${fas ? fas : "fa-plus"} me-2`}
                          ></i>
                          {btnTitle}
                        </Button>
                      )}
                    </Col>
                  </Row>
                )}

                <div className="mt-3">
                  {rows.length === 0 ? (
                    <div className="text-center">No data available</div>
                  ) : (
                    <BootstrapTable
                      {...props.baseProps}
                      keyField={keyField}
                      responsive
                      bordered
                      striped
                      hover
                      classes="table align-middle table-nowrap"
                      headerWrapperClasses="thead-light"
                      remote={is_remote}
                      sort={defaultSorted}
                      pagination={paginationFactory(pageOptions)}
                      onTableChange={handleTableChange}
                      selectRow={selectRow}
                    />
                  )}
                </div>
              </div>
            )}
          </ToolkitProvider>
        )}
      </Col>
    </Row>
  );
};

export default Datatables;
