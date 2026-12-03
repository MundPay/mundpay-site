import { catalogHomeSections, type CatalogHomeSections } from "@/lib/site/locales/pt-BR/catalogHomeSections";
import Image from "next/image";
export function AiPrompts({ localized = catalogHomeSections.aiPrompts, promptText }: { localized?: CatalogHomeSections["aiPrompts"]; promptText: string }) {
  const prompt = encodeURIComponent(promptText);
  const providers = [
    { title: "Claude", logo: "claude.svg", href: "https://claude.ai/new?q=" },
    { title: "ChatGPT", logo: "openai.svg", href: "https://chatgpt.com/?q=" },
    { title: localized.googleAiMode, mark: "G", href: "https://www.google.com/search?udm=50&q=" },
    { title: "Perplexity", mark: "P", href: "https://www.perplexity.ai/search?q=" },
  ];
  return (
    <div className="askia blur-in [--d:760ms]">
      <span>{localized.askAi}</span>
      <div>
        {providers.map(({ title, logo, mark, href }) => (
          <a href={href + prompt} target="_blank" rel="noopener noreferrer" key={title}>
            {logo ? <Image src={"/assets/catalog/brands/" + logo} alt="" width={15} height={15} /> : <b aria-hidden="true">{mark}</b>}
            {title}
          </a>
        ))}
      </div>
    </div>
  );
}
