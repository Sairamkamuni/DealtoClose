export const dealTabs = [
    { id: 1, label: "Deal Type" },
    { id: 2, label: "Financial Information" },
    { id: 3, label: "Important Due Date's" },
    { id: 4, label: "Contacts" },
    { id: 5, label: "Templates" },
]

export const folderDropdownOption = [
    { id: 1, label: "Open" },
    { id: 2, label: "Rename" },
    { id: 3, label: "Send Sign Request" },
    { id: 4, label: "Cancel Sign Request" },
    { id: 5, label: "Download" },
    { id: 6, label: "Print" },
    { id: 7, label: "Copy To" },
    { id: 8, label: "Move To" },
    { id: 9, label: "Archive" },
]

export const predealStatusFilters = [
    { id: 1, label: "All" },
    { id: 2, label: "Buyer / Tenant" },
    { id: 3, label: "Seller / Landlord" },
]

export const propertyStatus = [
    { value: "Active", label: "Active" },
    { value: "Under Contract", label: "Under Contract" },
];

export const financeTypes = [
    { value: "Cash", label: "Cash" },
    { value: "Conventional", label: "Conventional" },
    { value: "FHA", label: "FHA" },
    { value: "VA", label: "VA" },
    { value: "Other", label: "Other" },
]

export const buyerTypeOptions = [
    { value: "Buyer", label: "Buyer" },
    { value: "Tenant", label: "Tenant" },
    { value: "Both", label: "Both" },
]

// Pre-Deal Tabs
export const dealStatusFilters = [
    { id: 1, label: "All" },
    { id: 2, label: "Pending" },
    { id: 3, label: "Active" },
    { id: 4, label: "Closed" },
    { id: 5, label: "Cancelled" }
]

export const contactRoles = [
    { value: "Listing Agent", label: "Listing Agent" },
    { value: "Buyer Agent", label: "Buyer Agent" },
    { value: "Escrow Agent", label: "Escrow Agent" },
    { value: "Lender", label: "Lender" },
    { value: "Title Company", label: "Title Company" },
    { value: "Inspector", label: "Inspector" },
    { value: "HOA", label: "HOA" },
]

export const preDealTabs = [
    { id: 1, label: "Pre-Deal Type" },
    { id: 2, label: "Property Details" },
    { id: 3, label: "Offer Details" },
    { id: 4, label: "Contact's" },
    { id: 5, label: "Dates" },
    { id: 6, label: "Additional Terms" },
]

export const preDealsFolderHeaderOptions = [
    { value: "rename", label: "Rename" },
    { value: "download", label: "Download" },
    { value: "duplicate_folder", label: "Duplicate Folder" },
    { value: "archive_folder", label: "Archive Folder" },
];

export const preDealsFoldersOptions = [
    { value: "open", label: "Open" },
    { value: "rRename", label: "Rename" },
    { value: "send_sign_request", label: "Send Sign Request" },
    { value: "cancel_sign_request", label: "Cancel Sign Request" },
    { value: "download", label: "Download" },
    { value: "print", label: "Print" },
    { value: "copy", label: "Copy To" },
    { value: "move", label: "Move To" },
    { value: "archive", label: "Archive" },
];

// Deals Tabs
export const mainDealsTabs = [
    { id: 1, label: "Dashboard" },
    { id: 2, label: "Emails" },
    { id: 3, label: "Tasks" },
    { id: 4, label: "Documents" },
    { id: 5, label: "Contact's" },
    { id: 6, label: "Compliances" },
    { id: 7, label: "Commission" },
    { id: 8, label: "Notes" },
];

export const dealsEmailTabs = [
    { id: 9, label: "Inbox" },
    { id: 10, label: "Sent Emails" },
    { id: 11, label: "Archive Emails" },
];

export const dealsTaskTabs = [
    { id: 12, label: "All Task" },
    { id: 13, label: "Template 01" },
    { id: 14, label: "Template 02" },
    { id: 15, label: "Template 03" },
];

export const dealsTasksTemplateOptions = [
    { value: "all_tasks", label: "All Tasks" },
    { value: "pending", label: "Pending" },
    { value: "completed", label: "Completed" },
];

