# 🎁 Amigo Secreto

Aplicação web para organização de sorteios de amigo secreto com suporte a grupos familiares e livro de rostos.

## 📋 Sobre o Projeto

Esta aplicação permite organizar sorteios de amigo secreto de forma inteligente, evitando que membros da mesma família se sorteiem entre si. Inclui também um "livro de rostos" para que os participantes possam conhecer uns aos outros.

## ✨ Funcionalidades

### 1. Cadastro de Participantes
- Adicionar participantes com nome e foto
- Editar informações dos participantes
- Remover participantes
- Visualizar lista completa

### 2. Gerenciamento de Famílias
- Criar grupos familiares
- Associar participantes a famílias
- Um participante pode pertencer a apenas uma família
- Familiares não podem sortear uns aos outros

### 3. Sorteio Inteligente
- Sorteio individual (cada pessoa faz seu próprio sorteio)
- Se a pessoa tirar ela mesma, pode sortear novamente
- Não é possível tirar alguém que já foi sorteado por outra pessoa
- Respeita as restrições familiares
- Histórico do sorteio para o organizador

### 4. Livro de Rostos
- Galeria com fotos e nomes dos participantes
- Facilita a identificação das pessoas
- Interface visual e amigável

## 🛠️ Stack Tecnológica

- **Framework**: Next.js 14+ (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Armazenamento**: LocalStorage (dados persistem no navegador)
- **Upload de Imagens**: Base64 encoding

## 📁 Estrutura do Projeto

```
amigo-secreto/
├── src/
│   ├── app/
│   │   ├── page.tsx                 # Página inicial
│   │   ├── layout.tsx               # Layout principal
│   │   ├── participantes/
│   │   │   └── page.tsx             # Cadastro de participantes
│   │   ├── familias/
│   │   │   └── page.tsx             # Gerenciamento de famílias
│   │   ├── sorteio/
│   │   │   └── page.tsx             # Página do sorteio
│   │   └── livro-de-rostos/
│   │       └── page.tsx             # Galeria de participantes
│   ├── components/
│   │   ├── Header.tsx               # Navegação
│   │   ├── ParticipantCard.tsx      # Card de participante
│   │   ├── ParticipantForm.tsx      # Formulário de cadastro
│   │   ├── FamilyCard.tsx           # Card de família
│   │   ├── FamilyForm.tsx           # Formulário de família
│   │   ├── DrawCard.tsx             # Card do sorteio
│   │   └── PhotoGallery.tsx         # Galeria de fotos
│   ├── lib/
│   │   ├── types.ts                 # Tipos TypeScript
│   │   ├── storage.ts               # Funções de LocalStorage
│   │   └── draw.ts                  # Lógica do sorteio
│   └── styles/
│       └── globals.css              # Estilos globais
├── public/
│   └── placeholder-avatar.png       # Avatar padrão
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🗃️ Modelo de Dados

### Participante
```typescript
interface Participant {
  id: string;
  name: string;
  photo?: string;        // Base64 da imagem
  familyId?: string;     // ID da família (opcional)
  createdAt: Date;
}
```

### Família
```typescript
interface Family {
  id: string;
  name: string;
  memberIds: string[];   // IDs dos participantes
  createdAt: Date;
}
```

### Sorteio
```typescript
interface Draw {
  id: string;
  participantId: string;     // Quem sorteou
  drawnParticipantId: string; // Quem foi sorteado
  timestamp: Date;
}

interface DrawSession {
  id: string;
  draws: Draw[];
  completedParticipantIds: string[]; // Quem já foi sorteado
  createdAt: Date;
  isComplete: boolean;
}
```

## 🎯 Regras de Negócio

### Sorteio
1. Cada participante só pode ser sorteado uma vez por sessão
2. Uma pessoa não pode tirar ela mesma
3. Membros da mesma família não podem se sortear
4. Se não houver opções válidas, exibir mensagem de erro
5. O sorteio é individual - cada pessoa vê apenas quem tirou

### Famílias
1. Uma família precisa de pelo menos um nome
2. Participantes podem ser adicionados/removidos de famílias
3. Ao deletar uma família, os participantes não são deletados

### Participantes
1. Nome é obrigatório
2. Foto é opcional (usa avatar padrão se não tiver)
3. Ao deletar participante, remove de famílias e sorteios

## 🚀 Como Executar

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Rodar em produção
npm start
```

A aplicação estará disponível em `http://localhost:3000`

## 📱 Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial com visão geral |
| `/participantes` | Cadastro e gerenciamento de participantes |
| `/familias` | Criação e gerenciamento de famílias |
| `/sorteio` | Realizar o sorteio de amigo secreto |
| `/livro-de-rostos` | Galeria com fotos e nomes |

## 🎨 Design

- Interface limpa e moderna
- Responsivo (mobile-first)
- Tema festivo/natalino opcional
- Feedback visual para ações do usuário
- Animações sutis para melhor UX

## ⚠️ Limitações

- Dados armazenados apenas no navegador (LocalStorage)
- Fotos são convertidas para Base64 (limite de tamanho)
- Não há autenticação de usuários
- Não há sincronização entre dispositivos

## 📝 Licença

MIT License

