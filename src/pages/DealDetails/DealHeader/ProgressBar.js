import React, { useState } from "react";
import { Row, Col, Progress } from "reactstrap";
import Slider from "react-rangeslider";
import "react-rangeslider/lib/index.css";
import { ProggressBarLabel } from "constants/config";

const ProgressSlider = ({ onChange, value }) => {
    const [internalValue, setInternalValue] = useState(4);

    const currentValue = value ?? internalValue;

    const handleChange = (val) => {
        if (onChange) {
            onChange(val);
        } else {
            setInternalValue(val);
        }
    };

    return (
        <Row>
            <Col>
                {/* <Slider value={currentValue} min={1} max={6} labels={ProggressBarLabel} orientation="horizontal" onChange={handleChange} /> */}
                <div className="animated-progess mb-4 mt-2">
                    <Progress value={(currentValue / 6) * 100} color="primary" />
                </div>
            </Col>
        </Row>
    );
};

export default ProgressSlider;
