import { Fragment, type CSSProperties } from "react";

function words(text: string, offset: number) {
  return text.split(" ").map((word, index) => (
    <Fragment key={index}>
      <span className="sw" style={{ "--i": offset + index } as CSSProperties}>{word}</span>{" "}
    </Fragment>
  ));
}

export function SplitHeading({ id, lines, extraClass }: { id: string; lines: [string, string]; extraClass?: string }) {
  return (
    <h2 id={id} className={"h2 split" + (extraClass ? " " + extraClass : "")} aria-label={lines.join(" ")}>
      <span aria-hidden="true">{words(lines[0], 0)}<em>{words(lines[1], lines[0].split(" ").length)}</em></span>
    </h2>
  );
}
