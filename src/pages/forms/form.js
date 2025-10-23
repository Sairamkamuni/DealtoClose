/* eslint-disable react/react-in-jsx-scope */
import { Row, Col } from "reactstrap";

const DynamicFormBuilder = ({ config }) => {
    return (
        <>
        {config.map((section, idx) => (
            <Row key={idx}>
            {section.row.map((field, fIdx) => (
                <Col key={fIdx} md={field.col || 12} className={field.className || ""}>
                <div className="mb-2">
                    {field.label && <label>{field.label}</label>}

                    {/* Custom JSX override */}
                    {field.custom ? (
                    field.custom
                    ) : field.component ? (
                    field.component
                    ) : (
                    <input
                        type={field.type || "text"}
                        name={field.name}
                        className="form-control"
                        placeholder={field.placeholder || ""}
                    />
                    )}
                </div>
                </Col>
            ))}
            </Row>
        ))}
        </>
    );
};

export default DynamicFormBuilder;