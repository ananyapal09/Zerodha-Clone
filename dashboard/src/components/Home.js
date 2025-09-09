
import React from "react";
import { Routes, Route } from "react-router-dom";
import TopBar from "./TopBar";
import WatchList from "./WatchList";
import Orders from "./Orders";
import Holdings from "./Holdings";
import Summary from "./Summary";
import Positions from "./Positions";
import Funds from "./Funds";
import Apps from "./Apps";

const Home = () => {
  return (
    <>
      <TopBar />
      <div style={{ display: "flex" }}>
        <WatchList />
        <div style={{ padding: "20px", width: "100%" }}>
          <Routes>
            <Route path="/" element={<Summary />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/holdings" element={<Holdings />} />
            <Route path="/positions" element={<Positions />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/apps" element={<Apps />} />
          </Routes>
        </div>
      </div>
    </>
  );
};

export default Home;

