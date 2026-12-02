import Image, { type ImageProps } from "next/image";
import { homeImageSizes } from "@/assets/home-image-sizes";

type HomeAssetImageProps = Omit<ImageProps, "src" | "width" | "height" | "fill" | "unoptimized"> & {
  src: string;
};

export function HomeAssetImage({ src, alt, loading = "eager", ...props }: HomeAssetImageProps) {
  const size = homeImageSizes[src];
  if (!size) throw new Error("Missing dimensions for home image " + src);

  return <Image src={src} alt={alt} width={size[0]} height={size[1]} unoptimized loading={loading} {...props} />;
}
