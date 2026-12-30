import type { Slug } from "./tipos";

export interface Trilha {
  slug: Slug;
  titulo: string;
  descricao: string;
  icone: string;
  cor: string;
  /** Temas em ordem. Os 3 primeiros já vêm prontos; os demais são gerados pelo Gemini. */
  temas: string[];
}

export const LICOES_PRONTAS = 3;

export const TRILHAS: Trilha[] = [
  {
    slug: "logica",
    titulo: "Lógica de Programação",
    descricao: "Variáveis, Se/Senão e repetições",
    icone: "{ }",
    cor: "#111113",
    temas: [
      "Variáveis",
      "Condicionais Se/Senão",
      "Laços de repetição",
      "Operadores lógicos E e OU",
      "Contadores e acumuladores",
      "Listas em pseudocódigo",
    ],
  },
  {
    slug: "python",
    titulo: "Python na Prática",
    descricao: "Comandos, listas e funções",
    icone: ">>>",
    cor: "#111113",
    temas: [
      "Variáveis e print em Python",
      "Listas em Python",
      "Funções em Python",
      "if, elif e else em Python",
      "Laço for em Python",
      "Dicionários em Python",
    ],
  },
  {
    slug: "html5",
    titulo: "HTML5 Essencial",
    descricao: "Estrutura, textos, links e formulários",
    icone: "</>",
    cor: "#111113",
    temas: [
      "Estrutura de uma página HTML",
      "Textos e links em HTML",
      "Formulários em HTML",
      "Imagens e texto alternativo",
      "Listas em HTML",
      "Tags semânticas do HTML5",
    ],
  },
];

export const buscarTrilha = (slug: string) => TRILHAS.find((t) => t.slug === slug);
