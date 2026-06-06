import { useEffect, useState, useMemo } from "react";
import { apiService } from "../services/apiService";
import { useAgeDatefns } from "./useAgeDatefns";
import type { IDataPasien } from "../@types";

type UseFormIdentitasProps = {
  noReg?: string;
};

export const useFormIdentitas = ({ noReg }: UseFormIdentitasProps) => {
  // 1. Inisialisasi State Form
  const [form, setForm] = useState<IDataPasien>({
    noReg: "",
    noRm: "",
    kd_jns_rm: "",
    noKtp: "",
    namaPasien: "",
    tempatLahir: "",
    tanggalLahir: "",
    umurTahun: "",
    umurBulan: "",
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
    existingTtd: "",
  });

  // 2. Format Tanggal Hari Ini (Hanya dikalkulasi ulang jika diperlukan)
  const tanggalHariIni = useMemo(() => {
    return new Intl.DateTimeFormat("id-ID", { dateStyle: "long" }).format(
      new Date(),
    );
  }, []);

  // 3. Kalkulasi Umur
  const { umurBulan, umurTahun } = useAgeDatefns(form.tanggalLahir || "");

  // 4. Update State jika umur berubah
  useEffect(() => {
    setForm((prev) => ({ ...prev, umurTahun, umurBulan }));
  }, [umurTahun, umurBulan]);

  // 5. Logika Fetch Data dari API
  useEffect(() => {
    const loadData = async () => {
      if (!noReg) {
        console.warn("Nomor registrasi belum tersedia.");
        return;
      }

      setForm((prev) => ({ ...prev, noReg }));

      try {
        const response = await apiService.getPasien(noReg);
        const responseData = response.data;
        const data = responseData.data || responseData;

        if (data && data.vc_no_reg) {
          let jenisKelamin = "";
          if (data.vc_jenis_k === "P" || data.vc_jenis_k === "2") {
            jenisKelamin = "Perempuan";
          } else if (data.vc_jenis_k === "L" || data.vc_jenis_k === "1") {
            jenisKelamin = "Laki-laki";
          }

          setForm((prev) => ({
            ...prev,
            noReg: data.vc_no_reg || "",
            noRm: data.vc_no_rm || "",
            noKtp: data.vc_no_ktp || "",
            namaPasien: data.vc_nama_p || "",
            tempatLahir: data.vc_tp_lhr || "",
            tanggalLahir: data.dt_tgl_lhr ? data.dt_tgl_lhr.split("T")[0] : "",
            jenisKelamin,
            status: data.vc_stkawin || "",
            agama: data.vc_agama || "",
            pendidikan: data.vc_pendidikan || "",
            pekerjaan: data.vc_pekerjaan || "",
            noHp: data.vc_telpon || "",
            alamat: data.vc_alamat || "",
            desa: data.vc_kelurahan || "",
            kecamatan: data.vc_kecamatan || "",
            kabupaten: data.vc_kota || "",
            provinsi: data.vc_propinsi || "",
            penanggungJawab: {
              ...prev.penanggungJawab,
              nama: data.vc_n_wali || "",
              hubungan: data.vc_hubungan || "",
              hp: data.vc_telpon || "",
              hp2: data.vc_telpon_2 || data.vc_telpon || "",
              alamat: data.vc_alamat_w || "",
              tandaTangan: "",
            },
            existingTtd: (data.tandaTanganIdentitas || "").startsWith("http")
              ? data.tandaTanganIdentitas
              : data.tandaTanganIdentitas
                ? "http://" + data.tandaTanganIdentitas.replace(/^\/\//, "")
                : "",
          }));
        }
      } catch (error: any) {
        console.error(
          "Gagal Memuat Data",
          error?.response?.data?.message || "Terjadi kesalahan sistem.",
        );
      }
    };

    loadData();
  }, [noReg]);

  return { form, tanggalHariIni };
};
