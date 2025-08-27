import { useState } from "react";

export const useSearchGifs = () => {
  //hooks
  const [valorInput, setValorInput] = useState("default");
  const [gifs, setGifs] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  //funciones
  const changeContent = (evento: any) => {
    //console.log(evento.target.value);
    setValorInput(evento.target.value);
  };

  //Consumo api
  const getGifs = async (query: any) => {
    const url = `https://api.giphy.com/v1/gifs/search?api_key=2mSOK3hclgFUFeiyl3D9gjs4c9WEhdlL&q=${query}`;
    setLoading(true);
    const response = await fetch(url);
    const data = await response.json();
    setLoading(false);
    return data.data;
  };

  const onSubmit = async (evento: any) => {
    evento.preventDefault();
    const gifs = await getGifs(valorInput);
    setGifs(gifs);
    console.log(gifs);
  };

  return {
    onSubmit,
    changeContent,
    valorInput,
    gifs,
    loading,
  };
};
