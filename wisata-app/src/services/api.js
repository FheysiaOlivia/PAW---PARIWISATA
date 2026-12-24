const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem("explore_palembang_user");
    return storedUser ? JSON.parse(storedUser) : null;
  } catch (error) {
    console.error("Gagal membaca data user:", error);
    return null;
  }
};

export const apiRequest = async (endpoint, options = {}) => {
  const { method = "GET", body, auth = true } = options;

  const normalizedEndpoint = `/${String(endpoint).replace(/^\/+/, "")}`;
  const requestUrl = `${API_URL}${normalizedEndpoint}`;

  const headers = {};

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  if (auth) {
    const user = getStoredUser();

    if (!user?.token) {
      throw new Error("Silakan login terlebih dahulu.");
    }

    headers.Authorization = `Bearer ${user.token}`;
  }

  console.log(`[API REQUEST] ${method} ${requestUrl}`);

  let response;

  try {
    response = await fetch(requestUrl, {
      method,
      headers,
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch (error) {
    console.error("Fetch Error:", error);

    throw new Error(
      "Tidak dapat terhubung ke server. Pastikan backend berjalan.",
    );
  }

  const data = await response.json().catch(() => ({}));

  console.log("[API RESPONSE]", response.status, data);

  if (!response.ok) {
    throw new Error(
      data.message || "Terjadi kesalahan saat menghubungi server.",
    );
  }

  return data;
};

export default apiRequest;
