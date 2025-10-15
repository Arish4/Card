import React, { useState } from "react";
import "./App.css";

function StudyCoinCard() {
  const [progress] = useState(75); 
  const name = "Arish";
  const coins = 120;

  function dummy(){
    alert("button dont work");
  }
  return (
    <div className="dashboard-container">
      <div className="studycoin-card">
        
        <div className="user-section">
          <img
            src="https://imgs.search.brave.com/qW4AG69bCx8TSoROyvsBreSeG3rIhRpiOFjpFU7-2xY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMudW5zcGxhc2gu/Y29tL3Bob3RvLTE1/MjI1NTYxODk2Mzkt/YjE1MGVkOWM0MzMw/P2l4bGliPXJiLTQu/MS4wJml4aWQ9TTN3/eE1qQTNmREI4TUh4/elpXRnlZMmg4TWpC/OGZIQmxjbk52Ym1G/OFpXNThNSHg4TUh4/OGZEQT0mZm09anBn/JnE9NjAmdz0zMDAw"
            alt="User Avatar"
            className="avatar"
          />
          <div>
            <h2 className="user-name">Hi, {name} </h2>
            <p className="welcome-text">Welcome back to StudyCoin</p>
          </div>
        </div>

       
        <div className="progress-section">
          <p className="progress-label">Course Progress</p>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: progress + "%" }}
            ></div>
          </div>
          <p className="progress-percent">{progress}% Completed</p>
        </div>

       
        <div className="reward-section">
          <p className="reward-label">Your StudyCoin Balance</p>
          <h1 className="reward-value">{coins} SC</h1>
        </div>

       
        <button className="action-btn" onClick={dummy}>Continue Learning</button>
      </div>
    </div>
  );
}

export default StudyCoinCard;
