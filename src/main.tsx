import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import App from "./router/routes";

declare global {
  interface Window {
    FormIdentitasWidgetConfig?: {
      noReg: string;
      namaForm: string;
    };
  }
}

function mountFormIdentitasWidget() {
  if (!window.FormIdentitasWidgetConfig) {
    window.FormIdentitasWidgetConfig = {
      noReg: "250101001",
      namaForm: "Formulir Identitas",
    };
  }
  let container = document.getElementById("form-identitas-widget");

  if (!container) {
    container = document.createElement("div");
    container.id = "form-identitas-widget";
    document.body.appendChild(container);
  }

  const WIDGET_INFO = {
    version: "1.0.0",
    ready: true,
  };

  window.dispatchEvent(
    new CustomEvent("NamaWidgetStatus", {
      detail: WIDGET_INFO,
    }),
  );

  const root = ReactDOM.createRoot(container);

  root.render(
    <React.StrictMode>
      <App config={window.FormIdentitasWidgetConfig} />
    </React.StrictMode>,
  );
}

mountFormIdentitasWidget();
