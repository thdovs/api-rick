# API Rick and Morty - Teste Técnico

Este projeto é uma API RESTful feita em Node.js para gerenciar personagens favoritos da série Rick and Morty, consumindo a API externa oficial.

---

## Tecnologias utilizadas

- Node.js (última versão estável)
- Express.js
- Axios
- JWT para autenticação
- dotenv para variáveis de ambiente

---

## Pré-requisitos

- Ter o [Node.js](https://nodejs.org/) instalado (versão 16 ou superior recomendada)
- Ter o [npm](https://www.npmjs.com/get-npm) instalado (vem junto com Node.js)
- Ter acesso à internet para consumo da API externa Rick and Morty

---

## Como rodar o projeto

### 1. Clone o repositório

git clone https://github.com/thdovs/api-rick.git

### 2. Entre na pasta do projeto

cd api-rick

### 3. Instale as dependências

npm install

### 4. Configuração das variáveis de ambiente

O arquivo `.env` já está disponível no repositório, portanto não é necessário criar ou configurar manualmente as variáveis.

---

### 5. Rodar o servidor

Para iniciar o servidor, execute no terminal:

node index.js

---

### 6. Testar a API

A API estará disponível em: `http://localhost:3000`

Utilize o Postman ou outro cliente HTTP para fazer as requisições conforme os endpoints implementados.

---

## Observações importantes

- A pasta `node_modules` não está incluída no repositório, portanto é obrigatório executar `npm install` para baixar as dependências.
- O arquivo `.env` está incluído no repositório para facilitar o uso durante o teste.
- A porta padrão configurada é 3000.

---

## Endpoints principais

- `POST /auth/register` — cadastro de usuário
- `POST /auth/login` — login e geração de token JWT
- `POST /favorites` — adicionar personagem favorito (necessita token)
- `GET /favorites` — listar favoritos (necessita token)
- `PUT /favorites` — atualizar favorito (necessita token)
- `DELETE /favorites/:characterId` — remover favorito pelo ID (necessita token)
- `GET /characters` — listar personagens (consumo da API externa Rick and Morty)

---

## Contato

Caso tenha dúvidas ou precise de mais informações, estou disponível pelo email: matheuslo282@gmail.com || (19)998314180

---

Obrigado pela oportunidade!