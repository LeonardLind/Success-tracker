import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Main from "../components/MainSection";
import BottomSection from "../components/BottomSection";

const DashboardPage = () => {
  return (
    <div className="h-screen flex flex-col bg-[#444141] text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main content area */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-1/4 border-r border-gray-600 p-4">
          <Sidebar />
        </div>

        {/* Right section */}
        <div className="flex-1 grid grid-rows-[2fr_1fr]">
          <Main />
          <BottomSection />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
