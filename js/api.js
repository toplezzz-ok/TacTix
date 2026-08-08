// ============================================
// TAC-TIX API CLIENT
// ============================================

const API_URL =
  "https://script.google.com/macros/s/AKfycbyvlup9m9VSLF6xnEI7rXR5JrauabU4OQvjYBa8jtb-0aJles7PalMTWSqD0a8eZmk6cw/exec";

// ============================================
// REQUEST API
// ============================================

async function apiRequest(action, params = {}) {
  const url = new URL(API_URL);

  // Action utama
  url.searchParams.set("action", action);

  // Parameter tambahan
  Object.keys(params).forEach(function (key) {
    const value = params[key];

    if (value !== undefined && value !== null) {
      url.searchParams.set(key, value);
    }
  });

  try {
    console.log("REQUEST API:", url.toString());

    const response = await fetch(url.toString(), {
      method: "GET",
      cache: "no-cache",
    });

    if (!response.ok) {
      throw new Error("Server mengembalikan status " + response.status);
    }

    const data = await response.json();

    console.log("RESPONSE API:", data);

    if (!data || data.success !== true) {
      throw new Error(data?.message || "Terjadi kesalahan pada API.");
    }

    return data;
  } catch (error) {
    console.error("API ERROR:", error);

    throw new Error(error.message || "Gagal menghubungi server.");
  }
}

// ============================================
// TEST API
// ============================================

async function testAPI() {
  return await apiRequest("test");
}

// ============================================
// LOGIN
// ============================================

async function loginUser(username, password) {
  if (!username) {
    throw new Error("Username wajib diisi.");
  }

  if (!password) {
    throw new Error("Password wajib diisi.");
  }

  return await apiRequest("login", {
    username: username,

    password: password,
  });
}

// ============================================
// GET SEMUA DESA
// ============================================

async function getDesa() {
  return await apiRequest("getDesa");
}

// ============================================
// GET PROGRESS DESA
// ============================================

async function getProgress(idDesa) {
  if (!idDesa) {
    throw new Error("ID desa tidak ditemukan.");
  }

  return await apiRequest("getProgress", {
    id_desa: idDesa,
  });
}

// ============================================
// GET DASHBOARD
// ============================================

async function getDashboard() {
  return await apiRequest("getDashboard");
}

// ============================================
// GET DETAIL DESA
// ============================================

async function getDesaDetail(idDesa) {
  if (!idDesa) {
    throw new Error("ID desa tidak ditemukan.");
  }

  return await apiRequest("getDesaDetail", {
    id_desa: idDesa,
  });
}

// ============================================
// GET WILAYAH
// ============================================

async function getWilayah() {
  return await apiRequest("getWilayah");
}

// ============================================
// GET KABUPATEN
// ============================================

async function getKabupaten() {
  return await apiRequest("getKabupaten");
}

// ============================================
// GET KECAMATAN
// ============================================

async function getKecamatan(kabupaten) {
  if (!kabupaten) {
    throw new Error("Kabupaten wajib dipilih.");
  }

  return await apiRequest("getKecamatan", {
    kabupaten: kabupaten,
  });
}

// ============================================
// GET DESA BERDASARKAN KECAMATAN
// ============================================

async function getDesaByKecamatan(kecamatan, kabupaten) {
  if (!kecamatan) {
    throw new Error("Kecamatan wajib dipilih.");
  }

  const params = {
    kecamatan: kecamatan,
  };

  if (kabupaten) {
    params.kabupaten = kabupaten;
  }

  return await apiRequest("getDesaByKecamatan", params);
}

// ============================================
// UPDATE DATA DESA
// ============================================
//
// Digunakan nanti dari TacTix
// untuk mengubah:
//
// - DPT
// - Target 2029
// - Data lainnya
//
// ============================================

async function updateDesa(data) {
  if (!data) {
    throw new Error("Data desa tidak ditemukan.");
  }

  if (!data.id_desa) {
    throw new Error("ID desa wajib diisi.");
  }

  return await apiRequest("updateDesa", data);
}

// ============================================
// UPDATE DPT
// ============================================

async function updateDPT(idDesa, dpt) {
  if (!idDesa) {
    throw new Error("ID desa wajib diisi.");
  }

  if (dpt === undefined || dpt === null || dpt === "") {
    throw new Error("DPT wajib diisi.");
  }

  return await apiRequest("updateDPT", {
    id_desa: idDesa,

    dpt: dpt,
  });
}

// ============================================
// UPDATE TARGET
// ============================================

// ============================================
// UPDATE TARGET PERSENTASE
// ============================================

async function updateTarget(idDesa, targetPersen) {

  if (!idDesa) {
    throw new Error("ID desa wajib diisi.");
  }

  if (
    targetPersen === undefined ||
    targetPersen === null ||
    targetPersen === ""
  ) {
    throw new Error("Target (%) wajib diisi.");
  }

  const persen = Number(targetPersen);

  if (isNaN(persen)) {
    throw new Error("Target (%) harus berupa angka.");
  }

  if (persen < 0 || persen > 100) {
    throw new Error("Target (%) harus antara 0 sampai 100.");
  }

  return await apiRequest("updateTarget", {
    id_desa: idDesa,
    periode: "2029",
    target_persen: persen,
  });
}

