import React from "react";
import { WelcomeScreen } from "./src/screens/WelcomeScreen";
import { ThemeProvider } from "./src/contexts/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <WelcomeScreen />
    </ThemeProvider>
  );
};

export default App;
