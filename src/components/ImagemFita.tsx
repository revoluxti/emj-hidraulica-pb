// Espaço de imagem de cada seção: no máximo 300 x 200 px, preso com dois pedaços de fita.
type Props = { src: string; alt: string };

export function ImagemFita({ src, alt }: Props) {
  return (
    <div className="imagem-fita">
      <img src={src} alt={alt} width={300} height={200} />
    </div>
  );
}
