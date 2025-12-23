# 🤖 Instruções para Claude Code - Amigo Secreto

Este documento contém instruções detalhadas para implementar a aplicação de Amigo Secreto usando Next.js.

## 📋 Visão Geral do Projeto

Você vai criar uma aplicação web de Amigo Secreto com as seguintes funcionalidades:
- Cadastro de participantes (nome + foto)
- Criação de famílias (grupos que não podem se sortear)
- Sistema de sorteio inteligente
- Livro de rostos (galeria de participantes)

---

## 🚀 FASE 1: Setup Inicial

### 1.1 Criar o projeto Next.js

```bash
npx create-next-app@latest amigo-secreto --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
```

### 1.2 Instalar dependências adicionais

```bash
cd amigo-secreto
npm install uuid lucide-react
npm install -D @types/uuid
```

### 1.3 Configurar Tailwind (tailwind.config.ts)

Adicionar cores temáticas natalinas/festivas:
- Vermelho: #DC2626
- Verde: #16A34A
- Dourado: #CA8A04

---

## 🎨 FASE 2: Estrutura Base

### 2.1 Criar tipos (src/lib/types.ts)

```typescript
export interface Participant {
  id: string;
  name: string;
  photo?: string; // Base64
  familyId?: string;
  createdAt: string;
}

export interface Family {
  id: string;
  name: string;
  memberIds: string[];
  createdAt: string;
}

export interface Draw {
  id: string;
  participantId: string;
  drawnParticipantId: string;
  timestamp: string;
}

export interface DrawSession {
  id: string;
  draws: Draw[];
  completedParticipantIds: string[]; // Pessoas que JÁ FORAM SORTEADAS
  createdAt: string;
  isComplete: boolean;
}
```

### 2.2 Criar funções de storage (src/lib/storage.ts)

Implementar funções para salvar/carregar do LocalStorage:
- `getParticipants()` / `saveParticipants()`
- `getFamilies()` / `saveFamilies()`
- `getDrawSession()` / `saveDrawSession()`
- `clearDrawSession()`

**IMPORTANTE**: Usar try/catch e verificar se está no browser (typeof window !== 'undefined')

### 2.3 Criar lógica de sorteio (src/lib/draw.ts)

Implementar função `performDraw(currentParticipantId, session, participants, families)`:

```typescript
// Regras do sorteio:
// 1. Não pode tirar a si mesmo
// 2. Não pode tirar alguém da mesma família
// 3. Não pode tirar alguém que já foi sorteado nesta sessão
// 4. Se tirar alguém inválido, deve poder sortear novamente

// Retornar: { success: boolean, drawnParticipant?: Participant, error?: string }
```

---

## 📄 FASE 3: Componentes

### 3.1 Header (src/components/Header.tsx)

- Logo/título "Amigo Secreto"
- Navegação com links para todas as páginas
- Responsivo (menu hamburguer no mobile)
- Usar lucide-react para ícones

### 3.2 ParticipantCard (src/components/ParticipantCard.tsx)

Props: `participant`, `onEdit`, `onDelete`, `familyName?`

- Exibir foto (ou avatar padrão)
- Nome do participante
- Badge com nome da família (se tiver)
- Botões de editar/excluir

### 3.3 ParticipantForm (src/components/ParticipantForm.tsx)

Props: `participant?` (para edição), `onSave`, `onCancel`

- Campo nome (obrigatório)
- Upload de foto com preview
- Converter imagem para Base64
- Limitar tamanho da imagem (redimensionar se necessário)

### 3.4 FamilyCard (src/components/FamilyCard.tsx)

Props: `family`, `participants`, `onEdit`, `onDelete`

- Nome da família
- Lista de membros com fotos pequenas
- Contador de membros
- Botões de editar/excluir

### 3.5 FamilyForm (src/components/FamilyForm.tsx)

Props: `family?`, `availableParticipants`, `onSave`, `onCancel`

- Campo nome da família
- Lista de checkboxes com participantes disponíveis
- Mostrar foto e nome de cada participante
- Validar que pelo menos tem um nome

### 3.6 DrawCard (src/components/DrawCard.tsx)

Props: `drawnParticipant`, `onDrawAgain`, `canDrawAgain`

- Animação de revelação (suspense antes de mostrar)
- Foto grande do participante sorteado
- Nome em destaque
- Botão "Sortear Novamente" (se aplicável)
- Mensagem de confirmação

---

## 📱 FASE 4: Páginas

### 4.1 Página Inicial (src/app/page.tsx)

- Título de boas-vindas
- Cards com resumo (total participantes, famílias, status do sorteio)
- Links rápidos para as principais ações
- Instruções básicas de uso

### 4.2 Página de Participantes (src/app/participantes/page.tsx)

**Estados:**
- Lista de participantes
- Modal/formulário de adição
- Modal/formulário de edição
- Confirmação de exclusão

**Funcionalidades:**
- Listar todos os participantes
- Botão "Adicionar Participante"
- Editar participante existente
- Excluir participante (com confirmação)
- Busca/filtro por nome

### 4.3 Página de Famílias (src/app/familias/page.tsx)

**Estados:**
- Lista de famílias
- Modal/formulário de criação
- Modal/formulário de edição

**Funcionalidades:**
- Listar todas as famílias
- Mostrar membros de cada família
- Criar nova família
- Editar família (nome e membros)
- Excluir família
- Mostrar participantes sem família

### 4.4 Página de Sorteio (src/app/sorteio/page.tsx)

**LÓGICA CRÍTICA - LEIA COM ATENÇÃO:**

