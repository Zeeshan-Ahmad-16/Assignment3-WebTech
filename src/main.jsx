import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App.jsx";
import { UsersProvider } from "./context/UsersContext.jsx";
import "./styles/variables.css";
import "./styles/global.css";
import "./styles/dashboard.css";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <UsersProvider>
        <App />
      </UsersProvider>
    </BrowserRouter>
  </StrictMode>,
);
