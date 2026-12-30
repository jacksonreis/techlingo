import Link from "next/link";
import { TRILHAS } from "@/lib/trilhas";
import s from "./ListaTrilhas.module.css";

/** Os 3 cards. Na primeira visita levam direto à lição; depois, ao mapa. */
export default function ListaTrilhas({ destino }: { destino: "licao" | "mapa" }) {
  return (
    <ul className={s.lista}>
      {TRILHAS.map((t) => (
        <li key={t.slug}>
          <Link
            href={destino === "licao" ? `/licao/${t.slug}/1` : `/trilha/${t.slug}`}
            prefetch={false}
            className={s.card}
          >
            <span className={s.icone} aria-hidden>{t.icone}</span>
            <span className={s.texto}>
              <strong>{t.titulo}</strong>
              <small>{t.descricao}</small>
            </span>
            <span aria-hidden>›</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
