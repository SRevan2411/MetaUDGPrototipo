import { NavBar } from "../components/NavBar";
import { TemporaryDrawer } from "../components/Drawer";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { UserCourses } from "../components/UserCourses";
import { useState } from "react";

export const CourseAdmin = () => {
  const navigate = useNavigate();
  const [userCourses, setUserCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!sessionStorage.getItem("token")) {
      navigate("/");
    } else {
      fetchUserCourses();
    }
  }, []);

  //Funcion que se utiliza para obtener los cursos del usuario
  const fetchUserCourses = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/usuarios/courses/user/list",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${sessionStorage.getItem("token")}`,
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setUserCourses(data);
      }
    } catch (error) {
      console.error("Error al obtener el listado de cursos", error);
    }
    setLoading(false);
  };

  return (
    <>
      <NavBar />
      <TemporaryDrawer fetchUserCourses={fetchUserCourses} />
      <UserCourses
        userCourses={userCourses}
        loading={loading}
        fetchUserCourses={fetchUserCourses}
      />
    </>
  );
};
