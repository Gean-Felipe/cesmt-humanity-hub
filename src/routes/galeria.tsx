import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageHero, meta } from "@/components/site/PageHero";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/galeria")({
  head: () => meta("Galeria — ONG CES-MT", "Registros das ações sociais, oficinas e eventos comunitários da ONG Cristo é o Salvador."),
  component: Galeria,
});

const ITEMS: { id: number; title: string; imageUrl: string; description: string }[] = [
  {
    id: 1,
    title: "Campanha Doe Amor, Doe Cobertor — Aquece Cuiabá",
    imageUrl: "/images/galeria/imgi_40_67365848_2398413000202130_7524592087648436224_n.jpg",
    description: "Entrega solidária de cobertores durante mobilização comunitária da ONG CES-MT em Cuiabá.",
  },
  {
    id: 2,
    title: "Distribuição de Cobertores na Comunidade",
    imageUrl: "/images/galeria/imgi_23_67179972_2398413090202121_4677560401452335104_n.jpg",
    description: "Acolhimento direto à comunidade com entrega de cobertores para enfrentamento dos períodos de frio.",
  },
  {
    id: 3,
    title: "Ação Solidária Aquece Cuiabá",
    imageUrl: "/images/galeria/imgi_24_67630048_2398413186868778_1597004265266610176_n.jpg",
    description: "Equipe de apoio e voluntários mobilizados para distribuir cobertores às famílias atendidas.",
  },
  {
    id: 4,
    title: "Atendimento e Entrega de Cobertores",
    imageUrl: "/images/galeria/imgi_25_67901632_2398413253535438_7430061188903337984_n.jpg",
    description: "Registro do atendimento presencial realizado pela ONG CES-MT durante a campanha de cobertores.",
  },
  {
    id: 5,
    title: "Distribuição de Frutas, Verduras e Itens Essenciais",
    imageUrl: "/images/galeria/imgi_34_513906419_24017430807873704_2801667791416435920_n.jpg",
    description: "Atendimento às famílias cadastradas com entrega de alimentos frescos e itens de uso diário.",
  },
  {
    id: 6,
    title: "Ação de Segurança Alimentar na Sede",
    imageUrl: "/images/galeria/imgi_35_513881206_24017430774540374_4490550060981118365_n.jpg",
    description: "Distribuição direta de cestas de hortaliças e suprimentos promovida pela frente de segurança alimentar.",
  },
  {
    id: 7,
    title: "Entrega de Alimentos às Famílias Cadastradas",
    imageUrl: "/images/galeria/imgi_36_514345777_24017430784540373_6194574498334889781_n.jpg",
    description: "Acolhimento semanal voltado à segurança alimentar de famílias acompanhadas pela instituição.",
  },
  {
    id: 8,
    title: "Apoio Solidário às Famílias Atendidas",
    imageUrl: "/images/galeria/imgi_37_514129829_24017430717873713_6302380868680816481_n.jpg",
    description: "Registro das entregas realizadas com respeito e proximidade junto à comunidade local.",
  },
  {
    id: 9,
    title: "Atendimento Semanal do Projeto Alimentar",
    imageUrl: "/images/galeria/imgi_38_513684247_24017430837873701_4795398329581094983_n.jpg",
    description: "Ação contínua de fortalecimento alimentar e cuidado humano desenvolvida pela equipe da CES-MT.",
  },
];

function Galeria() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shown = ITEMS;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % shown.length));
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSelectedIndex((prev) => (prev === null ? null : (prev - 1 + shown.length) % shown.length));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, shown.length]);

  const activeItem = selectedIndex !== null ? shown[selectedIndex] : null;

  return (
    <>
      <PageHero eyebrow="Galeria" title="Registros de quem faz acontecer.">
        Confira os registros oficiais das ações comunitárias da ONG CES-MT.
      </PageHero>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((i, idx) => (
            <figure key={i.id}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Ampliar imagem: ${i.title}`}
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-lg border border-border bg-surface text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy cursor-pointer"
              >
                <img
                  src={i.imageUrl}
                  alt={i.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
              </button>
              <figcaption className="mt-3">
                <p className="font-semibold text-navy">{i.title}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <Dialog open={selectedIndex !== null} onOpenChange={(open) => !open && setSelectedIndex(null)}>
          <DialogContent className="max-w-4xl border-border bg-card p-4 sm:p-6">
            {activeItem && selectedIndex !== null && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 pr-8">
                  <div>
                    <DialogTitle className="text-lg font-semibold text-navy">
                      {activeItem.title}
                    </DialogTitle>
                    <DialogDescription className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Foto {selectedIndex + 1} de {shown.length}
                    </DialogDescription>
                  </div>
                </div>
                <div className="relative flex items-center justify-center overflow-hidden rounded-lg bg-surface">
                  <img
                    src={activeItem.imageUrl}
                    alt={activeItem.title}
                    className="max-h-[70vh] w-auto object-contain"
                  />
                  {shown.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => setSelectedIndex((selectedIndex - 1 + shown.length) % shown.length)}
                        aria-label="Foto anterior"
                        className="absolute left-3 grid h-10 w-10 place-items-center rounded-full bg-navy/85 text-primary-foreground transition-colors hover:bg-cta cursor-pointer"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedIndex((selectedIndex + 1) % shown.length)}
                        aria-label="Próxima foto"
                        className="absolute right-3 grid h-10 w-10 place-items-center rounded-full bg-navy/85 text-primary-foreground transition-colors hover:bg-cta cursor-pointer"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{activeItem.description}</p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </section>
    </>
  );
}
