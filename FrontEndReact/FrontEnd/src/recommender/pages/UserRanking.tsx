import { useEffect, useState } from "react";
import { UserRankData } from "../interfaces/interfaces.ts";
import { useNavigate } from "react-router-dom";
import { NavBar } from "../../home/components/NavBar.tsx";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Footer } from "../../home/components/Footer.tsx";

export const UserRanking = () => {
  const [userRanking, setUserRanking] = useState<UserRankData[]>([]);
  const [rankLoading, setRankLoading] = useState(true);
  const navigate = useNavigate();

  //Función
  const fetchRanking = async () => {
    try {
      const token = sessionStorage.getItem("token");
      if (!token) {
        navigate("/");
      }
      const res = await fetch(
        "http://127.0.0.1:8000/api/usuarios/users/ranking",
        {
          headers: {
            Authorization: `Token ${token}`,
          },
        }
      );
      if (!res.ok) {
        throw new Error("Ocurrió un error al intentar obtener el ranking");
      }
      const data: UserRankData[] = await res.json();
      setUserRanking(data);
    } catch (error) {
      console.error(error);
    } finally {
      setRankLoading(false);
    }
  };

  useEffect(() => {
    fetchRanking();
  }, []);
  if (rankLoading) return <div>Cargando ranking...</div>;
  return (
    <>
      <NavBar />
      <Box sx={{ textAlign: "center" }}>
        <div>
          <Typography variant="h4" gutterBottom align="center">
            Top Colaboradores del sitio
          </Typography>
          <img style={{ width: "20%" }} src="/Images/Ranking/podium.png" />
        </div>

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="rankingTable">
            <TableHead>
              <TableRow>
                <TableCell>#</TableCell>
                <TableCell>Usuario</TableCell>
                <TableCell align="right">Nivel</TableCell>
                <TableCell align="right">Total de cursos</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {userRanking.map((user, index) => (
                <TableRow key={user.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{user.nickname}</TableCell>
                  <TableCell align="right">{user.lvl}</TableCell>
                  <TableCell align="right">{user.courses_count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
      <Footer />
    </>
  );
};
