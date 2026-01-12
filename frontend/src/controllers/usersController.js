import axios from "axios";

/**************************** Login User  **********************************/
const loginUser = async (username, password) => {
  if (!username || !password) {
    throw Error("Isi Semua Bidang");
  }

  const res = await fetch("/api/users/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw Error(data.error);
  }

  sessionStorage.setItem("token", data.token);
  sessionStorage.setItem("role", data.role);
  sessionStorage.setItem("phone", data.phone);
  sessionStorage.setItem("dept", data.dept);
  sessionStorage.setItem("username", data.username);
  sessionStorage.setItem("location", data.location);
  sessionStorage.setItem("nama", data.nama);

  //UNTUK DEBUG KOMEN LAGI KALAU GA DIPAKAI 
  console.log("Token disimpan:", sessionStorage.getItem("token"));

  return data;
};

const registerUser = async (
  nama,
  dept,
  phone,
  username,
  password,
  passwordConfirm,
  location,
  role
) => {
  console.log("Registering user with data:", {
    nama,
    dept,
    phone,
    username,
    password,
    passwordConfirm,
    location,
    role,
  });

  if (
    !nama ||
    !dept ||
    !phone ||
    !username ||
    !password ||
    !passwordConfirm ||
    !location ||
    !role
  ) {
    // Buat array field yang kosong
    const missingFields = [];

    if (!nama) missingFields.push("nama");
    if (!dept) missingFields.push("dept");
    if (!phone) missingFields.push("phone");
    if (!username) missingFields.push("username");
    if (!password) missingFields.push("password");
    if (!passwordConfirm) missingFields.push("passwordConfirm");
    if (!location) missingFields.push("location");
    if (!role) missingFields.push("role");

    console.error("Error: Missing fields:", missingFields);
    throw new Error(`Field berikut harus diisi: ${missingFields.join(", ")}`);
  }

  if (password !== passwordConfirm) {
    console.error("Error: Passwords do not match");
    throw Error("Passwords do not match");
  }

  const res = await fetch("/api/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      nama,
      dept,
      phone,
      username,
      password,
      location,
      role,
    }),
  });

  console.log("Received response from server:", res);

  const data = await res.json();

  console.log("Parsed response data:", data);

  if (!res.ok) {
    console.error("Error:", data.error);
    throw Error(data.error);
  }

  console.log("User registered successfully. Setting local storage items...");

  sessionStorage.setItem("nama", data.nama);
  sessionStorage.setItem("dept", data.dept);
  sessionStorage.setItem("phone", data.phone);
  sessionStorage.setItem("username", data.username);
  sessionStorage.setItem("password", data.password);
  sessionStorage.setItem("token", data.token);
  sessionStorage.setItem("location", data.location);
  sessionStorage.setItem("role", data.role);

  console.log("Local storage items set successfully.");

  return data;
};

const changeName = async (id, nama) => {
  const res = await fetch(`/api/users/changename/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
    body: JSON.stringify({ id, nama }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw Error(data.error || "Failed to change name");
  }

  return data;
};

const changeusername = async (id, username) => {
  const res = await fetch(`/api/users/changeusername/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
    body: JSON.stringify({ id, username }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw Error(data.error || "Failed to change username");
  }

  return data;
};

const changePassword = async (id, password) => {
  const res = await fetch(`/api/users/changepassword/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
    body: JSON.stringify({ id, password }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw Error(data.error || "Failed to change password");
  }

  return data;
};

const changeRoleUser = async (id, role) => {
  const res = await fetch(`/api/users/changerole/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
    body: JSON.stringify({ id, role }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw Error(data.error || "Failed to change role");
  }

  return data;
};

const updateUser = async (id, userData) => {
  // 1. Siapkan body payload sesuai yang diharapkan backend
  const payload = {
    userId: id, // Kirim ID di dalam body sebagai 'userId'
    ...userData,
  };

  const res = await fetch(`/api/users/update-details`, {
    // 2. Sesuaikan endpoint jika perlu
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      // 3. Jangan lupa sertakan token otorisasi
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    // Tangkap pesan error dari backend
    throw new Error(data.error || "Gagal mengupdate user.");
  }

  // 4. Kembalikan data user yang sudah diupdate dari respons
  return data.user;
};

const deleteUser = async (id) => {
  const res = await fetch(`/api/users/${id}`, {
    method: "DELETE",
    headers: {
      // PERBAIKAN: Tambahkan header Authorization agar lolos middleware 'auth'
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
  });

  if (!res.ok) {
    const data = await res.json();
    throw new Error(data.error || "Gagal menghapus user.");
  }

  return { success: true };
};

const searchUserByusername = async (username) => {
  // Panggil fetch dan simpan hasilnya di 'response'
  const response = await fetch(`/api/users/search-user/${username}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${sessionStorage.getItem("token")}`,
    },
  });

  // HANYA SATU BLOK PENGECEKAN untuk semua jenis error
  if (!response.ok) {
    // 1. Prioritaskan cek untuk error 401 (Unauthorized)
    if (response.status === 401) {
      console.error("Akses ditolak! Token tidak valid atau sesi berakhir.");

      // Lakukan aksi logout
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("username");
      window.location.href = "/login";

      // Tetap lempar error agar komponen tahu ada masalah sebelum redirect
      throw new Error("Sesi Anda telah berakhir, harap login kembali.");
    }

    // 2. Untuk semua error lain (misalnya 404 Not Found, 500, dll.)
    const errorData = await response.json();
    throw new Error(
      errorData.error || `User dengan username "${username}" tidak ditemukan.`
    );
  }

  // Jika kode sampai di sini, berarti response.ok adalah true (sukses)
  return await response.json();
};

export const getUserRole = async (username) => {
  try {
    const response = await fetch(`/api/users/role?username=${username}`, {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch user role");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching user role:", error);
    throw error;
  }
};

export const getUserById = async (id) => {
  try {
    const response = await fetch(`/api/users/search${id}`, {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch user by id");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching user by id:", error);
    throw error;
  }
};

export const getUserByNama = async (nama) => {
  try {
    const response = await fetch(`/api/users?nama=${nama}`, {
      headers: {
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to fetch user by nama");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching user by nama:", error);
    throw error;
  }
};

export const updateUserNew = async (userId, userData, token) => {
  try {
    const response = await fetch(`/api/users/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.message || "Failed to update user");
    }

    return await response.json();
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
};

export async function logout(username, token) {
  try {
    const response = await fetch("/api/session/logout", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // kalau pakai auth middleware
      },
      body: JSON.stringify({ username }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Gagal logout");
    }

    const result = await response.json();
    return result; // { message: "Logout berhasil" }
  } catch (err) {
    console.error("Logout error:", err.message);
    throw err;
  }
}

export {
  loginUser,
  registerUser,
  updateUser,
  deleteUser,
  searchUserByusername,
};
