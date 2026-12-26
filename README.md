# node-ts-clientes-api-mock

Projeto prático em **TypeScript** e **Node.js** que aplica os conceitos de **Programação Orientada a Objetos (POO)** e o **Padrão Repository** para leitura e manipulação de registros de clientes a partir de um arquivo JSON, simulando o consumo de uma API REST.

Desenvolvido inicialmente durante o curso do **IFES** e atualizado para **TypeScript 7** com execução direta via Node.js.

---

##  Tecnologias Utilizadas

- [Node.js](https://nodejs.org/) (v26+)
- [TypeScript](https://www.typescriptlang.org/) (v7.0+)
- Programação Orientada a Objetos (POO)
- Padrão de Projeto: **Repository Pattern**

---

## Estrutura do Projeto

```text
src/
├── dados/                              # Arquivo JSON com os registros de clientes
├── modelo/
│   └── cliente.ts                      # Modelo / entidade Cliente
├── repositorio/
│   ├── impl/
│   │   └── repositorio-cliente-impl.ts # Implementação concreta do repositório
│   └── repositorio-cliente.ts          # Interface do repositório
├── util/
│   └── dados-cliente.ts                # Utilitário para leitura/conversão dos dados
└── index.ts                            # Ponto de entrada da aplicação

🚀 Como Executar o Projeto
Pré-requisitos
Node.js instalado na máquina

npm (já incluso na instalação do Node.js)

Passo a passo
Clone o repositório:

Bash
git clone [https://github.com/weliton-santos/node-ts-clientes-api-mock.git](https://github.com/weliton-santos/node-ts-clientes-api-mock.git)
Acesse a pasta do projeto:

Bash
cd node-ts-clientes-api-mock
Instale as dependências:

Bash
npm install
Compile e execute a aplicação:

Bash
npm run start
(Esse comando executa npx tsc && node ./build/index.js, gerando a pasta build/ e rodando o código compilado.)

🔄 Atualizações Realizadas
Na branch chore/atualizacao-typescript, o projeto original do curso foi modernizado:

Atualização do TypeScript para a versão mais recente (v7.0.2) e @types/node.

Adequação do tsconfig.json para target: "ES2022", module: "CommonJS" e modo strict: true.

Ajustes de tipagem rigorosa em src/repositorio/impl/repositorio-cliente-impl.ts e src/util/dados-cliente.ts.

Substituição do ts-node no script start por compilação + execução nativa com npx tsc && node ./build/index.js.

Correção do comando npm run start e reestruturação do README.md.

👤 Autor
Feito por Weliton dos Santos Albuquerque