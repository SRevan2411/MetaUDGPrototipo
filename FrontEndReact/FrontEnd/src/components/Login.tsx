import {
  Dialog,
  Button,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Stack,
  TextField,
} from "@mui/material";

export const Login = ({ openDialog, closeDialog }: any) => {
  return (
    <>
      <Dialog open={openDialog} onClose={closeDialog} fullWidth>
        <DialogTitle>INICIAR SESION</DialogTitle>
        <DialogContent>
          <Stack spacing={2} margin={2}>
            <TextField variant="outlined" label="Correo"></TextField>
            <TextField type="password" label="Password"></TextField>
          </Stack>
          <DialogContentText>
            No tienes una cuenta? Registrate!
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant="contained">Aceptar</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
