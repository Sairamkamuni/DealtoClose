import React, { useState } from "react";

const AllTab = ({ note, date }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [tempNote, setTempNote] = useState(note);
    const [finalNote, setFinalNote] = useState(note);

    const handleSave = () => {
        setFinalNote(tempNote);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setTempNote(finalNote);
        setIsEditing(false);
    };

    return (
        <>
            <div className="p-3 rounded mb-3" style={{ border: "1px solid #c0c8d1ff" }} >
                {isEditing ? (
                    <>
                        <textarea className="form-control mb-2" rows={2} value={tempNote} onChange={(e) => setTempNote(e.target.value)} />
                        <div className="d-flex gap-2">
                            <button className="btn btn-primary btn-sm" onClick={handleSave}> Save </button>
                            <button className="btn btn-danger btn-sm" onClick={handleCancel}> Cancel </button>
                        </div>
                    </>
                ) : (
                    <>
                        <h5 className="fw-bold mb-2 text-dark" > <i className="far fa-comment-alt me-2"></i> {finalNote} </h5>
                        <p className="text-muted mb-0 ms-4 text-dark" > {date}
                            <i className="fas fa-pencil-alt ms-3" onClick={() => setIsEditing(true)} style={{ cursor: "pointer" }} ></i>
                        </p>
                    </>
                )}
            </div>

            <div className="p-3 rounded" style={{ border: "1px solid #c0c8d1ff", }} >
                <h5 className="fw-bold mb-1 text-dark"> <i className="far fa-envelope-open me-2"></i> Welcome to our service! </h5>
                <p className="text-muted mb-0 ms-4 text-dark">
                    <span className="me-2">From:</span>support@example.com |
                    <span className="me-2"> To:</span>alice@example.com
                </p>
                <p className="mb-0 ms-4 text-dark" > Dear Alice, thank you for signing up... </p>
                <p className="text-muted mb-0 ms-4 text-dark"> Aug 6, 2025, 5:40 AM </p>
            </div>
        </>
    );
};

export default AllTab;
