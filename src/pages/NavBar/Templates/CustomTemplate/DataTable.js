import React, { useState } from "react";
import PropTypes from "prop-types";
import { PencilButton } from "pages/unils/allButton";
import Select from "react-select";
import { checklistAssignedTableData, checklistTimingTableData, checklistOptionsTableData } from "constants/config";

const UserTableRow = ({ user, onSelectionChange }) => {
    const [isChecked, setIsChecked] = useState(false);
    const [assignedTo, setAssignedTo] = useState(checklistAssignedTableData[0]);
    const [timing, setTiming] = useState(checklistTimingTableData[0]);
    const [options, setOptions] = useState(checklistOptionsTableData[0]);

    const selectStyles = {
        menuPortal: (base) => ({ ...base, zIndex: 9999 }),
    };

    return (
        <tr className="mt-2">
            <td>
                {user.type}
                <span style={{ cursor: "pointer", marginLeft: "8px" }} onClick={() => setIsChecked((prev) => !prev)} >
                    <i style={{ fontSize: "1.5rem", color: "#243d78" }} className={`mdi ${isChecked ? "mdi mdi-checkbox-marked-outline" : "mdi mdi-email-outline"}`} />
                </span>
            </td>

            <td style={{ width: "25%" }}>
                {user.name}
                <input type="text" defaultValue="Initial Consultation Call" name="template_title" className="form-control" />
            </td>

            <td style={{ width: "30%" }}>
                {user.actionRelativeTo}
                <Select name="assigned_to" isClearable={true} options={checklistAssignedTableData} value={assignedTo}
                    menuPortalTarget={document.body} styles={selectStyles}
                    onChange={(selectedOption) => { setAssignedTo(selectedOption); onSelectionChange && onSelectionChange(selectedOption) }}
                />
            </td>

            <td style={{ width: "15%" }}>
                {user.timing}
                <Select name="timing" isClearable={true} options={checklistTimingTableData} value={timing} menuPortalTarget={document.body} styles={selectStyles}
                    onChange={(selectedOption) => { setTiming(selectedOption); onSelectionChange && onSelectionChange(selectedOption) }}
                />
            </td>

            <td style={{ width: "5%" }}>
                {user.days}
                <input type="number" defaultValue={0} name="template_title" className="form-control" />
            </td>

            <td style={{ width: "30%" }}>
                {user.assignedTo}
                <Select name="options" isClearable={true} options={checklistOptionsTableData} value={options} menuPortalTarget={document.body} styles={selectStyles}
                    onChange={(selectedOption) => { setOptions(selectedOption); onSelectionChange && onSelectionChange(selectedOption) }}
                />
            </td>
            <td>
                <PencilButton width="36px" onClick={() => console.log("Edit:", user.name)} />
            </td>
        </tr>
    );
};

UserTableRow.propTypes = {
    user: PropTypes.shape({
        type: PropTypes.any,
        name: PropTypes.any,
        actionRelativeTo: PropTypes.any,
        timing: PropTypes.any,
        days: PropTypes.any,
        assignedTo: PropTypes.any,
    }).isRequired
};

export default UserTableRow;
