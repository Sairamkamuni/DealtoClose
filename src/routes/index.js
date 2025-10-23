import React from "react"
import { Redirect } from "react-router-dom"

// Authentication related pages
import Login from "../pages/Authentication/Login"
import Logout from "../pages/Authentication/Logout"
import Register from "../pages/Authentication/Register"
import ForgetPwd from "../pages/Authentication/ForgetPassword"

// Profile
import UserProfile from "../pages/Authentication/user-profile"

// Dashboard
import Dashboard from "../pages/Dashboard/index"
import Contacts from "pages/Contact"
import ContactDetails from "pages/ContactDetails"
import Report from "pages/Report"
import PreDeals from "pages/PreDeal"
import PreDealsDetails from "pages/PreDealsDetail"
import Deals from "pages/Deals"
import DealDetails from "pages/DealDetails"
import EmailInbox from "pages/Inbox/email-inbox"
import EmailRead from "pages/Inbox/email-read"
import Settings from "pages/NavBar/Settings"
import Templates from "pages/NavBar/Templates"
import TeamSettings from "pages/NavBar/TeamSettings"
import UserHelp from "pages/NavBar/UserHelp"
import CustomTemplate from "pages/NavBar/Templates/CustomTemplate"

const authProtectedRoutes = [
  { path: "/dashboard", component: Dashboard },

  // Header & Navigations
  { path: "/contacts", component: Contacts },
  { path: "/contact", component: ContactDetails },
  { path: "/pre-deals", component: PreDeals },
  { path: "/pre-deal", component: PreDealsDetails },
  { path: "/deals", component: Deals },
  { path: "/deal", component: DealDetails },
  { path: "/report", component: Report },
  { path: "/inbox", component: EmailInbox },
  { path: "/inbox-read", component: EmailRead },
  { path: "/inbox-read", component: EmailRead },
  { path: "/settings", component: Settings },
  { path: "/templates", component: Templates },
  { path: "/team-settings", component: TeamSettings },
  { path: "/user-help", component: UserHelp },
  { path: "/templates/1", component: CustomTemplate },


  // //profile
  { path: "/profile", component: UserProfile },

  // eslint-disable-next-line react/display-name
  { path: "/", exact: true, component: () => <Redirect to="/dashboard" /> },
]

const publicRoutes = [

  { path: "/logout", component: Logout },
  { path: "/login", component: Login },
  { path: "/forgot-password", component: ForgetPwd },
  { path: "/register", component: Register },
]

export { publicRoutes, authProtectedRoutes }
