export function CatalogIcon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <span aria-hidden="true" className="inline-block shrink-0 bg-current [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
      style={{ width: size, height: size, maskImage: "url(/assets/catalog/icons/" + name + ".svg)" }} />
  );
}
