import { catalogHomeSections, type CatalogHomeSections } from "@/lib/site/locales/pt-BR/catalogHomeSections";
import Link from "next/link";
import { catalogBySlug } from "@/lib/catalog/pages";
import { Arrow } from "../CatalogHero";
import { CatalogIcon } from "./CatalogIcon";

export function PageCard({ slug, title, topics , localized = catalogHomeSections.pageCard }: { slug: string; title: string; topics: string[] ; localized?: CatalogHomeSections["pageCard"] }) {
  const entry = catalogBySlug.get(slug);
  if (!entry) return null;

  return (
    <div className="wrap">
      <Link className="more rv" href={"/" + slug} prefetch={false}>
        <span className="more__ic"><CatalogIcon name={entry.icon} /></span>
        <span className="more__t">
          <small>{localized.fullPage}</small>
          <b>{title}</b>
          <span className="more__chips">{topics.map((topic) => <i key={topic}>{topic}</i>)}</span>
        </span>
        <span className="more__go"><span>{localized.openPage}</span><Arrow /></span>
      </Link>
    </div>
  );
}
