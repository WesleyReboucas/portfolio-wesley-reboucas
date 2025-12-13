import { RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";

export default function ComingSoonPage() {
  return (
    <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-2xl">
        <div className="w-full space-y-6 text-center">
          <div className="space-y-3">
            <h1 className="flex text-4xl font-bold tracking-tighter sm:text-5xl justify-center">
              <RefreshCw className="h-32 w-32 animate-spin" />
            </h1>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              Eita! Essa página ainda está em construção.
            </h1>
            <span className="text-gray-500">
              Tenha paciência, assim que sair, nós avisamos!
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
