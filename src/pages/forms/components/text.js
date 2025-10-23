import React, { useState, useEffect} from 'react' 
import { Col } from 'reactstra'

const FormText = ({fields, callback}) => {
    return (
        <Col className={`${col}`}>
            <div className="mb-2">
                <label>Property Address</label>
                <input type="text" name="template" className="form-control" placeholder="Search address from MLS or Google Maps..."
                />
            </div>
        </Col>
    );
}

export default FormText;