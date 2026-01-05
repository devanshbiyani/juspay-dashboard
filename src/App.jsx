import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import LeftPanel from "./components/layout/LeftPanel";
import Dashboard from "./pages/Dashboard/Dashboard";
import RightPanel from "./components/layout/RightPanel";
import { useState } from "react";

function App() {
  // Logic: On Large screens default to open, on small default to closed
  const [isopen, setisopen] = useState(window.innerWidth > 1024);

  return (
    <Router>
        <div className="flex w-full min-h-screen bg-white font-sans text-[#1C1C1C]">
          
          <LeftPanel isopen={isopen} setisopen={setisopen}/>
          
          <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
            <Navbar setisopen={setisopen}/>
            <main className="flex-1 overflow-y-auto bg-white">
               <Routes>
                 <Route path="/" element={<Dashboard />} />
               </Routes>
            </main>
          </div>
          
          <RightPanel />
        </div>
    </Router>
  );
}

export default App;