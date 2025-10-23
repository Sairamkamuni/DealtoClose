import React from "react";
import PropTypes from "prop-types";
import { PencilButton } from "pages/unils/allButton";

const UserTableRow = ({ user }) => {
    return (
        <tr>
            <td>
                <img src={user.avatar || "/images/default-avatar.png"} alt={`${user.name} profile`}
                    style={{ width: "40px", height: "40px", borderRadius: "50%", objectFit: "cover" }}
                    onError={(e) => {
                        e.target.onerror = null;
                        e.target.src =
                            "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png";
                    }}
                />
            </td>
            <td>{user.name}</td>
            <td>{user.phone}</td>
            <td>{user.email}</td>
            <td>{user.title}</td>
            <td>{user.type}</td>
            <td>
                <PencilButton width="36px" onClick={() => console.log("Edit:", user.name)} />
            </td>
        </tr>
    );
};

UserTableRow.propTypes = {
    user: PropTypes.shape({
        avatar: PropTypes.string,
        name: PropTypes.string.isRequired,
        phone: PropTypes.string.isRequired,
        email: PropTypes.string.isRequired,
        title: PropTypes.string.isRequired,
        type: PropTypes.string.isRequired,
    }).isRequired,
};

export default UserTableRow;
