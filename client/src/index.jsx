import React from "react";
import { createRoot } from "react-dom/client";
import { reportWebVitals, sendToGoogleAnalytics } from "./reportWebVitals";
import App from "./app";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

document.querySelector("[react-cloak]").removeAttribute("react-cloak");
reportWebVitals(sendToGoogleAnalytics, console.debug);
