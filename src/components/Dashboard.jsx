import React from "react";
import ChartComponent from "./ChartComponent";
import Profile1 from "../assets/profile1.jpg";
import Profile2 from "../assets/profile2.jpg";
import Profile3 from "../assets/profile3.jpg";
import Profile4 from "../assets/profile4.jpg";
import Profile5 from "../assets/profile5.jpg";

const workStats = [
  { label: "Day at work", value: 28 },
  { label: "Rides", value: 427 },
  { label: "Hours", value: 76 },
];

const gridBoxData = [
  {
    title: "Spent this month",
    value: "$682.5",
    icon: "fa-solid fa-calculator",
    iconPosition: "right",
  },
  {
    title: "Earning",
    value: "$350.40",
    icon: "fa-solid fa-chart-simple",
    iconPosition: "left",
  },
  {
    title: "New Client",
    value: "321",
    icon: "fa-solid fa-user-tie",
    iconPosition: "left",
  },
  {
    title: "Activity",
    value: "$540.50",
    icon: "fa-solid fa-chart-line",
    iconPosition: "right",
  },
];

const driverInfoData = [
  {
    icon: "fa-solid fa-bars-progress",
    text: "How to manage time and get good marks for tips",
  },
  {
    icon: "fa-solid fa-clock",
    text: "How to regulate transaction over time",
  },
  {
    icon: "fa-solid fa-money-check-dollar",
    text: "Withdrwing money through an ATM",
  },
];

const transfersData = [
  {
    name: "Shahid Pathan",
    time: "Today 16:36",
    percentage: "2.45%",
    image: Profile1,
  },
  {
    name: "Zayn Ali",
    time: "Yesterday 11:50",
    percentage: "20.25%",
    image: Profile2,
  },
  {
    name: "Mohammad Saifi",
    time: "Today 10:00",
    percentage: "1500%",
    image: Profile3,
  },
  {
    name: "Omar Abbas",
    time: "Today 7:30",
    percentage: "354%",
    image: Profile4,
  },
];

const Dashboard = () => {
  return (
    <div className="dashboard">
      {/* Top Grid Section */}
      <div className="grid-row">
        {/* Left Side - 4 Boxes */}
        <div className="grid-left">
          {/* BOX 1 */}
          {gridBoxData.map((item, index) => (
            <div className="box flex" key={index}>
              {item.iconPosition === "left" && (
                <a href="#" className="box-icon">
                  <i className={item.icon}></i>
                </a>
              )}

              <div className="box content">
                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>

              {item.iconPosition === "right" && (
                <a href="#" className="box-icon">
                  <i className={item.icon}></i>
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Right Side - 1 Box */}
        <div className="grid-right">
          <div className="box">
            <h4>INFORMATION FOR DRIVERS</h4>

            {driverInfoData.map((item, index) => (
              <div className="accordian flex" key={index}>
                <div className="flex gap-half">
                  <a href="#">
                    <i className={item.icon}></i>
                  </a>
                  <p>{item.text}</p>
                </div>
                <a href="#">
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid Section */}
      <div className="grid-row-2">
        <div className="box">
          <div className="mt">
            <h5>This month earning</h5>
            <h1>$682.5</h1>
            <button className="btn">
              <a href="#">
                <i class="fa-solid fa-plus"></i>
              </a>
              2.45%
            </button>
          </div>
          <ChartComponent />
        </div>

        <div className="box">
          <h4 className="text-left mb-1">YOUR TRANSFERS</h4>

          {transfersData.map((item, index) => (
            <div className="accordian flex space-between mt-half" key={index}>
              <div className="flex gap-half">
                <div className="image-container">
                  <img src={item.image} alt={item.name} />
                </div>
                <div>
                  <p className="name">{item.name}</p>
                  <p className="time">{item.time}</p>
                </div>
              </div>
              <button className="btn">
                <a href="#">
                  <i className="fa-solid fa-plus"></i>
                </a>
                {item.percentage}
              </button>
            </div>
          ))}

          <div className="view-container">
            <a href="#" className="view">
              View All &nbsp;
              <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>

        <div className="box">
          {/* Profile Image */}
          <div className="profile-container mx-auto">
            <img src={Profile5} alt="Profile" />
          </div>

          {/* Name and Location */}
          <div className="mt">
            <h3 className="pro-name">Shahid Pathan</h3>
            <p className="pro-city">NEW YORK, USA</p>
          </div>

          {/* Work Status */}
          <div className="flex gap-1 mx-auto counter">
            {workStats.map((curElem, index) => {
              return (
                <div className="mt" key={index}>
                  <p>{curElem.label}</p>
                  <h5>{curElem.value}</h5>
                </div>
              );
            })}
          </div>
          {/* New Section: Contact Info */}
          <div className="mt contact-info">
            <p>shahid@example.com</p>
            <p>+1 234 567 8901</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
