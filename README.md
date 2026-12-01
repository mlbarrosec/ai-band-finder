Sobre o Projeto:
_________________________________

Este projeto é um serviço back-end desenvolvido em Node.js com TypeScript e Express, criado para consultar e retornar informações sobre bandas musicais utilizando a API do Google Gemini ou do Groq a partir do nome da banda e do idioma informado na requisição.

Configurações Iniciais:
_________________________________

configura o projeto para usar o padrão moderno de módulos do JavaScript (ES Modules):
 - npm pkg set type=module

comando para instalar o typescript a nivel de desenvolvedor
 - npm install -D typescript @types/node tsx
 - npm install --save-dev @types/node

Arquivo tsconfig.json com configurações: 
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "NodeNext",
    "moduleResolution": "NodeNext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "types": ["node"]
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}

Dependencias:
___________________________________

Dependencias:

 - Express:

Express é um framework minimalista para Node.js usado para criar servidores HTTP e APIs. Ele facilita a definição de rotas, o tratamento de requisições e respostas e o uso de middlewares.

No projeto, o Express pode ser utilizado para expor os resultados da consulta feita pelo Gemini por meio de rotas HTTP, permitindo que o serviço seja acessado pelo aplicativo ou por outros serviços.

Exemplo de comandos para instalar o Express:

  - npm install express
  - npm install -D @types/express

O pacote `express` fornece o framework em si, enquanto `@types/express` disponibiliza as definições de tipos utilizadas pelo TypeScript.

 - Cors:

 O pacote cors é um middleware usado em servidores Node (como Express) para configurar o CORS (Cross-Origin Resource Sharing).
  - npm install cors
  - npm install -D @types/cors

- dotenv:

O pacote `dotenv` carrega variáveis de ambiente de um arquivo `.env` para `process.env`, permitindo configurar informações sensíveis, como a chave da API do Gemini, sem deixar esses valores diretamente no código.

 - npm install dotenv

- Google GenAi ( Gemini API )

O pacote `@google/genai` é o SDK oficial do Google para integrar aplicações Node.js e TypeScript à API Gemini. Ele permite enviar solicitações aos modelos Gemini e utilizar as respostas no serviço; a chave de API deve ser configurada em uma variável de ambiente.

 - npm install @google/genai

- Zod

Zod é uma biblioteca TypeScript utilizada para validar e transformar dados em tempo de execução. Ela permite definir esquemas de validação com segurança de tipos, facilitando a verificação de entradas como parâmetros de requisições, corpos JSON e respostas da API antes de serem processados.

- npm install zod

- Groq

Groq é uma plataforma que oferece acesso a modelos de inteligência artificial por meio de uma API. O pacote `groq-sdk` facilita essa integração em aplicações Node.js e TypeScript; a chave de API deve ser configurada em uma variável de ambiente.

- npm install --save groq-sdk

// Adicionar documentações depois

Como Executar:
_________________________________

Pré-requisitos:
 - Node.js instalado (recomendado v20 ou superior) e npm
 - Uma chave de acesso da API do Google Gemini

1. Clonar o repositório e instalar as dependências:
 - git clone <url-do-seu-repositorio>
 - cd <nome-da-pasta-do-projeto>
 - npm install

2. Configurar as variáveis de ambiente:
Crie um arquivo .env na raiz do projeto (no mesmo nível do package.json) com o seguinte conteúdo:

PORT=5000
GEMINI_API_KEY=sua_chave_da_api_gemini_aqui
CORS_ORIGIN=*

Importante: nunca envie o arquivo .env para o GitHub. Certifique-se de que ele esteja listado no .gitignore.

3. Scripts disponíveis no package.json:
Garanta que o arquivo package.json possua os scripts abaixo (ajuste src/server.ts caso o seu arquivo principal tenha outro nome, como src/index.ts):

"scripts": {
  "dev": "tsx watch src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js",
  "typecheck": "tsc --noEmit"
}

4. Executar em modo de desenvolvimento:
Ideal para programar e testar localmente, pois reinicia o servidor automaticamente a cada alteração salva:
 - npm run dev

5. Executar em modo de produção (build):
Para compilar o código TypeScript para JavaScript (pasta dist) e rodar a versão final com o Node:
 - npm run build
 - npm start

6. Verificar se a API está funcionando:
Com o servidor rodando, faça uma requisição GET pelo navegador ou pelo Postman para:
 - http://localhost:5000/health

Resposta esperada (200 OK):
{"status": "ok"}
