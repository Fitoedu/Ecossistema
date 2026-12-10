# 🌿 EducaFito

Projeto front-end em Next.js para uma plataforma educativa voltada ao ensino de fitossanidade, plantas medicinais e práticas agrícolas.

## Stack atual

- Next.js 16
- React 19
- TypeScript
- Chakra UI v3
- next-themes
- lucide-react
- PWA metadata configurada no layout principal

## Estrutura atual do projeto

```text
src/
├── app/                       # rotas e páginas Next.js
├── components/                # componentes compartilhados
├── features/                  # componentes e dados por funcionalidade
├── lib/                       # Supabase, serviços, cache e modo offline
└── providers/                 # provedores globais, como autenticação
supabase/
└── migrations/                # schema e políticas do banco
public/                        # manifest e Service Worker
docs/                          # diagramas e documentação visual
```

## Funcionalidades já presentes

- Home, cartilha interativa e navegação compartilhada
- Cadastro, login, perfil e preferências de acessibilidade
- Módulos educativos, aulas e registro de progresso
- Quiz, histórico de resultados e gerenciamento administrativo
- Publicações, vídeos e painel de administração de mídia
- Painel administrativo com logs e auditoria
- Suporte PWA e armazenamento local de módulos para uso offline

## Principais rotas

- `/` → splash screen
- `/home` → dashboard principal
- `/educacao` e `/educacao/[slug]` → módulos educativos
- `/educacao/[slug]/[lessonId]` → aula
- `/jogos` e `/jogos/quiz` → jogos e quiz
- `/cartilha` → cartilha interativa
- `/midia` → publicações e vídeos
- `/perfil` → perfil/progresso
- `/login` e `/registro` → autenticação
- `/admin` → administração de conteúdo e auditoria
- `/sobre` e `/equipe` → informações do projeto

## Status de desenvolvimento

Os módulos listados acima têm implementação no código. Os itens abaixo são próximos passos de validação e definição de escopo.

## Requisitos do projeto

### Requisitos funcionais

- **RF01 — Conteúdo educativo:** listar tópicos e permitir navegar por aulas e seus conteúdos.
- **RF02 — Conta e perfil:** permitir cadastro, login, logout e atualização dos dados do perfil.
- **RF03 — Progresso de estudos:** registrar o avanço por tópico e apresentar estudos e certificados no perfil.
- **RF04 — Quiz:** permitir responder perguntas por categoria e registrar resultados e histórico.
- **RF05 — Mídia:** permitir consultar publicações e vídeos.
- **RF06 — Administração de conteúdo:** permitir administrar tópicos, aulas, perguntas, alternativas, publicações e vídeos.
- **RF07 — Auditoria:** permitir que administradores consultem logs com filtros e métricas.
- **RF08 — Preferências:** oferecer configurações de acessibilidade, notificações e exclusão de conta.
- **RF09 — Uso offline:** oferecer suporte PWA e armazenamento local de módulos educativos.
- **RF10 — Gamificação:** definir se pontuação, conquistas e ranking fazem parte do escopo.

### Requisitos não funcionais

- **RNF01 — Segurança:** restringir operações administrativas e dados pessoais conforme autenticação e permissões.
- **RNF02 — Privacidade:** permitir ao usuário controlar seus dados e excluir a conta.
- **RNF03 — Acessibilidade:** oferecer opções de tamanho de texto e alto contraste.
- **RNF04 — Compatibilidade:** proporcionar uma experiência utilizável em telas pequenas e grandes.
- **RNF05 — Desempenho:** carregar conteúdo com eficiência e atualizar as páginas após alterações administrativas.
- **RNF06 — Resiliência offline:** informar o que funciona sem conexão e como alterações pendentes são sincronizadas.
- **RNF07 — Qualidade:** validar os fluxos principais com testes automatizados.

## TODO priorizado

- [ ] **P0 — Validar os fluxos principais:** testar cadastro/login, acesso a aulas, progresso, conclusão de quiz e histórico.
- [ ] **P0 — Confirmar as permissões de administrador:** validar que usuários comuns não conseguem executar ações administrativas.
- [ ] **P1 — Completar e validar o modo offline:** confirmar conteúdo disponível sem conexão, atualização e sincronização do progresso.
- [ ] **P1 — Criar testes automatizados:** cobrir autenticação, progresso, quiz, operações administrativas e comportamento offline.
- [ ] **P1 — Definir critérios dos certificados:** especificar quando são emitidos e quais dados devem apresentar.
- [ ] **P2 — Definir o escopo da gamificação:** confirmar se ranking e conquistas serão implementados e documentar suas regras.
- [ ] **P2 — Revisar acessibilidade e compatibilidade:** verificar navegação por teclado, leitores de tela e diferentes tamanhos de tela.

## Como executar localmente

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

# .env.local

```bash
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-publica
```