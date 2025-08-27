export async function getUserProfile() {
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/usuarios/profile/",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${sessionStorage.getItem("token")}`,
        },
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error al obtener el perfil:", errorData);
      return null;
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error de red al obtener el perfil:", error);
    return null;
  }
}
