import { Gif } from "./Gif";
import { ImageList } from "@mui/material";
import { ImageListItem } from "@mui/material";

export const GridGifs = ({ gifs }: any) => {
  return (
    <>
      <ImageList cols={3}>
        {gifs.map((gif: { id: any }) => (
          <ImageListItem key={gif.id}>
            <Gif gif={gif} />
          </ImageListItem>
        ))}
      </ImageList>
    </>
  );
};
