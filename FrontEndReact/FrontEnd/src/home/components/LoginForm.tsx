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

import { useState } from "react";

export const LoginForm = ({
  openDialog,
  closeDialog,
  onLoginSuccess,
  openRegisterDialog,
}: any) => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  // Función para manejar los cambios en los campos de texto
  const handleChange = (e: any) => {
    setCredentials({
      ...credentials,
      [e.target.id]: e.target.value, // Actualiza el campo correspondiente
    });
  };

  const handleSubmit = async (e: any) => {
    console.log("Email:", credentials.email);
    console.log("Password:", credentials.password);
    // Aquí podrías hacer la llamada a la API para el login
    if (credentials.email == "" || credentials.password == "") {
      alert("Faltan campos por llenar");
      return;
    }
    e.preventDefault();
    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/usuarios/login/",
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
        sessionStorage.setItem("token", data.token); // Guardar el token en el localStorage
        console.log("Login exitoso");
        console.log(data.token);
        alert("Bienvenido de vuelta!");
        onLoginSuccess();
        closeDialog();
      } else {
        console.error("Credenciales incorrectas");
        alert("Las credenciales son incorrectas");
      }
    } catch (error) {
      console.error("Error en el servidor", error);
      alert("Hubo un error al intentar establecer conexión con el servidor");
    }
  };
  return (
    <>
      <Dialog open={openDialog} onClose={closeDialog} fullWidth>
        <DialogTitle>INICIAR SESION</DialogTitle>
        <DialogContent>
          <Stack spacing={2} margin={2}>
            <TextField
              variant="outlined"
              label="Correo"
              id="email"
              value={credentials.email}
              onChange={handleChange}
            ></TextField>
            <TextField
              type="password"
              label="Password"
              id="password"
              value={credentials.password}
              onChange={handleChange}
            ></TextField>
          </Stack>
          <DialogContentText>
            <Stack spacing={2} margin={2}>
              <Typography>No tienes una cuenta?</Typography>
              <Button
                color="success"
                onClick={() => {
                  closeDialog();
                  openRegisterDialog();
                }}
                variant="outlined"
              >
                Registrate!
              </Button>
            </Stack>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant="contained" onClick={handleSubmit}>
            Aceptar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
