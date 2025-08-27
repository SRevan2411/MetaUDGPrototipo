import { useNavigate } from "react-router-dom";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";

export const UserCourses = ({
  userCourses,
  loading,
  fetchUserCourses,
}: {
  userCourses: any[];
  loading: boolean;
  fetchUserCourses: () => void;
}) => {
  const navigate = useNavigate();
  console.log(userCourses);
  const handleNavigateToVideos = (courseID: any) => {
    navigate(`/courses/${courseID}/videos/`);
  };

  const videoCourseCount = async (course_id: number): Promise<number> => {
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/courses/${course_id}/count`,
        {
          method: "GET",
          headers: {
            Authorization: `Token ${sessionStorage.getItem("token")}`,
          },
        }
      );
      if (!response.ok) {
        throw new Error("No se pudo obtener la cantidad de videos");
      }
      const data = await response.json();
      return data.video_count;
    } catch (error) {
      console.error("Hubo un error al ejecutar el conteo de cursos", error);
      return -1;
    }
  };

  const handleDeleteCourse = async (course_id: number) => {
    if (
      !window.confirm(
        "Desea eliminar este curso? Esta acción no puede revertirse"
      )
    )
      return;

    const videoCount = await videoCourseCount(course_id);

    if (videoCount === -1) {
      alert("Hubo un error al verificar los videos del curso.");
      return;
    }

    if (videoCount > 0) {
      alert("No puedes eliminar este curso porque aún tiene videos.");
      return;
    }
    try {
      const response = await fetch(
        `http://127.0.0.1:8000/api/usuarios/courses/${course_id}/delete`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Token ${sessionStorage.getItem("token")}`,
          },
        }
      );
      if (response.ok) {
        alert("Curso eliminado correctamente");
        fetchUserCourses();
      } else {
        alert("Hubo un error al eliminar el curso");
      }
    } catch (error) {
      console.error("Hubo un problema al eliminar el curso", error);
    }
  };
  return (
    <>
      {!loading ? (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Titulo</TableCell>
                  <TableCell>Tema</TableCell>
                  <TableCell>Descripcion</TableCell>
                  <TableCell>Categoría</TableCell>
                  <TableCell>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {userCourses.map((course: any) => (
                  <TableRow key={course.id}>
                    <TableCell>{course.id}</TableCell>
                    <TableCell>{course.title}</TableCell>
                    <TableCell>{course.subject}</TableCell>
                    <TableCell>{course.description}</TableCell>
                    <TableCell>{course.tag}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => handleNavigateToVideos(course.id)}
                        style={{ marginBottom: "16px" }}
                      >
                        Ir a Videos de Cursos
                      </Button>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleDeleteCourse(course.id)}
                        style={{ marginBottom: "16px" }}
                      >
                        Eliminar
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      ) : (
        <></>
      )}
      ;
    </>
  );
};
