import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { AnimatedRoutes } from "./components/AnimatedRoutes";
import { SystemProvider } from "./context/SystemContext";

const App = () => {
  return (
    <SystemProvider>
      <Router>
        <AnimatedRoutes />
      </Router>
    </SystemProvider>
  );
};

export default App;
