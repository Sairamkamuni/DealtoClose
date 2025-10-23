import React from "react";
import PropTypes from "prop-types";
import { EyeButton } from "pages/unils/allButton";
import { Link } from "react-router-dom";

const UserTableRow = ({ user }) => {
    return (
        <tr>
            <td>
                <Link to="/templates/1" className="text-decoration-none text-dark">
                    {user.templateTitle}
                </Link>
            </td>
            <td>{user.templateFor}</td>
            <td>{user.templateStage}</td>
            <td>{user.dateAdded}</td>
            <td>
                <EyeButton width="120px" label="View/Edit" to="/templates/1" onClick={() => console.log("Button Clicked")} />
            </td>
        </tr>
    );
};

UserTableRow.propTypes = {
    user: PropTypes.shape({
        templateTitle: PropTypes.string.isRequired,
        templateFor: PropTypes.string.isRequired,
        templateStage: PropTypes.string.isRequired,
        dateAdded: PropTypes.string.isRequired,
    }).isRequired,
};

export default UserTableRow;
