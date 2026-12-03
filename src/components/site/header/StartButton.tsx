import Link from "next/link";
import { cn } from "@/lib/utils";

type StartButtonProps = {
  href: string;
  label: string;
  onStartNow?: () => void;
  className?: string;
};

export function StartButton({ href, label, onStartNow, className }: StartButtonProps) {
  const styles = cn("cursor-pointer", className);
  return onStartNow
    ? <button type="button" onClick={onStartNow} className={styles}>{label}</button>
    : <Link href={href} className={styles}>{label}</Link>;
}
