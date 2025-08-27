import { useState, useEffect } from "react";

export const useUserCourses = () => {
  const [userCoursesData, setUserCoursesData] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      return;
    }
    setLoading(true);
    fetch("http://127.0.0.1:8000/api/usuarios/courses/user/list", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${sessionStorage.getItem("token")}`,
      },
    })
      .then((response) => response.json())
      .then((data) => setUserCoursesData(data))
      .finally(() => setLoading(false));
  }, []);

  return { userCoursesData, loading };
};
