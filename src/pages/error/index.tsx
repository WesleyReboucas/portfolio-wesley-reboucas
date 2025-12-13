import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-2xl">
        <div className="w-full space-y-6 text-center">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl animate-bounce">
              404
            </h1>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              Oops! Página não encontrada
            </h1>
            <span className="text-gray-500">
              Parece que a página que você tentou acessar não existe.
            </span>
          </div>
          <Link
            to="/"
            className="inline-flex h-10 items-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground "
          >
            Voltar para o Painel
          </Link>
        </div>
      </div>
    </div>
  );
}
