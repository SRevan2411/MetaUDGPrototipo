import { useState } from "react";
import {
  Dialog,
  Button,
  DialogTitle,
  DialogContent,
  DialogActions,
  Stack,
  TextField,
  MenuItem,
} from "@mui/material";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import { updateUserXP } from "../utils/updateXP";

export const RegisterCourseForm = ({
  openDialog,
  closeDialog,
  fetchUserCourses,
}: {
  openDialog: boolean;
  closeDialog: () => void;
  fetchUserCourses: () => void;
}) => {
  const [credentials, setCredentials] = useState({
    title: "",
    description: "",
    subject: "",
    tag: "",
  });

  // Función para manejar los cambios en los campos de texto
  const handleChange = (e: any) => {
    setCredentials({
      ...credentials,
      [e.target.id]: e.target.value, // Actualiza el campo correspondiente
    });
  };

  const handleSelectChange = (event: SelectChangeEvent) => {
    setCredentials({ ...credentials, [event.target.name]: event.target.value });
  };

  const handleSumbit = async (e: any) => {
    e.preventDefault();
    if (
      credentials.title == "" ||
      credentials.description == "" ||
      credentials.subject == "" ||
      credentials.tag == ""
    ) {
      alert("Las credenciales contienen campos vacíos");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/usuarios/courses/create/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${sessionStorage.getItem("token")}`,
          },
          body: JSON.stringify(credentials),
        }
      );
      if (response.ok) {
        // creacion exitosa, manejar el token de autenticación
        const data = await response.json();
        console.log("Registro exitoso");
        alert("Registro del curso exitoso");
        await setXP();
        fetchUserCourses();
        console.log(JSON.stringify(data));
        closeDialog();
      } else {
        console.error("Datos incorrectos");
      }
    } catch (error) {
      console.error("Error en el servidor", error);
    }
  };

  const setXP = async () => {
    const resultado = await updateUserXP(30); // 50 XP ganados
    if (resultado) {
      console.log("XP actualizada:", resultado);
      alert(
        `Felicidades has ganado experiencia!\nNivel actual:${resultado.nivel}\nExperiencia actual:${resultado.experiencia}`
      );
      // Aquí puedes actualizar el estado o mostrar una notificación
    }
  };

  return (
    <>
      <Dialog open={openDialog} onClose={closeDialog} fullWidth>
        <DialogTitle>CREACION DE CURSO</DialogTitle>
        <DialogContent>
          <Stack spacing={2} margin={2}>
            <TextField
              id="title"
              variant="outlined"
              label="Titulo del curso"
              value={credentials.title}
              onChange={handleChange}
            ></TextField>
            <TextField
              id="description"
              variant="outlined"
              label="Descripcion"
              value={credentials.description}
              onChange={handleChange}
            ></TextField>
            <TextField
              id="subject"
              variant="outlined"
              label="Tema"
              value={credentials.subject}
              onChange={handleChange}
            ></TextField>
            <InputLabel id="simple-tag-selection">Categoría</InputLabel>
            <Select
              labelId="simple-tag-selection"
              name="tag"
              value={credentials.tag}
              label="Categoria"
              onChange={handleSelectChange}
            >
              <MenuItem value="computacion">Ing. en Computación</MenuItem>
              <MenuItem value="ingCivil">Ing. Civil</MenuItem>
              <MenuItem value="ingIndustrial">Ing. Industrial</MenuItem>
              <MenuItem value="ingInformatica">Ing. Informática</MenuItem>
              <MenuItem value="ingElectronica">Ing. en Electrónica</MenuItem>
            </Select>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button variant="contained" onClick={handleSumbit}>
            Finalizar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
