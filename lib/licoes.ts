import type { Licao, Slug } from "./tipos";

function licao(
  titulo: string,
  texto: string,
  codigo: string,
  quiz: [pergunta: string, opcoes: string[], correta: number, feedback: string],
  blocos: [enunciado: string, ordem: string[], embaralhados: string[]],
  desafio: [cenario: string, opcoes: string[], correta: number, feedback: string],
): Licao {
  return {
    titulo,
    explicacao: { texto, codigo_exemplo: codigo },
    atividade_quiz: {
      pergunta: quiz[0],
      opcoes: quiz[1],
      indice_correto: quiz[2],
      explicacao_feedback: quiz[3],
    },
    atividade_blocos: {
      enunciado: blocos[0],
      ordem_correta: blocos[1],
      blocos_embaralhados: blocos[2],
    },
    atividade_desafio: {
      cenario: desafio[0],
      opcoes: desafio[1],
      indice_correto: desafio[2],
      explicacao_feedback: desafio[3],
    },
  };
}

export const LICOES: Record<Slug, Licao[]> = {
  logica: [
    licao(
      "Variáveis: guardando informações",
      "Uma variável é uma caixa com etiqueta. Você guarda um valor nela e usa o nome para consultar ou trocar esse valor depois.",
      'preco ← 50\npreco ← 40\nescreva(preco)   // mostra 40',
      [
        "Um carrinho começa com total ← 10. Depois vem total ← total + 5. Quanto vale total?",
        ["5", "15", "10"],
        1,
        "O computador calcula o lado direito (10 + 5) e guarda o resultado em total.",
      ],
      [
        "Guarde o valor 3 em uma variável chamada itens:",
        ["itens", "←", "3"],
        ["3", "itens", "=?", "←"],
      ],
      [
        "Num app de entregas, o frete aparece errado:\n\nfrete ← 8\ntotal ← 30 + frete\nfrete ← 12\nescreva(total)\n\nO frete novo é 12, mas o total mostra 38. Como corrigir?",
        [
          "Calcular o total depois de atualizar o frete.",
          "Mudar o nome da variável total.",
          "Escrever o total duas vezes.",
        ],
        0,
        "A conta usa o valor que a variável tinha naquele momento. Ela não se recalcula sozinha.",
      ],
    ),
    licao(
      "Se/Senão: tomando decisões",
      "Com Se/Senão o programa escolhe um caminho. Se a condição for verdadeira, faz uma coisa; senão, faz outra.",
      'se idade >= 18 então\n  escreva("Liberado")\nsenão\n  escreva("Bloqueado")\nfimse',
      [
        'Com saldo ← 20, o que aparece?\n\nse saldo > 20 então escreva("A")\nsenão escreva("B")',
        ["A", "B", "A e B"],
        1,
        "20 não é maior que 20. Para incluir o 20, seria preciso usar >=.",
      ],
      [
        "Monte a condição: se a nota for 7 ou mais…",
        ["se", "nota", ">=", "7", "então"],
        ["7", "então", "nota", "se", ">=", "<"],
      ],
      [
        "A loja dá frete grátis em compras a partir de R$ 100. O código usa:\n\nse total > 100 então frete ← 0\n\nUm cliente com R$ 100 pagou frete. O que corrigir?",
        ["Trocar > por >=.", "Trocar > por <.", "Trocar 100 por 1000."],
        0,
        '"A partir de 100" inclui o próprio 100, então o operador certo é >=.',
      ],
    ),
    licao(
      "Laços: repetindo sem copiar",
      "Um laço repete um bloco de comandos. Use o Para quando souber quantas vezes repetir, e o Enquanto quando depender de uma condição.",
      "para i de 1 até 3 faça\n  escreva(i)\nfimpara\n// mostra 1, 2, 3",
      [
        "Quantas vezes a mensagem aparece?\n\npara i de 1 até 5 faça\n  escreva(\"Oi\")\nfimpara",
        ["4", "5", "6"],
        1,
        "O laço vai de 1 até 5, incluindo os dois: 5 repetições.",
      ],
      [
        "Monte um laço que repete 10 vezes:",
        ["para", "i", "de 1", "até 10", "faça"],
        ["até 10", "i", "faça", "de 1", "para", "se"],
      ],
      [
        "Este código travou o sistema:\n\nc ← 1\nenquanto c <= 3 faça\n  escreva(c)\nfimenquanto\n\nPor quê?",
        [
          "Falta aumentar c dentro do laço.",
          "O número 3 é pequeno demais.",
          "Não se pode escrever dentro de um laço.",
        ],
        0,
        "Sem c ← c + 1, a condição continua verdadeira para sempre.",
      ],
    ),
  ],
  python: [
    licao(
      "Guardando informações com Variáveis",
      "No Python, uma variável é como uma caixa com etiqueta onde você guarda um dado. Basta dar um nome e usar o sinal de igual (=).",
      'nome_cliente = "Ana"\nidade = 28\nprint(nome_cliente)',
      [
        "Você precisa guardar o preço de um produto (49.90) no sistema da loja. Qual linha está correta?",
        ["preco == 49.90", "preco = 49.90", "49.90 = preco"],
        1,
        "Usamos um único sinal de igual (=) para atribuir um valor. O == serve para comparar.",
      ],
      [
        'Monte o código que guarda a cidade "Fortaleza" e a exibe na tela:',
        ["cidade", "=", '"Fortaleza"', "print(cidade)"],
        ["print(cidade)", "=", '"Fortaleza"', "cidade"],
      ],
      [
        "Um colega escreveu este código para exibir um desconto, mas deu erro:\n\nvalor = 100\nprint(desconto)\n\nO que está faltando?",
        [
          "Criar a variável desconto antes de exibi-la.",
          "Colocar aspas em volta do número 100.",
          "Escrever PRINT em letras maiúsculas.",
        ],
        0,
        "O Python não consegue exibir uma variável que ainda não foi criada.",
      ],
    ),
    licao(
      "Listas: vários itens num só lugar",
      "Uma lista guarda vários valores em ordem, entre colchetes. A contagem começa no zero, e append adiciona um item no final.",
      'frutas = ["uva", "caju"]\nfrutas.append("manga")\nprint(frutas[0])  # uva',
      [
        'Com nomes = ["Bia", "Caio", "Davi"], o que nomes[1] retorna?',
        ["Bia", "Caio", "Davi"],
        1,
        "A contagem começa em 0: Bia é 0 e Caio é 1.",
      ],
      [
        'Adicione "café" à lista compras:',
        ["compras", ".append(", '"café"', ")"],
        ['"café"', ")", "compras", ".append(", ".add("],
      ],
      [
        "Este código deu IndexError:\n\nnotas = [8, 9, 10]\nprint(notas[3])\n\nQual é a correção para exibir a última nota?",
        ["Usar notas[-1].", "Usar notas[4].", "Trocar os colchetes por parênteses."],
        0,
        "Com 3 itens, os índices vão de 0 a 2. O índice -1 pega sempre o último.",
      ],
    ),
    licao(
      "Funções: código reutilizável",
      "Uma função é um bloco com nome que você usa quantas vezes quiser. Crie com def e devolva o resultado com return.",
      "def dobro(n):\n    return n * 2\n\nprint(dobro(4))  # 8",
      [
        "Qual palavra cria uma função em Python?",
        ["function", "def", "func"],
        1,
        "Em Python usamos def, seguido do nome, parênteses e dois-pontos.",
      ],
      [
        "Monte o começo de uma função que soma dois números:",
        ["def", "somar", "(a, b)", ":"],
        ["(a, b)", ":", "somar", "def", "return"],
      ],
      [
        "O total aparece como None:\n\ndef total(preco, qtd):\n    preco * qtd\n\nprint(total(10, 3))\n\nO que falta?",
        [
          "Colocar return antes de preco * qtd.",
          "Colocar aspas nos números.",
          "Chamar a função duas vezes.",
        ],
        0,
        "Sem return, a função faz a conta, descarta o resultado e devolve None.",
      ],
    ),
  ],
  html5: [
    licao(
      "O esqueleto de uma página",
      "Toda página HTML tem um head, com informações sobre ela, e um body, com o que aparece na tela.",
      "<!DOCTYPE html>\n<html>\n  <head><title>Loja</title></head>\n  <body><h1>Olá!</h1></body>\n</html>",
      [
        "Onde fica o conteúdo que o visitante vê?",
        ["No <head>", "No <body>", "No <title>"],
        1,
        "O <body> guarda o conteúdo visível. O <head> guarda informações sobre a página.",
      ],
      [
        "Crie o título principal da página:",
        ["<h1>", "Minha Loja", "</h1>"],
        ["</h1>", "Minha Loja", "<title>", "<h1>"],
      ],
      [
        'A aba do navegador mostra o endereço do arquivo em vez de "Padaria Sol". O que fazer?',
        [
          "Adicionar <title>Padaria Sol</title> no <head>.",
          "Adicionar <h1>Padaria Sol</h1> no <body>.",
          "Renomear a tag <body>.",
        ],
        0,
        "O texto da aba vem da tag <title>, que fica dentro do <head>.",
      ],
    ),
    licao(
      "Textos e links",
      "Use p para parágrafos e a para links. O atributo href diz para onde o link leva.",
      '<p>Fale com a gente.</p>\n<a href="https://exemplo.com">\n  Visitar site\n</a>',
      [
        "Qual atributo define o destino de um link?",
        ["src", "href", "link"],
        1,
        "href indica o destino do link. src é usado em imagens e scripts.",
      ],
      [
        "Monte um link para a página de contato:",
        ["<a", 'href="contato.html"', ">", "Contato", "</a>"],
        ["Contato", ">", "</a>", 'href="contato.html"', "<a", "src="],
      ],
      [
        'O cliente quer que o link do Instagram abra em outra aba:\n\n<a href="https://instagram.com">Instagram</a>\n\nO que acrescentar?',
        [
          'target="_blank" rel="noopener"',
          'open="new"',
          'type="aba"',
        ],
        0,
        'target="_blank" abre em nova aba, e rel="noopener" protege a página de origem.',
      ],
    ),
    licao(
      "Formulários",
      "O form agrupa campos. Cada input deve ter um label, e o atributo type define o tipo de dado esperado.",
      '<form>\n  <label for="nome">Nome</label>\n  <input id="nome" type="text">\n  <button>Enviar</button>\n</form>',
      [
        "Qual type faz o celular mostrar um teclado próprio para e-mail?",
        ['type="text"', 'type="email"', 'type="mail"'],
        1,
        'type="email" ajusta o teclado e ainda valida o formato.',
      ],
      [
        "Monte um campo de senha obrigatório:",
        ["<input", 'type="password"', "required", ">"],
        ["required", ">", "<input", 'type="password"', "<label"],
      ],
      [
        'Ao tocar no texto "Telefone", o campo não é selecionado:\n\n<label>Telefone</label>\n<input id="tel" type="tel">\n\nComo resolver?',
        [
          'Adicionar for="tel" no label.',
          "Trocar o label por um parágrafo.",
          'Trocar type="tel" por type="text".',
        ],
        0,
        "O for do label precisa ser igual ao id do campo. Isso também ajuda leitores de tela.",
      ],
    ),
  ],
};
