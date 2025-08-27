export const Gif = ({ gif }: any) => {
  return (
    <img
      style={{ borderRadius: "8px", width: "100%" }}
      key={gif.id}
      src={gif.images.fixed_height.url}
      alt={gif.title}
    />
  );
};
