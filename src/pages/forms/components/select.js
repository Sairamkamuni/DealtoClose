import React, { useState, useEffect} from 'react' 
import { Col } from 'reactstra'
import Select, { components } from "react-select"
import AsyncSelect from 'react-select/async';

const FormSelect = ({fields, callback, isAdd = fasle}) => {
    const [options, setOptions] = useState([]);

    const CustomMenuList = (props) => {
        return (
            <components.MenuList {...props}>
                {props.children}
                {/* Footer */}
                <div className="mt-2" style={{ width: '100%' }}>
                    <button
                        type="button"
                        className="btn btn-primary w-100 text-center"
                        onClick={(e) => {
                            e.stopPropagation();
                            console.log("Button inside formatCreateLabel clicked!");
                        }}
                        style={{
                            cursor: 'pointer'
                        }}
                    >
                        + Add New
                    </button>
                </div>
            </components.MenuList>
        );
    };

    return (
        <Col className={`${col}`}>
            <div className="mb-2">
                <label>Property Address</label>

                {
                    isAdd ? 
                    <AsyncSelect
                        loadOptions={loadOptions}
                        defaultOptions
                        isClearable={true}
                        onChange={(e) => {
                            console.log(e)
                        }}
                        components={{ MenuList: CustomMenuList }}
                        placeholder="Select an option"
                    />:
                    <Select
                        id="propertystatus"
                        isClearable={true}
                        className="basic-single"
                        classNamePrefix="select"
                        options={options}
                        placeholder="Select Status"
                    />
                }
            </div>
        </Col>
    );
}

export default FormSelect;