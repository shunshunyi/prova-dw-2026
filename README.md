# Prova do 2º Bimestre — Desenvolvimento Web 2026

Este projeto implementa uma API REST para gerenciamento de um **To-Do List com Tags** utilizando Node.js (Express), PostgreSQL (Sequelize) e Docker. A infraestrutura foi blindada para garantir o máximo isolamento de rede e seguir as boas práticas de desenvolvimento web.

---

## 🏗️ Containers Utilizados

A aplicação é dividida em 3 containers gerenciados via Docker Compose:

1. **`todo_nginx` (Nginx:alpine)**: Único container exposto publicamente para o host (porta `8080`). Funciona como Proxy Reverso, encaminhando as chamadas HTTP para o container da aplicação.
2. **`todo_app` (Node:24-alpine)**: Executa a aplicação Express. Este container é **100% privado** e não expõe portas diretamente para o host, garantindo que o tráfego passe obrigatoriamente pelo Nginx.
3. **`todo_db` (Postgres:17-alpine)**: Banco de dados relacional privado onde as tabelas são persistidas.

---

## ⚡ Como Executar o Projeto

Certifique-se de ter o **Docker** e o **Docker Compose** instalados em sua máquina.

### 1. Iniciar os Containers
Na raiz do projeto, execute o comando abaixo para construir as imagens e iniciar os serviços:

```bash
docker compose up --build
```

### 2. Executar as Migrações & Seed (Sincronização do Banco de Dados)
Após os containers estarem de pé (aguarde a inicialização completa do banco de dados), abra outro terminal e execute o comando abaixo para estruturar o banco e criar o usuário administrador padrão:

```bash
docker compose exec app node command.js migrate
```

> **Nota:** Esse comando criará as tabelas `usuarios`, `tarefas`, `tags` e a tabela pivô `tarefa_tags`. Além disso, gerará automaticamente o seguinte usuário de testes:
> - **E-mail:** `admin@todo.com`
> - **Senha:** `admin123`

---

## 🔐 Como Realizar Login e Usar o Token JWT

Como todas as rotas de CRUD são protegidas por JWT (conforme as diretrizes da prova), você precisará se autenticar para testar a aplicação.

1. Faça uma requisição `POST` para `http://localhost:8080/login` enviando as credenciais no corpo da requisição (JSON):
   ```json
   {
     "email": "admin@todo.com",
     "senha": "admin123"
   }
   ```
2. A API retornará uma mensagem de sucesso e um campo `token`. Copie o valor desse token.
3. Nas próximas requisições para endpoints protegidos, adicione o cabeçalho `Authorization`:
   ```http
   Authorization: Bearer COPIE_O_TOKEN_AQUI
   ```

---

## 📖 Rota da Documentação Swagger

A documentação interativa e completa de todas as APIs está disponível em:

👉 **[http://localhost:8080/api-docs](http://localhost:8080/api-docs)**

### Como Testar Rotas Protegidas no Swagger UI:
1. Acesse a página do Swagger.
2. Clique no botão **"Authorize"** (ícone de cadeado no canto superior direito).
3. Insira o token JWT gerado pelo login (insira apenas a string do token, pois o Swagger adicionará o prefixo `Bearer` automaticamente).
4. Clique em **"Authorize"** e feche a janela.
5. Agora você pode expandir qualquer rota de CRUD (Usuarios, Tarefas, Tags) ou de relacionamentos, clicar em **"Try it out"**, preencher os parâmetros/body e testar as requisições em tempo real!

---

## 🛠️ Detalhes de Implementação Acadêmica

- **Tabela Pivô**: A tabela pivô `TarefaTags` foi declarada explicitamente como um Model Sequelize independente (`src/models/TarefaTags.js`) para gerenciar a relação N:N de Tarefas e Tags.
- **Bcrypt**: A criptografia de senhas é feita automaticamente usando Hooks do Sequelize (`beforeSave`) no model `Usuario`.
- **Privacidade de Rede**: A aplicação Node.js está em uma rede isolada do host. Qualquer tentativa de requisição direta em `http://localhost:3000` irá falhar; as requisições devem obrigatoriamente ir para `http://localhost:8080` (Nginx, porta 8080).
