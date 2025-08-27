import { useState, useEffect } from "react";


export const useGetCourses = () => {
  const [coursesData, setCoursesData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/usuarios/courses/list/all/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${sessionStorage.getItem("token")}`,
      },
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Error al obtener los cursos");
        }
        return response.json();
      })
      .then((data) => {
        // Aquí verificamos que total_likes esté presente
        const enrichedData = data.map((course: any) => ({
          ...course,
          total_likes: course.total_likes || 0, // Valor predeterminado si falta
        }));
        setCoursesData(enrichedData);
      })
      .catch((error) => {
        console.error("Error en la obtención de cursos:", error);
      })
      .finally(() => setLoading(false));
  }, []);

  return { coursesData, loading };
};
