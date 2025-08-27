import { useState } from "react";
import {
  Dialog,
  Button,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export const RegisterForm = ({
  openDialog,
  closeDialog,
  openLoginForm,
}: any) => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    name: "",
    nickname: "",
  });

  // Función para manejar los cambios en los campos de texto
  const handleChange = (e: any) => {
    setCredentials({
      ...credentials,
      [e.target.id]: e.target.value, // Actualiza el campo correspondiente
    });
  };

  const handleSumbit = async (e: any) => {
    e.preventDefault();
    if (
      credentials.email == "" ||
      credentials.name == "" ||
      credentials.nickname == "" ||
      credentials.password == ""
    ) {
      alert("Faltan campos por llenar");
      return;
    }
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/usuarios/register/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(credentials),
        }
      );
      if (response.ok) {
        // Login exitoso, manejar el token de autenticación
        const data = await response.json();
        console.log("Registro exitoso");
        alert("El registro fué exitoso");
        console.log(JSON.stringify(data));
        closeDialog();
      } else {
        console.error("Hubo un problema al registrar la cuenta");
      }
    } catch (error) {
      console.error(
        "Hubo un error al establecer conexión con el servidor",
        error
      );
    }
  };

  return (
    <>
      <Dialog open={openDialog} onClose={closeDialog} fullWidth>
        <DialogTitle>REGISTRO DE CUENTA</DialogTitle>
        <DialogContent>
          <Stack spacing={2} margin={2}>
            <TextField
              id="name"
              variant="outlined"
              label="Nombre Completo"
              value={credentials.name}
              onChange={handleChange}
            ></TextField>
            <TextField
              id="email"
              variant="outlined"
              label="Correo"
              value={credentials.email}
              onChange={handleChange}
            ></TextField>
            <TextField
              id="nickname"
              variant="outlined"
              label="UserName"
              value={credentials.nickname}
              onChange={handleChange}
            ></TextField>
            <TextField
              id="password"
              type="password"
              label="Password"
              value={credentials.password}
              onChange={handleChange}
            ></TextField>
          </Stack>
          <DialogContentText>
            <Stack spacing={2} margin={2}>
              <Typography>Ya tienes una cuenta?</Typography>
              <Button
                color="success"
                onClick={() => {
                  closeDialog();
                  openLoginForm();
                }}
                variant="outlined"
              >
                Iniciar Sesión
              </Button>
            </Stack>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant="contained" onClick={handleSumbit}>
            Aceptar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
