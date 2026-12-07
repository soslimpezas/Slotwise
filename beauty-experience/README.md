# Beauty Experience · BellaVita — demonstração comercial

Protótipo **apenas frontend** (HTML, CSS e JavaScript, sem dependências) para apresentar a Beauty Experience da Evoluindo Empresas — Soluções Digitais a proprietárias de salões, centros de estética e spas. O salão **BellaVita Beauty Salon** é fictício e todos os dados também.

## Abrir

```bash
cd beauty-experience
python3 -m http.server 8080
```

Depois abra **http://localhost:8080** no navegador. Para mostrar num iPhone ou tablet na mesma rede Wi-Fi, use `python3 -m http.server 8080 --bind 0.0.0.0` e abra `http://<IP-do-computador>:8080`.

Também pode abrir o `index.html` com duplo clique, mas o servidor local é o mais fiável, sobretudo para os telemóveis interativos que aparecem dentro da apresentação.

| Página | O que contém |
|---|---|
| `index.html` | Apresentação comercial: hero, alternância entre cliente e empresária, os cinco ecrãs, pulseiras NFC e simulação, benefícios, painel e proposta Starter |
| `app.html` | Appsite da cliente com 5 abas (Início, Benefícios, Marcações, Carteira, Histórico) e um Perfil que abre a partir do avatar. Num computador aparece dentro de uma moldura de iPhone; num telemóvel ocupa o ecrã inteiro |
| `app.html?nfc=1` | Igual, mas abre com o ecrã de boas-vindas «Pulseira reconhecida» |
| `painel.html` | Painel da empresária: Visão geral, Clientes, Agenda, Pulseiras NFC, Fidelização, Campanhas e Publicidade digital |

Ligações diretas: `app.html#marcacoes`, `painel.html#agenda`, etc.

## O que está simulado (só no ecrã)
- Processo de marcação em 5 passos, confirmação e lista das próximas marcações
- Carregamento de saldo, resgate de recompensas, preferências e notificações
- Associação de pulseiras, ativação de campanhas e «Simular envio» (não envia mensagens)
- Leitura NFC: só uma animação

Não há backend, base de dados, autenticação, pagamentos, APIs nem leitura NFC real.

## Fotografias
As imagens usam fotografias de beleza da Unsplash (Unsplash License), carregadas da internet quando há ligação. **Sem internet**, cada imagem é substituída automaticamente por uma ilustração da marca BellaVita (`assets/art/`), por isso a demo funciona offline. Antes da reunião, confirme online que as fotografias aparecem.

Para usar fotografias próprias, coloque-as em `assets/` e altere os endereços em `PHOTOS`, no ficheiro `assets/js/brand.js`.

## Créditos
Tipografia: Cormorant Garamond e Jost (SIL Open Font License), incluídas em `assets/fonts`. Ícones: Lucide (ISC).