// ============================================
// GET DATA PEMILIH DESA
// ============================================

async function getPemilihByDesa(idDesa) {
  if (!idDesa) {
    throw new Error("ID desa wajib diisi.");
  }

  return await apiRequest("getPemilihByDesa", {
    id_desa: idDesa,
  });
}

// ============================================
// GET TOTAL E-CALIH DESA
// ============================================

async function getTotalEcalih(idDesa) {
  if (!idDesa) {
    throw new Error("ID desa wajib diisi.");
  }

  return await apiRequest("getTotalEcalih", {
    id_desa: idDesa,
  });
}

// ============================================
// GET SUMMARY WILAYAH
// ============================================

async function getWilayahSummary(kabupaten) {
  const params = {};

  if (kabupaten) {
    params.kabupaten = kabupaten;
  }

  return await apiRequest("getWilayahSummary", params);
}

// ============================================
// UPDATE DATA WILAYAH
// ============================================

async function updateWilayah(data) {
  if (!data) {
    throw new Error("Data wilayah tidak ditemukan.");
  }

  return await apiRequest("updateWilayah", data);
}
// ============================================
// TAC-TIX STATISTIK 2024
// ============================================

// ============================================
// GET CALON
// ============================================

async function getCalon() {
  return await apiRequest("getCalon");
}


// ============================================
// GET STATISTIK 2024
// ============================================

async function getStatistik2024(filters = {}) {
  const params = {};

  if (filters.id_desa) {
    params.id_desa = filters.id_desa;
  }

  if (filters.id_calon) {
    params.id_calon = filters.id_calon;
  }

  return await apiRequest(
    "getStatistik2024",
    params
  );
}


// ============================================
// ADD STATISTIK 2024
// ============================================

async function addStatistik2024(data) {

  if (!data) {
    throw new Error(
      "Data statistik tidak ditemukan."
    );
  }

  if (!data.id_desa) {
    throw new Error(
      "ID desa wajib diisi."
    );
  }

  if (!data.id_calon) {
    throw new Error(
      "ID calon wajib diisi."
    );
  }

  return await apiRequest(
    "addStatistik2024",
    {
      id_desa:
        data.id_desa,

      id_calon:
        data.id_calon,

      sebaran_2024:
        data.sebaran_2024 ?? 0,

      perolehan_2024:
        data.perolehan_2024 ?? 0
    }
  );
}


// ============================================
// UPDATE STATISTIK 2024
// ============================================

async function updateStatistik2024(data) {

  if (!data) {
    throw new Error(
      "Data statistik tidak ditemukan."
    );
  }

  if (!data.id) {
    throw new Error(
      "ID statistik wajib diisi."
    );
  }

  if (!data.id_desa) {
    throw new Error(
      "ID desa wajib diisi."
    );
  }

  if (!data.id_calon) {
    throw new Error(
      "ID calon wajib diisi."
    );
  }

  return await apiRequest(
    "updateStatistik2024",
    {
      id:
        data.id,

      id_desa:
        data.id_desa,

      id_calon:
        data.id_calon,

      sebaran_2024:
        data.sebaran_2024 ?? 0,

      perolehan_2024:
        data.perolehan_2024 ?? 0
    }
  );
}


// ============================================
// DELETE STATISTIK 2024
// ============================================

async function deleteStatistik2024(id) {

  if (!id) {
    throw new Error(
      "ID statistik wajib diisi."
    );
  }

  return await apiRequest(
    "deleteStatistik2024",
    {
      id:
        id
    }
  );
}

// ============================================
// ADD WILAYAH
// ============================================

async function addWilayah(data) {

  if (!data) {
    throw new Error(
      "Data wilayah tidak ditemukan."
    );
  }

  if (!data.id_desa) {
    throw new Error(
      "ID desa wajib diisi."
    );
  }

  if (!data.desa) {
    throw new Error(
      "Nama desa wajib diisi."
    );
  }

  if (!data.kecamatan) {
    throw new Error(
      "Kecamatan wajib diisi."
    );
  }

  if (!data.kabupaten) {
    throw new Error(
      "Kabupaten/Kota wajib diisi."
    );
  }

  return await apiRequest(
    "addWilayah",
    {
      id_desa:
        data.id_desa,

      desa:
        data.desa,

      kecamatan:
        data.kecamatan,

      kabupaten:
        data.kabupaten,

      dpt:
        data.dpt ?? 0
    }
  );
}


// ============================================
// DELETE WILAYAH
// ============================================

async function deleteWilayah(idDesa) {

  if (!idDesa) {
    throw new Error(
      "ID desa wajib diisi."
    );
  }

  return await apiRequest(
    "deleteWilayah",
    {
      id_desa:
        idDesa
    }
  );
}