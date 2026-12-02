import Script from "next/script";

export function GoogleTagManager({ containerId }: { containerId: string | undefined }) {
  if (!containerId || !/^GTM-[A-Z0-9]+$/.test(containerId)) return null;

  return (
    <>
      <Script id="mundpay-gtm" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
var script = document.createElement("script");
script.async = true;
script.src = "https://www.googletagmanager.com/gtm.js?id=${containerId}";
document.head.appendChild(script);`}
      </Script>
      <noscript>
        <iframe
          title="Google Tag Manager"
          src={`https://www.googletagmanager.com/ns.html?id=${containerId}`}
          height={0}
          width={0}
          hidden
        />
      </noscript>
    </>
  );
}
