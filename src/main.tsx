import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/index.css";
import App from "./router/routes";
import * as PablikObjek from './pablikObjek'


declare global {
  interface Window {
    FormIdentitasWidgetConfig?: {
      noReg: string;
      dataPasien: PablikObjek.dataPasien
      dataUser: PablikObjek.dataUser
    };
  }
}

function mountFormIdentitasWidget() {
  if (!window.FormIdentitasWidgetConfig) {
    window.FormIdentitasWidgetConfig = {
      noReg: "250101001",
      dataPasien: {
        noReg: "",
        namaForm: "",
        kd_jns_rm: "",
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
      },
      dataUser: {
        nid: "",
        nama: "",
        nik: "",
        superuser: "",
        userLogin: "",
      }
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

