import { useQuery } from "@tanstack/react-query";

async function checkHealth({ signal }: { signal: AbortSignal }) {
  const response = await fetch("/v1/health", { signal });
  if (!response.ok || (await response.json()).status !== "ok") {
    throw new Error("API indisponible");
  }
  return true;
}

export default function App() {
  const { status } = useQuery({
    queryKey: ["health"],
    queryFn: checkHealth,
    retry: false,
    refetchInterval: 10000,
  });

  const [color, label] = {
    pending: ["bg-slate-400", "Connexion en cours…"],
    success: ["bg-emerald-500", "API connectée"],
    error: ["bg-red-500", "API indisponible"],
  }[status];

  return (
    <main className="grid min-h-dvh place-items-center bg-teal-50/60 p-6 text-slate-900">
      <section className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Med<span className="text-teal-700">RDV</span>
        </h1>
        <p className="mt-3 text-slate-600">Gestion des rendez-vous médicaux</p>
        <p role="status" className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm shadow-sm">
          <span className={`size-2 rounded-full ${color}`} />
          {label}
        </p>
      </section>
    </main>
  );
}
