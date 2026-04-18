# Attus Users App

Aplicação Angular de gerenciamento de usuários desenvolvida como resposta ao Desafio Prático da avaliação técnica de Front End da Attus.


## stack que usei 

  Claude IA como assistente, acredito MUITO no potencial da IA como parceiro/ferramenta de trabalho 
  Angular 
  Angular Material
  NgRx (Store + Effects)
  RxJS 
  Vitest
  TypeScript


## instalação e execução

### pré-requisitos
- Node.js >= 18
- npm >= 9

### instalar dependências

npm install


### Rodar em desenvolvimento

npm start

Acesse http://localhost:4200 no navegador.


## funcionalidades

### Listagem de usuários
- Cards com nome, e-mail, CPF, telefone e tipo de telefone
- Botão vermelho (FAB) para abrir modal de criação
- Botão Editar em cada card abre o modal de edição com dados preenchidos
- Filtro por nome com debounce de 300ms (RxJS `debounceTime` + `distinctUntilChanged`)
- Estado de loading com spinner durante carregamento
- Mensagem de erro com botão de nova tentativa em caso de falha
- Avatar gerado automaticamente com inicial do nome
- Animação de hover nos cards
- Layout responsivo com CSS Grid
- Validação de e-mail do Angular
- validação de formato de CPF (algoritmo completo de dígitos verificadores)
- validação de formato de telefone (10 ou 11 dígitos)

### Modal de cadastro / edição
- Formulário reativo (`ReactiveFormsModule`)
- Campos: e-mail (required + formato), nome (required, mín. 3 chars), CPF (required + validação dígito), telefone (required + formato), tipo de telefone
- Mensagens de erro por campo exibidas ao tocar o campo
- Botão Salvar desabilitado enquanto o formulário for inválido
- Edição preenche automaticamente o formulário com os dados do usuário selecionado


