import { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useHistoryVideos } from "../hooks/useHistoryVideos";
import { NavBar } from "./NavBar";
import { useNavigate } from "react-router-dom";

export const HistoryTable = () => {
  const { historyVideos, loading } = useHistoryVideos();
  const [openPlayer, setOpenPlayer] = useState(false);
  const [currentVideo] = useState<any>(null);
  const navigate = useNavigate();

  /*
  const handleOpenPlayer = (video: any) => {
    setCurrentVideo({ video_url: video.video_url });
    setOpenPlayer(true);
  };
  */

  return (
    <>
      <NavBar />
      {!loading ? (
        <>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Título</TableCell>
                  <TableCell>Fecha</TableCell>
                  <TableCell>Descripción</TableCell>
                  <TableCell>Acciones</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {historyVideos.map((video: any) => (
                  <TableRow key={video.id}>
                    <TableCell>{video.id}</TableCell>
                    <TableCell>{video.title}</TableCell>
                    <TableCell>
                      {new Date(video.uploaded_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{video.description}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => navigate(`/video/${video.id}`)}
                      >
                        Ver Video
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Reproductor de video */}
          <Dialog
            open={openPlayer}
            onClose={() => setOpenPlayer(false)}
            fullWidth
            maxWidth="sm"
          >
            <DialogTitle>Reproductor de Video</DialogTitle>
            <DialogContent>
              {currentVideo?.video_url ? (
                <video controls width="100%">
                  <source src={currentVideo.video_url} type="video/mp4" />
                  Tu navegador no soporta la reproducción de videos.
                </video>
              ) : (
                <p>No se pudo cargar el video.</p>
              )}
            </DialogContent>
          </Dialog>
        </>
      ) : (
        <p>Cargando historial...</p>
      )}
    </>
  );
};
