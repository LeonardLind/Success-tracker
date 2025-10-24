const Navbar = () => {
  return (
    <nav className="flex items-center justify-between bg-black text-white p-4 border-b border-gray-600">
      <div className="text-xl font-semibold">
        Logo
      </div>

      <div className="text-sm sm:text-base">
        Center 
      </div>

      <div className="space-x-4">
        <button className=" bg-green-500 px-3 py-1 rounded text-sm">
          Button
        </button>
        <span>User</span>
      </div>
    </nav>
  );
};

export default Navbar;
