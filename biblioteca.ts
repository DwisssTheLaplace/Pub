// Eduardo Fernando de Almeida Loschi RA: 2509964
// João Vitor Quirino Ramos RA: 2526428
// Enzo Tavares Andutta de Souza RA: 2500507
// Miguel henrique Oliveira RA: 2501000
// Andre Almeida de Oliveira RA: 2501296

// Sistema de emprestimo de livros (biblioteca)

import * as fs from "fs";
import * as path from "path";
import * as readline from "readline";
import { stdin as input, stdout as output } from "process";
import * as moment from "moment"; // Para manipulação de datas

const rl = readline.createInterface({ input, output });

function ask(q: string): Promise<string> {
  return new Promise<string>((resolve) => rl.question(q, resolve));
}

type livro = {
  nome: string;
  autor: string;
  generoPrinc: string;
  estoq: number;
};

type emprestimo = {
  nome: string;
  cpf: string;
  numero: string;
  livro: string;
  dataRetirada: string;
  dataDevolucao: string;
};

let livro1: livro = {
  nome: "O Mundo Perdido",
  autor: "Michael Crichton",
  generoPrinc: "Ficção científica",
  estoq: 3,
};

let livro2: livro = {
  nome: "A Oração dos Miseráveis",
  autor: "Michael Crichton",
  generoPrinc: "Ficção científica",
  estoq: 2,
};

let livro3: livro = {
  nome: "Jurassic Park",
  autor: "Michael Crichton",
  generoPrinc: "Ficção científica",
  estoq: 4,
};

// Função para exibir o estoque atual
function estoque() {
  console.log(`===== ESTOQUE =====`);
  console.log(`1 - ${livro1.nome}, unidades disponíveis: ${livro1.estoq}.`);
  console.log(`2 - ${livro2.nome}, unidades disponíveis: ${livro2.estoq}.`);
  console.log(`3 - ${livro3.nome}, unidades disponíveis: ${livro3.estoq}.`);
}

// Função para registrar um empréstimo em CSV
async function registrarEmprestimo(emprestimo: emprestimo) {
  const arquivoCSV = path.join(__dirname, "emprestimos.csv");

  // Verifica se o arquivo CSV existe
  let existeArquivo = fs.existsSync(arquivoCSV);

  // Se o arquivo não existir, cria um cabeçalho
  if (!existeArquivo) {
    const cabecalho = "Nome,CPF,Numero,Livro,Data Retirada,Data Devolucao\n";
    fs.writeFileSync(arquivoCSV, cabecalho);
  }

  // Dados do empréstimo
  const dadosEmprestimo = `${emprestimo.nome},${emprestimo.cpf},${emprestimo.numero},${emprestimo.livro},${emprestimo.dataRetirada},${emprestimo.dataDevolucao}\n`;

  // Adiciona o empréstimo ao arquivo
  fs.appendFileSync(arquivoCSV, dadosEmprestimo);
}

// Função para verificar se o livro está atrasado
function verificarAtraso(dataDevolucao: string): string {
  const hoje = moment();
  const devolucao = moment(dataDevolucao, "YYYY-MM-DD");
  if (hoje.isAfter(devolucao)) {
    const diasAtraso = hoje.diff(devolucao, "days");
    return `O livro está atrasado há ${diasAtraso} dias.`;
  }
  return "O livro está dentro do prazo de devolução.";
}

// Função de retirada de livro
async function retirada() {
  estoque();
  const nome = await ask("Digite seu nome: ");
  const cpf = await ask("Digite seu CPF: ");
  const numero = await ask("Digite seu número de telefone: ");
  const livroSel = await ask("Qual livro você deseja retirar (1, 2 ou 3)? ");

  let livroEscolhido: livro | undefined;
  let livroNome = "";
  let dataDevolucao = "";

  // Seleção do livro
  if (livroSel === "1" && livro1.estoq > 0) {
    livroEscolhido = livro1;
    livroNome = livro1.nome;
  } else if (livroSel === "2" && livro2.estoq > 0) {
    livroEscolhido = livro2;
    livroNome = livro2.nome;
  } else if (livroSel === "3" && livro3.estoq > 0) {
    livroEscolhido = livro3;
    livroNome = livro3.nome;
  } else {
    console.log("Livro indisponível ou código inválido.");
    return;
  }

  // Atualiza o estoque
  livroEscolhido.estoq--;

  // Define a data de devolução
  const dataRetirada = moment().format("YYYY-MM-DD");
  dataDevolucao = moment().add(30, "days").format("YYYY-MM-DD");

  // Cria o registro de empréstimo
  const emprestimo: emprestimo = {
    nome,
    cpf,
    numero,
    livro: livroNome,
    dataRetirada,
    dataDevolucao,
  };

  // Registra o empréstimo no CSV
  await registrarEmprestimo(emprestimo);

  console.log(`Você retirou o livro "${livroNome}". A data de devolução é: ${dataDevolucao}.`);
}

// Função de devolução de livro
async function devolucao() {
  const nome = await ask("Digite seu nome: ");
  const cpf = await ask("Digite seu CPF: ");

  // Lê o arquivo CSV para verificar o empréstimo
  const arquivoCSV = path.join(__dirname, "emprestimos.csv");
  const dadosCSV = fs.readFileSync(arquivoCSV, "utf-8").split("\n");

  // Procura o empréstimo do usuário
  let emprestimoEncontrado: emprestimo | undefined;
  for (const linha of dadosCSV.slice(1)) {
    const [nomeUsuario, cpfUsuario, , livro, , dataDevolucao] = linha.split(",");
    if (nomeUsuario === nome && cpfUsuario === cpf) {
      emprestimoEncontrado = {
        nome: nomeUsuario,
        cpf: cpfUsuario,
        numero: "",
        livro,
        dataRetirada: "",
        dataDevolucao,
      };
      break;
    }
  }

  if (!emprestimoEncontrado) {
    console.log("Empréstimo não encontrado.");
    return;
  }

  // Verifica se o livro está atrasado
  const mensagemAtraso = verificarAtraso(emprestimoEncontrado.dataDevolucao);
  console.log(mensagemAtraso);
}

// Função principal do menu
async function menu() {
  let loop = true;
  while (loop) {
    console.log("===== MENU =====");
    console.log("1 - Retirar livro");
    console.log("2 - Devolver livro");
    console.log("3 - Sair");
    const escolha = await ask("Escolha uma opção: ");
    switch (escolha) {
      case "1":
        await retirada();
        break;
      case "2":
        await devolucao();
        break;
      case "3":
        loop = false;
        console.log("Saindo do sistema...");
        break;
      default:
        console.log("Opção inválida.");
        break;
    }
  }
}

menu();

