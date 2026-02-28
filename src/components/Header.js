import React from "react";
import "./Header.css";
import { imgBack, imgDownload, imgSearch } from "../assets";

const Header = () => {
  return (
    <div className="header">
      <div className="left">
        <img className="back" src={imgBack} alt="back" />
        <span className="netflix-logo">N</span>
        <span className="title">Moments</span>
      </div>
      <div className="right">
        <img className="icon" src={imgDownload} alt="download" />
        <img className="icon" src={imgSearch} alt="search" />
      </div>
    </div>
  );
};

export default Header;
