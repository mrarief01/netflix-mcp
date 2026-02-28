import React from "react";
import "./BottomNav.css";
import {
  imgHome,
  imgGameControllerOutline,
  imgNewsHot,
  imgProfilePlaceholder,
} from "../assets";

const BottomNav = () => {
  return (
    <div className="bottom-nav">
      <div className="nav-item active">
        <img className="icon" src={imgHome} alt="home" />
        <span className="label">Home</span>
      </div>
      <div className="nav-item">
        <img className="icon" src={imgGameControllerOutline} alt="games" />
        <span className="label">Games</span>
      </div>
      <div className="nav-item">
        <img className="icon" src={imgNewsHot} alt="new & hot" />
        <span className="label">New & Hot</span>
      </div>
      <div className="nav-item">
        <img
          className="icon profile"
          src={imgProfilePlaceholder}
          alt="profile"
        />
        <span className="label">My Netflix</span>
      </div>
    </div>
  );
};

export default BottomNav;
