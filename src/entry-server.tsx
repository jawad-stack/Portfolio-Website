import React from "react";
import ReactDOMServer from "react-dom/server";
import App from "./App.tsx";

export function render(initialPath = "/"): string {
  return ReactDOMServer.renderToString(
    <React.StrictMode>
      <App initialPath={initialPath} />
    </React.StrictMode>
  );
}
