import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-soft-black px-6 text-off-white">
      <div className="max-w-lg text-center">
        <p className="label text-medium-gray">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Página não encontrada
        </h1>
        <p className="mt-4 text-base leading-relaxed text-light-gray">
          O endereço informado não existe ou ainda não está disponível.
        </p>
        <Link
          className="mt-8 inline-flex min-h-11 items-center justify-center rounded-button bg-white px-5 text-sm font-medium text-black transition-opacity duration-default hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          href="/pt"
        >
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}

