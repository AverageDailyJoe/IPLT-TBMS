export async function apiFetch(url, options = {}, showServerMessage, onLogout) {
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        ...(options.headers || {}),
      },
    });

    const data = await res.json();

    if (!res.ok) {
      // Token expired → auto logout
      if (data.error === "Token expired") {
        if (showServerMessage) {
          showServerMessage("⚠️ Sesi berakhir, silakan login ulang");
        }
        // Bersihkan session
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("username");
        sessionStorage.removeItem("password");

        // Redirect ke login
        if (onLogout) onLogout();
      }

      throw new Error(data.error || "Request gagal");
    }

    return data;
  } catch (err) {
    throw err;
  }
}