```
FLUXO DO SORTEIO:

1. Usuário entra na página
2. Se não houver sessão ativa, mostrar botão "Iniciar Novo Sorteio"
3. Criar nova sessão de sorteio (DrawSession)
4. Mostrar lista de participantes que AINDA NÃO FIZERAM seu sorteio
5. Participante seleciona seu nome na lista
6. Sistema sorteia alguém válido para ele
7. Se tirar a si mesmo → mostrar botão "Sortear Novamente"
8. Se sorteio válido → mostrar resultado e confirmar
9. Após confirmar, registrar na sessão:
   - Adicionar o ID de quem FOI SORTEADO em completedParticipantIds
   - Adicionar o Draw no array draws
10. Próximo participante repete o processo
11. Quando todos sortearam, marcar sessão como completa
```

**Estados da página:**
- `idle`: Nenhuma sessão ativa, mostrar botão iniciar
- `selecting`: Participante selecionando seu nome
- `drawing`: Animação do sorteio
- `result`: Mostrando resultado
- `complete`: Todos já sortearam

**Validações importantes:**
- Não permitir que alguém sorteie duas vezes
- Não mostrar quem cada pessoa tirou para outros
- Permitir reiniciar sorteio (limpar sessão)

### 4.5 Página Livro de Rostos (src/app/livro-de-rostos/page.tsx)

- Grid responsivo de cards
- Cada card: foto grande + nome
- Ordenação alfabética
- Indicador visual de família (cor ou badge)
- Modo de visualização: grid ou lista

---

## 🔧 FASE 5: Detalhes de Implementação

### 5.1 Upload e Processamento de Imagens

```typescript
// Função para converter imagem para Base64
const handleImageUpload = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      // Opcionalmente redimensionar usando canvas
      resolve(reader.result as string);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};
```

### 5.2 Algoritmo de Sorteio

```typescript
function getValidDrawOptions(
  currentParticipantId: string,
  participants: Participant[],
  families: Family[],
  completedIds: string[]
): Participant[] {
  const currentParticipant = participants.find(p => p.id === currentParticipantId);
  const currentFamilyId = currentParticipant?.familyId;
  
  return participants.filter(p => {
    // Não pode tirar a si mesmo
    if (p.id === currentParticipantId) return false;
    
    // Não pode tirar quem já foi sorteado
    if (completedIds.includes(p.id)) return false;
    
    // Não pode tirar alguém da mesma família
    if (currentFamilyId && p.familyId === currentFamilyId) return false;
    
    return true;
  });
}

function performRandomDraw(validOptions: Participant[]): Participant | null {
  if (validOptions.length === 0) return null;
  const randomIndex = Math.floor(Math.random() * validOptions.length);
  return validOptions[randomIndex];
}
```

### 5.3 Persistência de Dados

Chaves do LocalStorage:
- `amigo-secreto-participants`
- `amigo-secreto-families`
- `amigo-secreto-draw-session`

### 5.4 Estados Globais (opcional)

Se preferir, pode usar React Context para:
- Lista de participantes
- Lista de famílias
- Sessão de sorteio atual

---

## 🎯 FASE 6: UX e Polish

### 6.1 Feedback Visual

- Loading states durante operações
- Toasts/notificações para ações (salvo, excluído, etc.)
- Animações suaves nas transições
- Confirmação antes de ações destrutivas

### 6.2 Responsividade

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Menu colapsável no mobile
- Grid adaptativo no livro de rostos

### 6.3 Acessibilidade

- Labels em todos os inputs
- Contraste adequado
- Navegação por teclado
- Aria-labels onde necessário

### 6.4 Tratamento de Erros

- Mensagens claras de erro
- Fallbacks para imagens que não carregam
- Validação de formulários
- Recuperação de estados inválidos

---

## ✅ Checklist de Implementação

### Setup
- [ ] Criar projeto Next.js
- [ ] Configurar Tailwind
- [ ] Instalar dependências

### Tipos e Utilitários
- [ ] Definir interfaces TypeScript
- [ ] Implementar funções de storage
- [ ] Implementar lógica de sorteio

### Componentes
- [ ] Header com navegação
- [ ] ParticipantCard
- [ ] ParticipantForm
- [ ] FamilyCard
- [ ] FamilyForm
- [ ] DrawCard

### Páginas
- [ ] Página inicial
- [ ] Página de participantes (CRUD completo)
- [ ] Página de famílias (CRUD completo)
- [ ] Página de sorteio (lógica completa)
- [ ] Página livro de rostos

### Polish
- [ ] Responsividade em todas as páginas
- [ ] Feedback visual (loading, toasts)
- [ ] Tratamento de erros
- [ ] Testes básicos de funcionamento

---

## 🚨 Pontos de Atenção

1. **Sorteio é a parte mais crítica** - Testar bem todos os cenários:
   - Pessoa tirando ela mesma
   - Familiares tentando se sortear
   - Último participante sem opções válidas

2. **LocalStorage tem limite** - Comprimir imagens ou limitar tamanho

3. **Hydration errors** - Usar `useEffect` para carregar dados do LocalStorage

4. **Estado do sorteio** - Manter integridade da sessão mesmo com refresh

---

## 💡 Dicas Extras

- Use `crypto.randomUUID()` ou `uuid` para gerar IDs
- Considere adicionar um "modo admin" para ver todos os sorteios
- Adicione opção de exportar/importar dados (JSON)
- Considere adicionar som/animação na revelação do sorteio

---

## 🎄 Tema Visual Sugerido

```css
/* Cores principais */
--red-christmas: #DC2626;
--green-christmas: #16A34A;
--gold: #CA8A04;
--snow-white: #F8FAFC;
--night-blue: #1E293B;

/* Gradientes */
background: linear-gradient(135deg, #DC2626 0%, #16A34A 100%);
```

Boa implementação! 🎁

