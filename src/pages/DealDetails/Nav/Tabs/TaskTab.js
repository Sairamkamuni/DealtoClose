import React, { useState } from "react";
import { Row, Col, Nav, NavItem, NavLink, TabContent, TabPane, Table, Input, Dropdown, DropdownToggle, DropdownMenu, DropdownItem } from "reactstrap";
import classnames from "classnames";
import { dealsTaskTabs, dealsTasksTemplateOptions } from "constants/config";
import { DocumentAgentUser, DocumentStatues, dealsTableTasksData } from "pages/Z_dummyData/dummyData";
import { AddPlusCircleButton, ArchiveButton, SideDotsButton, CalendarButton, CheckButton } from "pages/unils/allButton";
import AddTaskModal from "pages/Modals/AddTaskModal";

const TaskTab = () => {
    const [taskTags, setTaskTags] = useState(12)
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState("all_tasks");
    const [tasks, setTasks] = useState(dealsTableTasksData);
    const [modalOpen, setModalOpen] = useState(false);

    const toggleTask = (tab) => {
        if (taskTags !== tab) setTaskTags(tab);
    };

    const handleAssignedChange = (id, value) => {
        setTasks(tasks.map(task => task.id === id ? { ...task, assignedTo: value } : task));
    };

    const handleStatusChange = (id, value) => {
        setTasks(tasks.map(task => task.id === id ? { ...task, status: value } : task));
    };

    const toggle = () => setDropdownOpen((prevState) => !prevState);

    const handleCheckboxChange = (taskId) => {
        setTasks(prevTasks => prevTasks.map(task => task.id === taskId ? { ...task, status: task.status === "Completed" ? "Pending" : "Completed" } : task));
    };

    return (
        <>
            <Row>
                <Col md={4}>
                    <div className="d-flex align-items-center">
                        <Nav pills className="navtab-bg mb-0 me-0">
                            {dealsTaskTabs.map(tab => (
                                <NavItem key={tab.id} className="border border-light">
                                    <NavLink
                                        style={{ cursor: "pointer" }}
                                        className={classnames({ active: taskTags === tab.id })}
                                        onClick={() => toggleTask(tab.id)}
                                    >
                                        {[12, 13, 14, 15].includes(tab.id) && (
                                            <span className="d-none d-sm-block">{tab.label}</span>
                                        )}
                                    </NavLink>
                                </NavItem>
                            ))}
                        </Nav>
                    </div>
                </Col>

                <Col md={3}></Col>

                <Col md={5}>
                    <div className="d-flex align-items-center justify-content-end gap-2">
                        <div className="d-flex align-items-center justify-content-end gap-2">
                            <Dropdown isOpen={dropdownOpen} toggle={toggle} className="custom-dropdown">
                                <DropdownToggle caret style={{
                                    width: "150px", height: "36px", textAlign: "center", backgroundColor: "#243e79",
                                    border: "1px solid #243e79", color: "#243e79"
                                }} >
                                    {dealsTasksTemplateOptions.find((opt) => opt.value === selectedOption)?.label}
                                </DropdownToggle>

                                <DropdownMenu style={{ textAlign: "center" }}>
                                    {dealsTasksTemplateOptions.map((opt) => (
                                        <DropdownItem key={opt.value} onClick={() => setSelectedOption(opt.value)}
                                            style={{
                                                display: "flex", justifyContent: "center", alignItems: "center", gap: "5px",
                                                transition: "all 0.2s ease",
                                            }}
                                            onMouseEnter={(e) => {
                                                e.target.style.backgroundColor = "#243e79";
                                                e.target.style.color = "white";
                                            }}
                                            onMouseLeave={(e) => { e.target.style.backgroundColor = ""; e.target.style.color = ""; }}
                                        >
                                            {selectedOption === opt.value && <CheckButton asIconOnly />}
                                            {opt.label}
                                        </DropdownItem>
                                    ))}
                                </DropdownMenu>
                            </Dropdown>

                            <AddPlusCircleButton label="Add Task" onClick={setModalOpen} className="ms-2" />
                            <AddPlusCircleButton label="Add Template" onClick={() => console.log("Add Template clicked")} className="ms-2" width={160} />
                            <ArchiveButton label="Archive" onClick={() => console.log("Archive clicked")} className="ms-2" />
                        </div>
                    </div>
                </Col>
            </Row>

            <TabContent activeTab={taskTags} className="p-3 text-muted">
                <TabPane tabId={12}>
                    <Table bordered hover responsive>
                        <thead>
                            <tr>
                                <th></th>
                                <th>Task</th>
                                <th>Due Date</th>
                                <th>Assigned To</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.map(task => (
                                <tr key={task.id} style={{ backgroundColor: task.status === "Completed" ? "#f6f9f6" : "white" }}>
                                    <td>
                                        <Input type="checkbox" checked={task.status === "Completed"}
                                            onChange={() => handleCheckboxChange(task.id)} />
                                    </td>
                                    <td style={{ textDecoration: task.status === "Completed" ? "line-through" : "none" }}>
                                        {task.task}
                                    </td>
                                    <td style={{ color: new Date(task.dueDate) < new Date() ? "red" : "black" }}>
                                        <span className="d-flex align-items-center">
                                            <CalendarButton asIconOnly className="me-2 mb-1 text-danger" />
                                            {new Date(task.dueDate).toLocaleDateString("en-US", {
                                                month: "short",
                                                day: "numeric",
                                                year: "numeric",
                                            })}

                                        </span>
                                    </td>
                                    <td>
                                        <Input type="select" value={task.assignedTo}
                                            onChange={(e) => handleAssignedChange(task.id, e.target.value)}
                                        >
                                            {DocumentAgentUser.map(user => <option key={user} value={user}>{user}</option>)}
                                        </Input>
                                    </td>
                                    <td>
                                        <Input type="select" value={task.status}
                                            onChange={(e) => handleStatusChange(task.id, e.target.value)}
                                        >
                                            {DocumentStatues.map(status => <option key={status} value={status}>{status}</option>)}
                                        </Input>
                                    </td>
                                    <td> <SideDotsButton width={28} onClick={() => console.log("Side Dots Button clicked")} /> </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </TabPane>

                <TabPane tabId={13} >
                    <h1>
                        Template 01
                    </h1>
                </TabPane>
                <TabPane tabId={14} >
                    <h1>
                        Template 02
                    </h1>
                </TabPane>
                <TabPane tabId={15} >
                    <h1>
                        Template 03
                    </h1>
                </TabPane>
            </TabContent>

            <AddTaskModal isOpen={modalOpen} toggle={() => setModalOpen(!modalOpen)} formTask={true} />
        </>
    );
};

export default TaskTab;
