import React from "react";
import "./StatusBar.css";
import { imgWifi, imgSignal, imgBattery, imgAlarm } from "../assets";

const StatusBar = () => (
  <div className="status-bar">
    <div className="status-left">
      <span className="time">3:45</span>
      <img className="status-icon" src={imgAlarm} alt="alarm" />
    </div>
    <div className="status-right">
      <img className="status-icon" src={imgWifi} alt="wifi" />
      <img className="status-icon" src={imgSignal} alt="signal" />
      <img className="status-icon battery" src={imgBattery} alt="battery" />
      <span className="battery-text">98%</span>
    </div>
  </div>
);

export default StatusBar;