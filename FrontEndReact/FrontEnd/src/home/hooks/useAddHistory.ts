export const addToHistory = async (videoId: number) => {
  const token = sessionStorage.getItem("token");
  if (!token) {
    console.error("No se encontró un token. El usuario debe iniciar sesión.");
    return;
  }

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/usuarios/add_to_history/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({ video: videoId }),
      }
    );

    if (!response.ok) {
      throw new Error("Error al registrar el historial de visualización");
    }

    console.log("Historial actualizado correctamente.");
  } catch (error) {
    console.error("Error al enviar el historial:", error);
  }
};
