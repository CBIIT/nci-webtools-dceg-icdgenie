import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { reportWebVitals, sendToGoogleAnalytics } from "./reportWebVitals";
import App from "./app";

const root = createRoot(document.getElementById("root"));
// Render synchronously so the page content exists when the browser scrolls
// to a #section in the URL, as it did with ReactDOM.render.
flushSync(() => {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
});

document.querySelector("[react-cloak]").removeAttribute("react-cloak");
reportWebVitals(sendToGoogleAnalytics, console.debug);