export const dealsDocumentsTabs = [
    { id: 16, label: "Listing Docs" },
    { id: 17, label: "under Contract" },
    { id: 18, label: "Cancelled - Joe" },
    { id: 19, label: "Emailed Docs" },
];

export const ProggressBarLabel = {
    1: "Effective Date",
    2: "1st Initial Deposit",
    3: "Loan & Association Apply",
    4: "Inspection Due",
    5: "Loan Commitment",
    6: "Closing Date",
}

export const complianceTabs = [
    { id: 1, label: "Active Listing" },
    { id: 2, label: "Under Contract" },
    { id: 3, label: "Closing Docs" },
    { id: 4, label: "Cancelled 01" },
    { id: 5, label: "Cancelled 02" },
];

export const complianceOptions = [
    { value: "action1", label: "Action 01" },
    { value: "action2", label: "Action 02" },
    { value: "action3", label: "Action 03" },
    { value: "action4", label: "Action 04" },
];

export const referralTypes = [
    { id: 1, label: "Type 1" },
    { id: 2, label: "Type 2" },
    { id: 3, label: "Type 3" },
    { id: 4, label: "Type 4" },
    { id: 5, label: "Type 5" },
    { id: 6, label: "Type 6" },
    { id: 7, label: "Type 7" },
    { id: 8, label: "Type 8" },
    { id: 9, label: "Type 9" },
    { id: 10, label: "Type 10" },
];

// Contact Modal Form Options
export const TypeOption = [
    { label: "Buyer", value: "Buyer" },
    { label: "Seller", value: "Seller" },
    { label: "Tenant", value: "Tenant" },
    { label: "Landlord", value: "Landlord" },
    { label: "Realtor", value: "Realtor" },
    { label: "Lender", value: "Lender" },
    { label: "Title Company", value: "Title Company" },
    { label: "Escrow Agent", value: "Escrow Agent" },
    { label: "HOA", value: "HOA" },
    { label: "Inspector", value: "Inspector" },
    { label: "Insurance Agent", value: "Insurance Agent" },
]

export const TitleOption = [
    { label: "N/A", value: "N/A" },
    { label: "Listing Agent", value: "Listing Agent" },
    { label: "Listing Agent Managing Broker", value: "Listing Agent Managing Broker" },
    { label: "Listing Agent Transaction Coordinator", value: "Listing Agent Transaction Coordinator" },
    { label: "Listing Agent Assistant", value: "Listing Agent Assistant" },
    { label: "Co-Listing Agent", value: "Co-Listing Agent" },
    { label: "Buyer Agent", value: "Buyer Agent" },
    { label: "Buyer Agent Managing Broker", value: "Buyer Agent Managing Broker" },
    { label: "Buyer Agent Transaction Coordinator", value: "Buyer Agent Transaction Coordinator" },
    { label: "Buyer Agent Assistant", value: "Buyer Agent Assistant" },
    { label: "Co-Buyer Agent", value: "Co-Buyer Agent" },
    { label: "Lender", value: "Lender" },
    { label: "Loan Processor", value: "Loan Processor" },
    { label: "Title Co Manager", value: "Title Co Manager" },
    { label: "Title Co Processor", value: "Title Co Processor" },
    { label: "Title Co Closer", value: "Title Co Closer" },
    { label: "Escrow Agent", value: "Escrow Agent" },
    { label: "Escrow Processor", value: "Escrow Processor" },
    { label: "HOA Manager", value: "HOA Manager" },
    { label: "Inspector", value: "Inspector" },
    { label: "Insurance Agent", value: "Insurance Agent" },
    { label: "Insurance Assistant", value: "Insurance Assistant" },
]

export const StatusOption = [
    { label: "N/A", value: "N/A" },
    { label: "Active", value: "Active" },
    { label: "Under Contract", value: "Under Contract" },
    { label: "Closed", value: "Closed" },
    { label: "Cancelled", value: "Cancelled" },
]

