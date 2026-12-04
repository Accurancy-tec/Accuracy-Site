# Accuracy — Website

**Entenda para onde vai o seu dinheiro e faça ele trabalhar por você.**

## Sobre o projeto

O **Accuracy** é uma plataforma de educação financeira e simulação de investimentos, desenvolvida como projeto de Trabalho de Conclusão de Curso (TCC) do curso técnico.

O website tem como objetivo oferecer aos usuários uma interface intuitiva para organizar suas finanças, acompanhar investimentos, explorar diferentes modalidades do mercado financeiro e desenvolver conhecimentos sobre educação financeira.

Por meio da plataforma, os usuários podem criar carteiras, registrar aportes, acompanhar o patrimônio, consultar cotações e acessar conteúdos educacionais.

O website faz parte do ecossistema Accuracy, que também possui um aplicativo Android e uma API própria responsável pelo processamento das operações e pela comunicação com o banco de dados.

## Repositórios do projeto

O ecossistema Accuracy é composto por três repositórios principais:

| Projeto | Repositório |
|---|---|
| Website | [Accurancy-tec/Accuracy-Site](https://github.com/Accurancy-tec/Accuracy-Site) |
| Aplicativo Android | [Accurancy-tec/accuracyApp](https://github.com/Accurancy-tec/accuracyApp) |
| API | [Accurancy-tec/accuracyAppApi](https://github.com/Accurancy-tec/accuracyAppApi) |

> **Importante:** o website depende da Accuracy API para executar suas funcionalidades dinâmicas. A API é responsável pela autenticação, gerenciamento dos dados dos usuários, carteiras, aportes, cotações e demais operações da plataforma.

## Funcionalidades

### Autenticação e gerenciamento de usuários

- Cadastro de novos usuários.
- Login com e-mail e senha.
- Autenticação utilizando conta Google.
- Recuperação de senha por código enviado por e-mail.
- Gerenciamento de perfil.
- Gerenciamento de sessões e dispositivos.
- Aceite dos Termos de Uso e Política de Privacidade.

### Dashboard

O painel principal apresenta informações importantes para o acompanhamento financeiro:

- Visualização do patrimônio total.
- Saldo disponível para simulações.
- Resumo das carteiras.
- Acompanhamento dos investimentos.
- Indicadores de desempenho.
- Informações do mercado financeiro.

### Gestão de carteiras

- Criação de carteiras de investimentos.
- Organização dos ativos.
- Consulta de patrimônio e valores investidos.
- Acompanhamento de resultados e rentabilidade.
- Definição de metas financeiras.
- Renomeação e exclusão de carteiras.
- Visualização detalhada das posições.

### Aportes e movimentações

- Registro de aportes.
- Simulação de operações de compra e venda.
- Consulta de produtos disponíveis.
- Registro de recorrências.
- Histórico de movimentações.
- Acompanhamento das operações realizadas.

### Mercado financeiro

O website disponibiliza recursos para acompanhar diferentes modalidades de investimento:

- Ações.
- Fundos de Investimento Imobiliário (FIIs).
- Renda Fixa.
- Criptomoedas.
- Moedas estrangeiras.

Entre os recursos disponíveis estão a consulta de cotações, informações de ativos e acompanhamento das posições nas carteiras.

### Educação financeira

O Accuracy também oferece ferramentas para auxiliar no aprendizado:

- Cursos e trilhas de aprendizagem.
- Conteúdos organizados por categoria.
- Materiais sobre diferentes modalidades de investimento.
- Acompanhamento do progresso nas trilhas.
- Questionários e atividades educacionais.

### Outros recursos

- Central de ajuda e suporte.
- Notícias e informações relacionadas ao mercado.
- Notificações.
- Relatórios.
- Tema visual e preferências de interface.
- Área administrativa para gerenciamento de conteúdos.

## Tecnologias utilizadas

### Frontend

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Interatividade e comunicação com a API |
| Bootstrap Icons | Ícones da interface |
| Google Fonts | Tipografia |

### Backend e integrações

| Tecnologia | Utilização |
|---|---|
| PHP | Estrutura das páginas e processamento no servidor |
| JavaScript Fetch API | Comunicação HTTP com a Accuracy API |
| Accuracy API | Regras de negócio e processamento das operações |
| PostgreSQL / Supabase | Persistência dos dados |
| JWT | Autenticação e proteção das requisições |
| brapi | Consulta de cotações e informações do mercado financeiro |
| Google Identity Services | Autenticação com Google |
| PHPMailer | Envio de e-mails |

## Arquitetura do projeto

O website utiliza uma arquitetura na qual as páginas PHP são responsáveis pela estrutura e renderização das interfaces, enquanto o JavaScript realiza as interações e as requisições necessárias à API.

A Accuracy API centraliza as regras de negócio, autenticação, validações e comunicação com o banco de dados.

### Fluxo de comunicação

```text
       USUÁRIO
          |
          v
    WEBSITE ACCURACY
          |
     PHP / HTML
          |
     JavaScript
          |
          v
     ACCURACY API
          |
     +----+-----+
     |          |
     v          v
 POSTGRESQL   SERVIÇOS
 / SUPABASE   EXTERNOS
     |          |
     v          v
 Dados dos    Cotações,
 usuários     conteúdos
 e carteiras  e integrações
```

Essa separação permite que o website e o aplicativo Android utilizem os mesmos serviços e dados por meio da API.

## Organização do projeto

A estrutura principal do repositório está organizada da seguinte maneira:

```text
Accuracy-Site/
│
├── css/
│   ├── Animacoes.css
│   ├── Tema.css
│   ├── dashboard.css
│   ├── login.css
│   ├── cadastro.css
│   ├── carteiras.css
│   ├── aportes.css
│   └── ...
│
├── img/
│   └── imagens e recursos visuais
│
├── includes/
│   ├── head-app.php
│   ├── menu-app.php
│   └── scripts-app.php
│
├── js/
│   ├── config.js
│   ├── usuario.js
│   ├── carteiras.js
│   ├── Aportes.js
│   ├── Historico.js
│   ├── cotacoes.js
│   ├── cursos.js
│   ├── notificacoes.js
│   └── ...
│
├── index.php
├── login.php
├── cadastro.php
├── dashboard.php
├── carteira.php
├── aportes.php
├── historico.php
├── Cursos.php
├── perfil.php
├── admin.php
├── ajuda.php
├── report.php
├── terms.php
├── privacy.php
└── ...
```

### Responsabilidades das principais pastas

- `css/`: folhas de estilo responsáveis pela aparência, responsividade, temas e animações.
- `img/`: imagens utilizadas nas páginas e na apresentação da equipe.
- `includes/`: componentes PHP compartilhados entre diferentes páginas.
- `js/`: scripts responsáveis pelas interações, validações, chamadas à API e atualização dinâmica das interfaces.

### Arquivos principais

| Arquivo | Responsabilidade |
|---|---|
| `index.php` | Página inicial e apresentação do Accuracy |
| `login.php` | Tela de autenticação |
| `cadastro.php` | Cadastro de usuários |
| `dashboard.php` | Painel principal |
| `carteira.php` | Gerenciamento de carteiras |
| `aportes.php` | Operações de investimento |
| `historico.php` | Histórico de movimentações |
| `Cursos.php` | Cursos e trilhas educacionais |
| `perfil.php` | Informações e configurações do usuário |
| `admin.php` | Área administrativa |
| `js/config.js` | Configuração do endereço da API |

## Como executar o projeto localmente

### Requisitos

Antes de executar o website, certifique-se de possuir:

- [Git](https://git-scm.com/) instalado.
- [PHP](https://www.php.net/) instalado.
- Navegador atualizado.
- [Visual Studio Code](https://code.visualstudio.com/) ou outra IDE de sua preferência.
- Acesso à Accuracy API.

Não é necessário instalar Node.js ou executar `npm install`, pois o projeto utiliza PHP, HTML, CSS e JavaScript, sem uma etapa de build baseada em Node.js.

### 1. Clonar o repositório

Abra um terminal e execute:

```bash
git clone https://github.com/Accurancy-tec/Accuracy-Site.git
```

Entre na pasta:

```bash
cd Accuracy-Site
```

### 2. Iniciar o servidor PHP

Com o PHP instalado e disponível no PATH do sistema, execute dentro da pasta do projeto:

```bash
php -S localhost:8000
```

O website ficará disponível no endereço:

```text
http://localhost:8000
```

A página inicial será carregada pelo arquivo `index.php`.

Também é possível utilizar ambientes locais como XAMPP, colocando a pasta do projeto dentro do diretório `htdocs` e acessando pelo endereço correspondente.

### 3. Configurar a comunicação com a API

O endereço utilizado pelo website está definido no arquivo:

```text
js/config.js
```

Atualmente, a configuração padrão aponta para a API hospedada:

```javascript
const API_PUBLICADA = "https://accuracyappapi-pwuy.onrender.com";
```

Isso significa que, ao executar o website localmente, ele continuará utilizando a API publicada, desde que ela esteja disponível e configurada corretamente.

#### Utilizando uma API local

Caso queira executar também a API na sua máquina, primeiro siga as instruções do repositório:

[Accuracy API — Instruções de execução](https://github.com/Accurancy-tec/accuracyAppApi)

Com a API em execução na porta `8080`, abra o console do navegador (F12), acesse a aba Console e execute:

```javascript
localStorage.setItem(
    "accuracy_api",
    "http://localhost:8080"
);
```

Depois, atualize a página.

O arquivo `js/config.js` identifica esse endereço e passa a utilizá-lo nas requisições.

Para voltar a utilizar a API publicada, execute:

```javascript
localStorage.removeItem("accuracy_api");
```

Depois, atualize a página novamente.

> **Importante:** essa configuração é armazenada no navegador. Ela não altera o arquivo `config.js` nem modifica a configuração de outros usuários.

### 4. Verificar a API

Antes de utilizar as funcionalidades que dependem do backend, verifique se a API está respondendo.

Com a API local:

```text
http://localhost:8080/saude
```

Com a API publicada:

```text
https://accuracyappapi-pwuy.onrender.com/saude
```

O endpoint `/saude` permite verificar o estado da API e da conexão com o banco de dados.

### 5. Acessar o website

Após iniciar o servidor PHP e configurar a comunicação com a API, acesse:

```text
http://localhost:8000
```

A partir da página inicial, será possível acessar as telas de login, cadastro e demais funcionalidades.

## Integrações externas

### Accuracy API

A API própria é a principal integração do website.

Ela é responsável por:

- Autenticação e gerenciamento de usuários.
- Processamento das operações de investimento.
- Gerenciamento de carteiras e aportes.
- Consulta e atualização de informações financeiras.
- Integração com o banco de dados.
- Comunicação com serviços externos.

Repositório: [https://github.com/Accurancy-tec/accuracyAppApi](https://github.com/Accurancy-tec/accuracyAppApi)

### brapi

A [brapi](https://brapi.dev/) fornece informações e cotações do mercado financeiro utilizadas pelo Accuracy.

A integração é realizada por meio da API própria, que centraliza as requisições ao serviço externo.

### Google Identity Services

Utilizado para disponibilizar a autenticação de usuários por meio de contas Google.

### PHPMailer

Utilizado na infraestrutura de envio de e-mails, incluindo funcionalidades relacionadas à comunicação e recuperação de acesso.

## Segurança e configurações

- As requisições protegidas utilizam autenticação baseada em JWT.
- O website não deve acessar diretamente o banco de dados.
- As credenciais e chaves de serviços externos devem permanecer configuradas no backend.
- Não publique tokens, senhas ou chaves privadas nos arquivos JavaScript.
- Para ambientes de produção, utilize HTTPS e configure corretamente as origens permitidas pela API.

## Objetivos do projeto

O website foi desenvolvido para:

- Incentivar a educação financeira.
- Facilitar a organização de investimentos.
- Permitir que iniciantes conheçam diferentes modalidades de investimento.
- Disponibilizar ferramentas de simulação financeira.
- Auxiliar no acompanhamento do patrimônio e das metas.
- Integrar as experiências web e mobile em uma única plataforma.

## Considerações finais

O Accuracy Website representa uma das interfaces do ecossistema Accuracy, reunindo desenvolvimento web, integração de sistemas, comunicação com APIs e recursos voltados à educação financeira.

Sua arquitetura permite compartilhar a infraestrutura de backend com o aplicativo Android, mantendo as regras de negócio centralizadas e facilitando a evolução da plataforma.

---

**Accuracy — Entenda para onde vai o seu dinheiro e faça ele trabalhar por você.**
