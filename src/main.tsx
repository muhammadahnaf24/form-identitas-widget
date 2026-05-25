import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import App from "./router/routes";

declare global {
  interface Window {
    FormIdentitasWidgetConfig?: {
      noReg: string;
      namaForm: string;
      noRm: string;
      noKtp?: string;
      namaPasien: string;
      tempatLahir?: string;
      tanggalLahir?: string;
      umurTahun?: number | string;
      umurBulan?: number | string;
      umurHari?: number | string;
      existingTtd?: string;
      jenisKelamin?: string;
      status?: string;
      agama?: string;
      pendidikan?: string;
      pekerjaan?: string;
      noHp?: string;
      alamat?: string;
      desa?: string;
      kecamatan?: string;
      kabupaten?: string;
      provinsi?: string;
      penanggungJawab: {
        nama?: string;
        hubungan?: string;
        hp?: string;
        hp2?: string;
        alamat?: string;
        tandaTangan?: string;
      };
    };
  }
}

function mountFormIdentitasWidget() {
  if (!window.FormIdentitasWidgetConfig) {
    window.FormIdentitasWidgetConfig = {
      noReg: "250101001",
      namaForm: "Formulir Identitas",
      noRm: "",
      noKtp: "",
      namaPasien: "",
      tempatLahir: "",
      tanggalLahir: "",
      umurTahun: "",
      umurBulan: "",
      umurHari: "",
      jenisKelamin: "",
      status: "",
      agama: "",
      pendidikan: "",
      pekerjaan: "",
      noHp: "",
      alamat: "",
      desa: "",
      kecamatan: "",
      kabupaten: "",
      provinsi: "",
      penanggungJawab: {
        nama: "",
        hubungan: "",
        hp: "",
        hp2: "",
        alamat: "",
        tandaTangan: "",
      },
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
