# FinPlan — Interface (fin-front)

Interface do planejador financeiro pessoal, feita em Next.js 16 e React 19. Ela usa a API do [fin-back](https://github.com/HENR1QUEF0NSECA/fin-back), que precisa estar rodando antes.

## Como rodar o projeto

Há dois jeitos de rodar o front:

- **Com Docker:** o mais fácil, não precisa instalar Node.js.
- **Com Node.js:** o melhor para mexer no código, porque a tela atualiza sozinha a cada alteração.

Nos dois casos, a API do fin-back precisa estar rodando em `http://localhost:8080`. Siga o [README do fin-back](https://github.com/HENR1QUEF0NSECA/fin-back#readme) primeiro.

Os comandos funcionam no PowerShell, no Git Bash, no macOS e no Linux.

### Opção 1: com Docker

Precisa ter o [Git](https://git-scm.com/downloads) e o [Docker Desktop](https://www.docker.com/products/docker-desktop/) aberto e rodando (o mesmo usado no fin-back).

**1. Clone o repositório**

```bash
git clone https://github.com/HENR1QUEF0NSECA/fin-front.git
cd fin-front
```

**2. Suba o front**

```bash
docker compose up -d --build
```

Na primeira vez, o Docker baixa a imagem do Node.js, instala as dependências e gera a versão final do front. Isso leva alguns minutos; nas próximas vezes é bem mais rápido.

**3. Use o sistema:** veja [Usando o sistema](#usando-o-sistema).

| Para | Comando (dentro da pasta `fin-front`) |
|---|---|
| Parar o front | `docker compose down` |
| Rodar de novo | `docker compose up -d` |
| Atualizar depois de um `git pull` ou de mudar o código | `docker compose up -d --build` |
| Ver os logs do front | `docker compose logs frontend` |

### Opção 2: com Node.js (para desenvolver)

Precisa ter o [Git](https://git-scm.com/downloads) e o [Node.js](https://nodejs.org/) 20.9 ou mais novo (a versão LTS serve). O `npm` já vem junto.

**1. Clone o repositório**

```bash
git clone https://github.com/HENR1QUEF0NSECA/fin-front.git
cd fin-front
```

**2. Instale as dependências**

```bash
npm ci
```

O `npm ci` baixa as dependências do front (Next.js, React...) para a pasta `node_modules`, nas versões exatas do `package-lock.json`. Na primeira vez é preciso internet e leva alguns minutos. Ele só precisa rodar de novo quando o `package-lock.json` mudar.

**3. Suba o front**

```bash
npm run dev
```

**4. Use o sistema:** veja [Usando o sistema](#usando-o-sistema).

| Para | Comando (dentro da pasta `fin-front`) |
|---|---|
| Parar o front | `Ctrl+C` no terminal do `npm run dev` |
| Rodar de novo | `npm run dev` |
| Atualizar depois de um `git pull` | `npm ci` e depois `npm run dev` |

## Usando o sistema

Abra http://localhost:3000 e entre com a **conta de demonstração**, que já vem com os últimos 3 meses de receitas, despesas e orçamentos:

| E-mail | Senha |
|---|---|
| `demo@finplan.local` | `demo1234` |

Para começar do zero, clique em **Criar conta**, cadastre-se e entre. As categorias (Transporte, Lazer, Salário...) já vêm prontas, então dá para lançar receitas e despesas, criar orçamentos e ver o painel na hora.

## Se algo der errado

| Problema | Solução |
|---|---|
| `docker` não é reconhecido, ou erro ao conectar no Docker | Abra o Docker Desktop e espere ele indicar que está rodando |
| Docker: erro de porta na 3000 | Feche o programa que está usando a 3000 (por exemplo, um `npm run dev` aberto) e rode `docker compose up -d` de novo |
| Docker: mudei o código e a tela não mudou | O Docker usa a versão gerada no último build: rode `docker compose up -d --build`, ou use a opção 2 enquanto desenvolve |
| No PowerShell: `npm.ps1 não pode ser carregado` | Use `npm.cmd ci` e `npm.cmd run dev`, ou rode os comandos no Git Bash ou no Prompt de Comando |
| `npm run dev` mostra `You are using Node.js ...` e para | O Node.js é antigo: instale o 20.9 ou mais novo e abra um terminal novo |
| O `npm run dev` abriu em outra porta (3001...) | A 3000 estava ocupada; use o endereço que o `npm run dev` mostrar |
| Erro ao entrar ou cadastrar | A API não está rodando: confira o passo 4 do [README do fin-back](https://github.com/HENR1QUEF0NSECA/fin-back#readme) |

## Configuração (opcional)

O front procura a API em `http://localhost:8080/api`. Para usar outro endereço, crie um arquivo `.env` na pasta `fin-front`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

Vale para os dois jeitos de rodar. No Docker, o endereço entra na hora do build, então rode `docker compose up -d --build` depois de mudar.
