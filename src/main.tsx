import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./style/index.css";

const rootElement = document.getElementById("root")!;
const initialPath =
  typeof window !== "undefined" ? window.location.pathname : "/";
const app = (
  <React.StrictMode>
    <App initialPath={initialPath} />
  </React.StrictMode>
);

if (
  rootElement.hasChildNodes() &&
  rootElement.innerHTML.trim() !== "<!--app-html-->"
) {
  ReactDOM.hydrateRoot(rootElement, app);
} else {
  ReactDOM.createRoot(rootElement).render(app);
}
