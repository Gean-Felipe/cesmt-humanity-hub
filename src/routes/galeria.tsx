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
    title: "Mobilização e Estrutura na Praça Comunitária",
    imageUrl: "/images/galeria/acao-comunitaria-01.jpg",
    description: "Vista panorâmica da estrutura montada em espaço aberto para acolhimento das famílias e recreação infantil comunitária.",
  },
  {
    id: 2,
    title: "Oficina de Recreação e Convivência Infantil",
    imageUrl: "/images/galeria/acao-comunitaria-02.jpg",
    description: "Espaço lúdico preparado para estimular a socialização, o brincar seguro e a integração das crianças atendidas.",
  },
  {
    id: 3,
    title: "Atividades Lúdicas e Integração de Jovens",
    imageUrl: "/images/galeria/acao-comunitaria-03.jpg",
    description: "Dinâmica recreativa ao ar livre promovendo lazer, movimento e convivência saudável entre crianças e adolescentes da comunidade.",
  },
  {
    id: 4,
    title: "Ação Social de Lazer e Cidadania para Famílias",
    imageUrl: "/images/galeria/acao-comunitaria-04.jpg",
    description: "Atendimento social aberto à comunidade, reunindo pais, responsáveis e crianças em um dia de cuidado e lazer gratuito.",
  },
  {
    id: 5,
    title: "Acolhimento Infantil na Piscina de Bolinhas",
    imageUrl: "/images/galeria/acao-comunitaria-05.jpg",
    description: "Registro aproximado do cuidado e da alegria proporcionados às crianças em situação de vulnerabilidade durante a ação social.",
  },
  {
    id: 6,
    title: "Encontro Comunitário com as Famílias",
    imageUrl: "/images/galeria/acao-comunitaria-06.jpg",
    description: "Participação expressiva das famílias da comunidade compartilhando momentos de lazer, união e fortalecimento de vínculos.",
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
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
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
