// src/App.tsx
import { useLocation, Outlet } from "react-router";
import { AnimatePresence, motion } from "framer-motion";

const App = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="min-h-screen w-full bg-[#444141] overflow-hidden"
      >
        <Outlet />
      </motion.div>
    </AnimatePresence>
  );
};

export default App;
