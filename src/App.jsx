import { BrowserRouter as Router } from "react-router-dom";
import { AnimatedRoutes } from "./components/AnimatedRoutes";
import { BootScreen } from "./components/BootScreen";
import { SystemProvider } from "./context/SystemContext";
import { ControllerNavigation } from "./input/ControllerNavigation";
import { ErrorBoundary } from "./Pages/ErrorScreen";

const App = () => (
  <SystemProvider>
    <Router>
      <ErrorBoundary>
        <ControllerNavigation />
        <AnimatedRoutes />
      </ErrorBoundary>
      <BootScreen />
    </Router>
  </SystemProvider>
);

export default App;
