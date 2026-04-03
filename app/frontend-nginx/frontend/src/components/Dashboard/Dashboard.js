import React, { useEffect, useState, useRef } from "react";
import Map from "./Map";
import { axiosInstance } from "../../axios.config";
import CountUp, { useCountUp } from "react-countup";
import ApexChart1 from "./ApexChart1";
import ApexChart2 from "./ApexChart2";
import ApexBarChart from "./ApexBarChart";
import PieChart from "./PieChart";
import { GiCorn } from "react-icons/gi";
const defaultMaps = [
  {
    _id: "MH",
    numberOfValue: 24,
  },
  {
    _id: "GJ",
    numberOfValue: 46,
  },
  {
    _id: "TN",
    numberOfValue: 44,
  },
  {
    _id: "KA",
    numberOfValue: 120,
  },
  {
    _id: "PB",
    numberOfValue: 10,
  },
  {
    _id: "TS",
    numberOfValue: 80,
  },
  {
    _id: "WB",
    numberOfValue: 60,
  },
  {
    _id: "OD",
    numberOfValue: 35,
  },
];

const defaultPlants = {
  legends: [
    "Corn_(maize)",
    "Tomato",
    "Potato",
    "Grape",
    "Pepper bell",
    "Strawberry",
    "Apple",
  ],
  data: [2, 5, 4, 1, 7, 1, 4],
};

const defaultDisease = {
  legends: [
    "Apple Black rot",
    "Apple scab",
    "Potato Early blight",
    "Grape Black rot",
    "Tomato Septoria leaf spot",
    "Tomato Target Spot",
    "Corn Common rust",
    "Strawberry Leaf scorch",
    "Pepper_bell Bacterial spot",
  ],
  data: [2, 2, 4, 1, 4, 1, 2, 1, 7],
};

function Dashboard() {
  const [mapData, setMapData] = useState(defaultMaps);
  const [plantData, setPlantData] = useState(defaultPlants);
  const [diseaseData, setDiseaseData] = useState(defaultDisease);

  useEffect(() => {
    let componentMounted = true;

    const getData = async () => {
      const res = await axiosInstance.get("/dashboard");
      const data = res.data;
      if (!data) return;

      componentMounted && setMapData(data.mapData);

      componentMounted && setDiseaseData(data.diseaseData);
      componentMounted && setPlantData(data.plantData);
    };

    getData();

    return () => {
      componentMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen p-6 lg:p-8 text-slate-100">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-400 mb-2">
          Dashboard
        </h1>
        <p className="text-slate-400">Real-time plant health monitoring and analytics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="rounded-2xl p-6 bg-gradient-to-br from-amber-500/10 to-amber-500/5 border border-amber-300/20 shadow-lg hover:border-amber-300/40 transition-all">
          <div className="text-amber-300/70 text-sm font-medium mb-2">Total Visitors</div>
          <div className="text-4xl font-bold text-amber-200 mb-1">
            <CountUp end={527} />
          </div>
          <div className="text-xs text-slate-400">+12% from last month</div>
        </div>

        <div className="rounded-2xl p-6 bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-300/20 shadow-lg hover:border-cyan-300/40 transition-all">
          <div className="text-cyan-300/70 text-sm font-medium mb-2">Total Predictions</div>
          <div className="text-4xl font-bold text-cyan-200 mb-1">
            <CountUp end={261} />
          </div>
          <div className="text-xs text-slate-400">All-time records</div>
        </div>

        <div className="rounded-2xl p-6 bg-gradient-to-br from-orange-500/10 to-orange-500/5 border border-orange-300/20 shadow-lg hover:border-orange-300/40 transition-all">
          <div className="text-orange-300/70 text-sm font-medium mb-2">Top at Risk</div>
          <div className="text-4xl font-bold text-orange-200 mb-1 flex items-center gap-2">
            <GiCorn /> Corn
          </div>
          <div className="text-xs text-slate-400">Most affected today</div>
        </div>

        <div className="rounded-2xl p-6 bg-gradient-to-br from-rose-500/10 to-rose-500/5 border border-rose-300/20 shadow-lg hover:border-rose-300/40 transition-all">
          <div className="text-rose-300/70 text-sm font-medium mb-2">Today's Detections</div>
          <div className="text-4xl font-bold text-rose-200 mb-1">
            <CountUp end={17} />
          </div>
          <div className="text-xs text-slate-400">Active alerts</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Large Chart - Left */}
        <div className="lg:col-span-2 rounded-2xl p-6 border border-amber-200/10 bg-slate-950/70 backdrop-blur-md shadow-xl">
          <h2 className="text-xl font-bold text-amber-100 mb-4">Plant Impact Analysis</h2>
          <ApexBarChart />
        </div>

        {/* Pie Chart - Right */}
        <div className="rounded-2xl p-6 border border-amber-200/10 bg-slate-950/70 backdrop-blur-md shadow-xl">
          <h2 className="text-xl font-bold text-amber-100 mb-4">Distribution</h2>
          <PieChart />
        </div>
      </div>

      {/* Second Row Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="rounded-2xl p-6 border border-amber-200/10 bg-slate-950/70 backdrop-blur-md shadow-xl">
          <h2 className="text-xl font-bold text-amber-100 mb-4">Detection Trends</h2>
          <ApexChart1 />
        </div>

        <div className="rounded-2xl p-6 border border-amber-200/10 bg-slate-950/70 backdrop-blur-md shadow-xl">
          <h2 className="text-xl font-bold text-amber-100 mb-4">Daily Activity</h2>
          <ApexChart2 />
        </div>
      </div>

      {/* Map Section */}
      <div className="rounded-2xl p-6 border border-amber-200/10 bg-slate-950/70 backdrop-blur-md shadow-xl">
        <h2 className="text-xl font-bold text-amber-100 mb-4">Regional Distribution</h2>
        <div className="rounded-xl overflow-hidden">
          <Map mapData={mapData} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
