import React from "react";
import "./MomentCard.css";

const MomentCard = ({
  title,
  imageUrl,
  videoUrl,
  tag,
  startTime,
  tagline,
  resumeTime,
}) => {
  return (
    <div className="moment-card">
      <div className="image-container">
        {videoUrl ? (
          <video
            src={videoUrl}
            autoPlay
            muted
            loop
            className="preview-video"
          />
        ) : (
          <img src={imageUrl} alt={title} />
        )}
        <div className="gradient" />
        {tag && <div className="tag-label">{tag}</div>}
        <div className="controls">
          <span className="icon">✂️</span>
          <span className="icon">ℹ️</span>
          <span className="icon">🔗</span>
        </div>
        <div className="info-overlay">
          <span className="movie-title">{title}</span>
          {startTime && (
            <span className="start-time">Start at {startTime}</span>
          )}
          {tagline && <span className="tagline">{tagline}</span>}
        </div>
      </div>
      <div className="actions">
        {resumeTime && (
          <button className="btn resume">Resume from {resumeTime}</button>
        )}
        <button className="btn full">Start Full Movie</button>
      </div>
    </div>
  );
};

export default MomentCard;
