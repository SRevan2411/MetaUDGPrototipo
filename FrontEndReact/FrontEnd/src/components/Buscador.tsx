import { TextField } from "@mui/material";

export const Buscador = ({ onSubmit, valorInput, changeContent }: any) => {
  return (
    <form action="" onSubmit={onSubmit}>
      <TextField
        value={valorInput}
        label="Ingrese texto"
        onChange={(event) => changeContent(event)}
      ></TextField>
    </form>
  );
};
