import React, { useState } from "react"
import PropTypes from 'prop-types'
import { connect } from "react-redux"
import { Link, NavLink } from "react-router-dom"
import { showRightSidebarAction, toggleLeftmenu } from "../../store/actions"
import { SolidInboxButton, NotificationButton, CalendarButton, FaPlusButton } from "pages/unils/allButton"
import "./css.css"
// Import menuDropdown
import ProfileMenu from "../CommonForBoth/TopbarDropdown/ProfileMenu"
import Searchbar from "pages/unils/search_bar"

// i18n
import { withTranslation } from "react-i18next"

const Header = props => {
  return (
    <header id="page-topbar">
      <div className="navbar-header bg-primary text-white shadow-sm d-flex align-items-center justify-content-between px-3 py-2">

        {/* Left: Logo and Navigation */}
        <div className="d-flex align-items-center gap-3">
          <Link to="/" className="logo text-white fw-bold fs-4">DTC</Link>
          <nav className="d-flex align-items-center gap-3 font-size-16">
            <NavLink to="/dashboard" className="nav-link text-white" activeClassName="fw-bold text-white">Dashboard</NavLink>
            <NavLink to="/inbox" className="nav-link text-white">Inbox</NavLink>
            <NavLink to="/contacts" className="nav-link text-white">Contacts</NavLink>
            <NavLink to="/pre-deals" className="nav-link text-white">Pre-Deals</NavLink>
            <NavLink to="/deals" className="nav-link text-white">Deals</NavLink>
            <NavLink to="/report" className="nav-link text-white">Report</NavLink>
          </nav>
        </div>

        {/* Center: Search */}
        <Searchbar />
        <div className="d-flex align-items-center gap-3">
          <SolidInboxButton className="btn-white-custom" width="34px" onClick={() => console.log('Button Clicked')} />
          <NotificationButton className="btn-white-custom" width="34px" onClick={() => console.log('Button Clicked')} />
          <CalendarButton className="btn-white-custom" width="34px" onClick={() => console.log('Button Clicked')} />
          <FaPlusButton className="btn-white-custom" width="34px" onClick={() => console.log('Button Clicked')} />
          <ProfileMenu />
        </div>
      </div>
    </header>
  )
}

Header.propTypes = {
  leftMenu: PropTypes.any,
  showRightSidebar: PropTypes.any,
  showRightSidebarAction: PropTypes.func,
  t: PropTypes.any,
  toggleLeftmenu: PropTypes.func
}

const mapStatetoProps = state => {
  const { layoutType, showRightSidebar, leftMenu } = state.Layout
  return { layoutType, showRightSidebar, leftMenu }
}

export default connect(mapStatetoProps, {
  showRightSidebarAction,
  toggleLeftmenu,
})(withTranslation()(Header))
