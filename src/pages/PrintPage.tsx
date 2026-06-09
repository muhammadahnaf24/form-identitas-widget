import styles from "./PrintPage.module.css";
import type { IDataPasien } from "../@types";
import logo from "../assets/logo-rsknw.png";
import * as PablikObjek from '../pablikObjek'

type Props = {
  config?: {
    dataPasien: PablikObjek.dataPasien
    dataUser: PablikObjek.dataUser
  };
  data?: IDataPasien;
  tanggal?: string;
};

const PrintPage: React.FC<Props> = ({ data, tanggal }) => {
  if (!data) return null;

  return (
    <div className={styles.root}>
      {/* Header Section */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-6">
          <img src={logo} alt="Logo" className="w-[80px] h-auto" />
          <div className="font-bold text-xl leading-snug">
            RSK NGESTI WALUYO
          </div>
        </div>
        <div className="border border-black p-2">
          <table className="w-64">
            <tbody>
              <tr>
                <td className="w-20 align-top text-sm">Nama</td>
                <td className="w-4 align-top text-sm">:</td>
                <td className="align-top uppercase text-sm">
                  {data.namaPasien}
                </td>
              </tr>
              <tr>
                <td className="align-top text-sm">NIK</td>
                <td className="align-top text-sm">:</td>
                <td className="align-top text-sm">{data.noKtp}</td>
              </tr>
              <tr>
                <td className="align-top text-sm">No. RM</td>
                <td className="align-top text-sm">:</td>
                <td className="align-top text-sm">{data.noRm}</td>
              </tr>
              <tr>
                <td className="align-top text-sm">Tgl Lahir</td>
                <td className="align-top text-sm">:</td>
                <td className="align-top text-sm">{data.tanggalLahir}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Double Line Separator */}
      <div className="border-b-[3px] border-black mb-[2px]"></div>
      <div className="border-b border-black mb-4"></div>

      {/* Title */}
      <div className="text-center font-bold text-md mb-4">
        <span className="underline underline-offset-4">
          FORMULIR IDENTITAS PASIEN
        </span>
      </div>

      {/* Identity Table */}
      <table className="w-full text-[15px] mb-4 leading-relaxed">
        <tbody>
          <tr>
            <td className="w-56">No. Registrasi</td>
            <td className="w-4">:</td>
            <td>{data.noReg}</td>
          </tr>
          <tr>
            <td>Nama Lengkap</td>
            <td>:</td>
            <td className="uppercase">{data.namaPasien}</td>
          </tr>
          <tr>
            <td>NIK</td>
            <td>:</td>
            <td>{data.noKtp}</td>
          </tr>
          <tr>
            <td>Tempat / Tgl Lahir</td>
            <td>:</td>
            <td className="uppercase">
              {data.tempatLahir}, {data.tanggalLahir}
            </td>
          </tr>
          <tr>
            <td>Usia</td>
            <td>:</td>
            <td>
              {data.umurTahun} Tahun {data.umurBulan} Bulan
            </td>
          </tr>
          <tr>
            <td>Jenis Kelamin</td>
            <td>:</td>
            <td>{data.jenisKelamin}</td>
          </tr>
          <tr>
            <td>Status Perkawinan</td>
            <td>:</td>
            <td>{data.status}</td>
          </tr>
          <tr>
            <td>Agama</td>
            <td>:</td>
            <td>{data.agama}</td>
          </tr>
          <tr>
            <td>Pendidikan Terakhir</td>
            <td>:</td>
            <td>{data.pendidikan}</td>
          </tr>
          <tr>
            <td>Pekerjaan</td>
            <td>:</td>
            <td>{data.pekerjaan}</td>
          </tr>
          <tr>
            <td>Alamat Domisili</td>
            <td className="align-top">:</td>
            <td className="uppercase">
              {data.alamat}, Desa {data.desa}, Kec. {data.kecamatan},{" "}
              {data.kabupaten} - {data.provinsi}
            </td>
          </tr>
          <tr>
            <td>No. Telepon / HP</td>
            <td>:</td>
            <td>{data.noHp}</td>
          </tr>
        </tbody>
      </table>

      {/* Dashed Line */}
      <div className="border-b-2 border-dashed border-gray-400 mb-4"></div>

      {/* Emergency Contact Block */}
      <div className="text-center font-bold text-md mb-4">
        <span className="underline underline-offset-4">
          DATA PENANGGUNG JAWAB / KONTAK DARURAT
        </span>
      </div>
      <table className="w-full text-[15px] mb-4 leading-relaxed">
        <tbody>
          <tr>
            <td className="w-56">Nama Lengkap</td>
            <td className="w-4">:</td>
            <td className="uppercase">{data.penanggungJawab.nama}</td>
          </tr>
          <tr>
            <td>Hubungan Pasien</td>
            <td>:</td>
            <td className="uppercase">{data.penanggungJawab.hubungan}</td>
          </tr>
          <tr>
            <td>Alamat</td>
            <td>:</td>
            <td className="uppercase">{data.penanggungJawab.alamat}</td>
          </tr>
          <tr>
            <td>No. Telp / HP</td>
            <td>:</td>
            <td>
              {data.penanggungJawab.hp}
              {data.penanggungJawab.hp2 && ` / ${data.penanggungJawab.hp2}`}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Statement Box */}
      <div className="border border-black p-2 text-[14px] mb-6 flex gap-4 text-justify leading-relaxed">
        <div className="font-bold italic whitespace-nowrap">PERNYATAAN :</div>
        <div className="italic">
          Saya yang bertanda tangan di bawah ini menyatakan bahwa data tersebut
          di atas adalah benar dan dapat dipertanggungjawabkan. Saya bersedia
          mengikuti segala peraturan dan tata tertib yang berlaku di RS. Kristen
          Ngesti Waluyo Parakan.
        </div>
      </div>

      {/* Signature Section */}
      <div className="flex justify-end pr-8">
        <div className="text-center w-72 text-[15px]">
          <p className="mb-1">Parakan, {tanggal}</p>
          <p className="font-bold mb-4">Yang Membuat Pernyataan,</p>

          <div className="h-22 flex items-center justify-center mb-2">
            {data.existingTtd ? (
              <img
                src={data.existingTtd}
                alt="Tanda Tangan"
                className="max-h-24 max-w-full object-contain"
              />
            ) : null}
          </div>

          <div className="border-b-2 border-black inline-block min-w-[200px] pb-1 font-bold uppercase">
            ( {data.penanggungJawab.nama || "................................"}{" "}
            )
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrintPage;