export const SourceOption = [
    { label: "N/A", value: "N/A" },
    { label: "Sphere of Influence", value: "Sphere of Influence" },
    { label: "Personal Referral", value: "Personal Referral" },
    { label: "Office Lead", value: "Office Lead" },
    { label: "Agent Referral", value: "Agent Referral" },
    { label: "Zillow.com", value: "Zillow.com" },
    { label: "Zillow Flex", value: "Zillow Flex" },
    { label: "HomeLight", value: "HomeLight" },
    { label: "Effective Agent", value: "Effective Agent" },
    { label: "Marketing", value: "Marketing" },
    { label: "Facebook", value: "Facebook" },
    { label: "Instagram", value: "Instagram" },
    { label: "OpenHouse", value: "OpenHouse" },
    { label: "Walk-in", value: "Walk-in" },
    { label: "Call-In", value: "Call-In" },
]

export const FamilyMembersOption = [
    { label: "1", value: "1" },
    { label: "2", value: "2" },
    { label: "3", value: "3" },
    { label: "4", value: "4" },
    { label: "5", value: "5" },
]

export const RelationshipTypeOption = [
    { label: "Spouse", value: "Spouse" },
    { label: "Co-Worker", value: "Co-Worker" },
    { label: "Parent", value: "Parent" },
    { label: "Brother", value: "Brother" },
    { label: "Sister", value: "Sister" },
    { label: "Cousin", value: "Cousin" },
    { label: "Uncle", value: "Uncle" },
    { label: "Aunty", value: "Aunty" },
    { label: "Freind", value: "Freind" },
    { label: "Grand-Parent", value: "Grand Parent" },
]

export const FilterOptions = [
    { value: "every_one", label: "EveryOne" },
    { value: "agent_name01", label: "Agent Name 01" },
    { value: "agent_name02", label: "Agent Name 02" },
    { value: "agent_name03", label: "Agent Name 03" },
    { value: "agent_name04", label: "Agent Name 04" },
    { value: "agent_name05", label: "Agent Name 05" },
];

export const PreferencesDateFormat = [
    { value: "MM/DD/YYYY", label: "MM/DD/YYYY" },
    { value: "DD/MM/YYYY", label: "DD/MM/YYYY" },
    { value: "YYYY/MM/DD", label: "YYYY/MM/DD" },
];

export const PreferencesCurrencyFormat = [
    { value: "USD", label: "USD - US Dollar" },
    { value: "GBP", label: "GBP - British Pound" },
    { value: "EUR", label: "EUR - Euro" },
];

export const checklistTemplateOptionsFOR = [
    { value: 1, label: "Buyer" },
    { value: 2, label: "Seller" },
    { value: 3, label: "Landlord" },
    { value: 4, label: "Tenant" },
];

export const checklistTemplateOptionsSTAGE = [
    { value: 1, label: "Pre-Listing" },
    { value: 2, label: "Pre-Offer" },
    { value: 3, label: "Active" },
    { value: 4, label: "Under Contract" },
    { value: 45, label: "Closed" },
];

// Checklist Steps Table Data
export const checklistOptionsTableData = [
    { value: 1, label: "Listing Date" },
    { value: 2, label: "Expiry Date" },
    { value: 3, label: "Effective Date" },
    { value: 4, label: "1st Initial Due Date" },
    { value: 5, label: "Loan Application Due Date" },
    { value: 6, label: "Association Application Due Date" },
    { value: 7, label: "Inspection Period Due Date" },
    { value: 8, label: "2nd Initial Due Date" },
    { value: 9, label: "Loan Commitment Due Date" },
    { value: 10, label: "Closing Date" },
];

export const checklistAssignedTableData = [
    { value: 1, label: "Raj Kamuni (Lead Agent)" },
    { value: 2, label: "Sai Kamuni (Transaction Coordinator)" },
    { value: 3, label: "Usha Kamuni (System Admin)" },
];

export const checklistTimingTableData = [
    { value: 1, label: "Before" },
    { value: 2, label: "After" },
];

// Dashboard Filter Dropdown
export const DashboardOptions = [
    { value: "all_team_members", label: "All Team Members" },
    { value: "alice", label: "Alice" },
    { value: "bob", label: "Bob" },
    { value: "david", label: "David" },
    { value: "eve", label: "Eve" },
];