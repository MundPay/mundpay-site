import { redirect } from "next/navigation";
import { auth, signIn } from "@/auth";

// Usa só o caminho do callbackUrl (ex.: "/relatorios?x=1") — nunca redireciona para outro site.
function internalPath(callbackUrl?: string): string {
  if (!callbackUrl) return "/";
  try {
    const url = new URL(callbackUrl, "http://internal");
    return `${url.pathname}${url.search}` || "/";
  } catch {
    return "/";
  }
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const { callbackUrl } = await searchParams;
  const redirectTo = internalPath(callbackUrl);

  const session = await auth();
  if (session?.user) redirect(redirectTo);

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <h1 className="text-2xl font-semibold">MundPay App</h1>
        <p className="mt-2 text-sm text-zinc-500">Entre com sua conta MundPay para continuar.</p>
        <form
          className="mt-6"
          action={async () => {
            "use server";
            await signIn("authentik", { redirectTo });
          }}
        >
          <button
            type="submit"
            className="w-full rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Entrar com MundPay
          </button>
        </form>
      </div>
    </main>
  );
}
