import Image from "next/image";

type TrackOrderLinkProps = {
  label: string;
  mobile?: boolean;
  onClick?: () => void;
};

export function TrackOrderLink({ label, mobile = false, onClick }: TrackOrderLinkProps) {
  return (
    <a
      href="https://orders.mundpay.com/"
      target="_blank"
      rel="noopener"
      onClick={onClick}
      className={mobile
        ? "flex min-h-13 items-center justify-center gap-2 rounded-full bg-mundpay-lime px-5 text-center text-mundpay-ink transition hover:brightness-105"
        : "flex h-10 min-w-[166px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-mundpay-lime px-4 text-mundpay-ink shadow-[0_0_26px_rgba(162,208,53,0.18)] transition hover:brightness-105"}
    >
      <Image src="/assets/icons/track-order.svg" alt="" width={16} height={16} className="size-4 shrink-0" />
      {label}
    </a>
  );
}
