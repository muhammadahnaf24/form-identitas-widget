import styles from "./FormIdentitas.module.css";
import { renderToStaticMarkup } from "react-dom/server";
import { printHTML } from "../utils/printService";
import PrintPage from "./PrintPage";
import PrintStyle from "./PrintPage.module.css?inline";
import { BaseSignaturePad } from "../components/BaseSignaturePad";
import Logo from "../assets/logo-rsknw.png";
import { useFormIdentitas } from "../hooks/useFormIdentitas";
import * as PablikObjek from '../pablikObjek'

type Props = {
  config?: {
    dataPasien: PablikObjek.dataPasien
    dataUser: PablikObjek.dataUser
  };
};

function FormIdentitas({ config }: Props) {
  const { form, tanggalHariIni } = useFormIdentitas({ noReg: config?.dataPasien.noReg });
  const printHalaman = () => {
    const html: string = renderToStaticMarkup(
      <PrintPage config={config} data={form} tanggal={tanggalHariIni} />,
    );
    printHTML(html, PrintStyle);
  };
  return (
    <div className={styles.root}>
      <div className={styles.header}>
        {/* <div>Form {config?.namaForm}</div> */}
        <button className={styles.btn_print} onClick={printHalaman}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="24px"
            viewBox="0 -960 960 960"
            width="24px"
            fill="#ffffff"
          >
            <path d="M720-680H240v-160h480v160Zm0 220q17 0 28.5-11.5T760-500q0-17-11.5-28.5T720-540q-17 0-28.5 11.5T680-500q0 17 11.5 28.5T720-460Zm-80 260v-160H320v160h320Zm80 80H240v-160H80v-240q0-51 35-85.5t85-34.5h560q51 0 85.5 34.5T880-520v240H720v160Z" />
          </svg>
          Print
        </button>
      </div>
      <div className={styles.container_konten}>
        <form className="mt-4 w-full p-4 bg-white font-sans text-sm text-gray-900 box-border m-0">
          <div className="grid grid-cols-3 items-center mb-6">
            <div className="flex justify-start ml-6">
              <img src={Logo} alt="Logo RSK NW" className="w-20" />
            </div>
            <div className="text-center font-bold text-2xl uppercase">
              Formulir Identitas Pasien
            </div>

            <div></div>
          </div>

          <div className="p-3 bg-white">
            <h2 className="font-bold mb-3 text-[15px] m-0">Identitas Pasien</h2>

            <div className="flex flex-col gap-2">
              <div className="flex items-center">
                <label className="w-48 shrink-0">NIK / No. KTP</label>
                <span className="w-4 text-center">:</span>
                <input
                  value={form.noKtp}
                  readOnly
                  type="text"
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Nama Lengkap</label>
                <span className="w-4 text-center">:</span>
                <input
                  value={form.namaPasien}
                  readOnly
                  type="text"
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Tempat Lahir</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.tempatLahir}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Tanggal Lahir</label>
                <span className="w-4 text-center">:</span>
                <input
                  value={form.tanggalLahir}
                  readOnly
                  type="text"
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Umur (Tahun / Bulan)</label>
                <span className="w-4 text-center">:</span>
                <div className="flex-1 flex gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={form.umurTahun}
                      readOnly
                      className="w-24 md:w-48 border border-solid border-gray-400 rounded-sm px-2 py-1 outline-none box-border bg-transparent m-0 text-inherit font-[inherit]"
                    />
                    <span>Thn</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={form.umurBulan}
                      className="w-24 md:w-48 border border-solid border-gray-400 rounded-sm px-2 py-1 outline-none box-border bg-transparent m-0 text-inherit font-[inherit]"
                    />
                    <span>Bln</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Jenis Kelamin</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.jenisKelamin}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Status Perkawinan</label>
                <span className="w-4 text-center">:</span>
                <input
                  value={form.status}
                  readOnly
                  type="text"
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Agama</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.agama}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Pendidikan Terakhir</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.pendidikan}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Pekerjaan</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.pekerjaan}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">No Telepon / WhatsApp</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.noHp}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>
            </div>
          </div>

          <div className="p-3 bg-white">
            <h2 className="font-bold mb-3 text-[15px] m-0">Alamat Domisili</h2>

            <div className="flex flex-col gap-2">
              <div className="flex items-center">
                <label className="w-48 shrink-0">Alamat Jalan / Dusun</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.alamat}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Desa / Kelurahan</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.desa}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Kecamatan</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.kecamatan}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Kabupaten / Kota</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.kabupaten}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Provinsi</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.provinsi}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>
            </div>
          </div>

          <div className="p-3 bg-white">
            <h2 className="font-bold mb-3 text-[15px] m-0">Kontak Darurat</h2>

            <div className="flex flex-col gap-2">
              <div className="flex items-center">
                <label className="w-48 shrink-0">Nama Kerabat / Keluarga</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.penanggungJawab.nama}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Hubungan dengan Pasien</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.penanggungJawab.hubungan}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">Alamat Kerabat</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.penanggungJawab.alamat}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">No. Telp Utama</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.penanggungJawab.hp}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>

              <div className="flex items-center">
                <label className="w-48 shrink-0">No. Telp Alternatif</label>
                <span className="w-4 text-center">:</span>
                <input
                  type="text"
                  value={form.penanggungJawab.hp2}
                  readOnly
                  className="flex-1 border border-solid border-gray-400 rounded-sm px-2 py-1 focus:outline-none focus:border-gray-500 box-border bg-transparent m-0 text-inherit font-[inherit]"
                />
              </div>
            </div>
          </div>
          <div className="p-3 bg-white">
            <h2 className="font-bold mb-3 text-[15px] m-0">
              Pernyataan & Tanda Tangan
            </h2>

            <div className="bg-blue-50 border border-blue-200 p-3 rounded-sm mb-6 text-sm text-blue-800">
              Saya menyatakan bahwa data yang saya isikan di atas adalah benar
              dan dapat dipertanggungjawabkan. Saya bersedia mengikuti peraturan
              yang berlaku di RS Kristen Ngesti Waluyo.
            </div>

            <div className="flex justify-center md:justify-end pr-4">
              <div className="text-center w-96">
                <p className="text-sm mb-1 font-bold m-0">
                  Parakan, {tanggalHariIni}
                </p>
                <p className="text-sm mb-4 m-0">Yang Menyatakan,</p>
                <div className="mx-auto w-64 h-48 md:h-64 md:w-96 mb-2">
                  <BaseSignaturePad existingSignature={form.existingTtd} />
                </div>

                <div className="border-b border-gray-400 pb-1">
                  <span className="font-bold uppercase text-sm">
                    {form.penanggungJawab.nama || "( Nama Penanggung Jawab )"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default FormIdentitas;
