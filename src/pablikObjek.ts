export const AlamatDasar = 'http://localhost:8080/'

export interface dataPasien {
    noReg: string;
    namaForm: string;
    kd_jns_rm: string;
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
}

export interface dataUser {
    nid: string
    nama: string
    nik: string
    superuser: string
    userLogin: string
}