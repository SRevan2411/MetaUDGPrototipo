export async function updateUserXP(cantidad: number) {
  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/usuarios/user/update/xp",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${sessionStorage.getItem("token")}`,
        },
        body: JSON.stringify({ cantidad }),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      console.error("Error al actualizar XP:", errorData);
      return null;
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error de red al actualizar XP:", error);
    return null;
  }
}
