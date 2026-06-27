# Funil Clone - Segredo da Insulina

Projeto construído com base nas imagens de referência para reproduzir o fluxo e o design do funil de vendas "Segredo da Insulina", na ordem exata dos prints enviados.

## Fluxo do Site (Em ordem crescente dos prints)

1. **Passo 1 (Print 1):** Landing Page / VSL.
2. **Passo 2 (Print 2):** Quiz - Qual a sua idade?
3. **Passo 3 (Print 3):** Quiz - Como está seu corpo hoje?
4. **Passo 4 (Print 4):** Quiz - Onde você mais sente que o seu corpo mudou? (Seleção múltipla, com lógica dinâmica para o próximo passo).
5. **Passo 5 (Print 5):** Tela Informativa - Estatística dinâmica ("Você não está sozinha... relatam acúmulo de gordura [LOCAL ESCOLHIDO]").
6. **Passo 6 (Print 6):** Quiz - Como posso te chamar? (Input de nome, lógica dinâmica para os próximos passos).
7. **Passo 7 (Print 7):** Quiz - O que mais te incomoda no seu peso hoje? (Opções complexas com subtítulo, utilizando o nome digitado).
8. **Passo 8 (Print 8):** Tela Informativa - O efeito do Ozempic por R$ 5 (Notícia).
9. **Passo 9 (Print 9):** Quiz - Você já tentou emagrecer antes?
10. **Passo 10 (Print 10):** Tela Informativa final - Seu corpo aprendeu a resistir (DNA).
11. **Passo 11 (Print 11):** Quiz - O que você quer conquistar? (Seleção múltipla).
12. **Passo 12 (Print 12):** Quiz - O que mais te impede de emagrecer hoje? (Seleção múltipla).
13. **Passo 13 (Print 13):** Tela Informativa - A caneta Ozempic custa R$ 1.000... (Caixa verde e ícone seringa).
14. **Passo 14 (Print 14):** Quiz - Você tem inchaço, barriga dura ou digestão lenta com frequência?
15. **Passo 15 (Print 15):** Tela Informativa - Como age (Lista com checkmarks e 4 blocos visuais).
16. **Passo 16 (Print 16):** Interativo - Qual é sua altura? (Botões de ajuste -5, -, +, +5).
17. **Passo 17 (Print 17):** Interativo - Qual é seu peso atual?
18. **Passo 18 (Print 18):** Interativo - Qual é seu peso desejado? (Cálculo de meta de perda).
19. **Passo 19 (Print 19):** Quiz - Como é sua rotina diária?
20. **Passo 20 (Print 20):** Quiz - Quantas horas você dorme por noite?
21. **Passo 21 (Print 21):** Tela Informativa - Projeção de resultado (Gráfico animado e metas calculadas dinamicamente).
22. **Passo 22 (Print 22):** Quiz - Você se compromete a aplicar a rotina? (Comparativo de mulheres).
23. **Passo 23 (Print 23):** Quiz - Qual resultado você quer ver primeiro?

## Estrutura do Projeto

```text
Projeto/
├── index.html           # Arquivo principal do funil (SPA/Steps)
├── assets/
│   ├── css/
│   │   └── style.css    # Estilos globais e dos componentes
│   ├── js/
│   │   └── quiz.js      # Lógica de transição e texto dinâmico (Passos 4->5 e 6->7/10)
│   └── images/
│       ├── logos/
│       ├── icons/
│       ├── step3/       # Imagens do passo "Como está seu corpo"
│       ├── step4/       # Imagens do passo "Onde mudou"
│       ├── step8/       # Imagem da notícia
│       └── result/      # Imagens do Antes e Depois (VSL)
└── README.md            # Documentação e guia de substituição
```

## Guia de Substituição de Imagens (Placeholders)

Para que o site fique com a aparência final idêntica à referência, você precisará substituir as imagens placeholder que foram referenciadas no código. Abaixo está a lista detalhada de imagens e seus respectivos caminhos esperados.

### 1. Logos e Ícones Globais
- **Caminho:** `assets/images/logos/logo.png`
- **Descrição:** Logo principal "Segredo da Insulina" exibido no topo.

- **Caminho:** `assets/images/icons/icon-handshake.png`
- **Descrição:** Ícone de "aperto de mãos" exibido no Passo 5 (Você não está sozinha).

- **Caminho:** `assets/images/icons/icon-dna.png`
- **Descrição:** Ícone de "DNA" exibido no Passo 10 (Seu corpo aprendeu a resistir).

### 2. Ícones do Passo 2 (Idade)
- **Caminho:** `assets/images/icons/icon-cherry.png` (Ícone "18 - 27 anos")
- **Caminho:** `assets/images/icons/icon-bouquet.png` (Ícone "28 - 39 anos")
- **Caminho:** `assets/images/icons/icon-hibiscus.png` (Ícone "40 - 54 anos")
- **Caminho:** `assets/images/icons/icon-tulip.png` (Ícone "54+ anos")

### 3. Imagens do Passo 3 (Como está seu corpo)
- **Caminho:** `assets/images/step2/body-medio.webp` (Imagem mulher corpo médio)
- **Caminho:** `assets/images/step2/body-acima.webp` (Imagem mulher acima do peso)
- **Caminho:** `assets/images/step2/body-sobrepeso.webp` (Imagem mulher sobrepeso)
- **Caminho:** `assets/images/step2/body-plus.webp` (Imagem mulher plus size)

### 4. Imagens e Ícones do Passo 4 (Onde seu corpo mudou)
- **Caminho:** `assets/images/step3/woman-fullbody.webp`
- **Descrição:** Foto da mulher de corpo inteiro exibida à esquerda das opções.

**Ícones das opções:**
- `assets/images/icons/icon-face.png` (Papada)
- `assets/images/icons/icon-arm.png` (Braços)
- `assets/images/icons/icon-belly.png` (Barriga)
- `assets/images/icons/icon-waist.png` (Cintura)
- `assets/images/icons/icon-peach.png` (Glúteos)
- `assets/images/icons/icon-leg.png` (Coxas)
- `assets/images/icons/icon-stars.png` (Corpo Todo)

### 5. Imagens e Ícones dos Passos 7 e 9 (Incomoda e Emagrecer)
**Ícones do Passo 7:**
- `assets/images/icons/icon-broken-heart.png` (Autoestima)
- `assets/images/icons/icon-stethoscope.png` (Saúde)
- `assets/images/icons/icon-people.png` (Relacionamentos)
- `assets/images/icons/icon-calendar.png` (Rotina)

**Ícones do Passo 9:**
- `assets/images/icons/icon-sad.png` (Perco e ganho)
- `assets/images/icons/icon-neutral.png` (Nunca consigo manter)
- `assets/images/icons/icon-sparkles.png` (Primeira vez)
- `assets/images/icons/icon-exhausted.png` (Tentei de tudo)

### 6. Imagens do Passo 8 (Notícia Ozempic)
- **Caminho:** `assets/images/step8/news-g1.png`
- **Descrição:** Print/Montagem da notícia do portal G1 "Endócrino revela o truque...".

### 7. Imagens dos Passos 11, 12, 13 e 14 (Novas Etapas)
**Ícones do Passo 11 (Conquistar):**
- `assets/images/icons/icon-heart-red.png` (Saúde)
- `assets/images/icons/icon-scale.png` (Perder peso)
- `assets/images/icons/icon-drop.png` (Desinchar)
- `assets/images/icons/icon-lightning.png` (Mais energia)
- `assets/images/icons/icon-blossom.png` (Sentir bem)

**Ícones do Passo 12 (Impede):**
- `assets/images/icons/icon-receipt.png` (Gastei dinheiro)
- `assets/images/icons/icon-moneybag.png` (Condições)
- `assets/images/icons/icon-chart-down.png` (Não consigo manter)
- `assets/images/icons/icon-chocolate.png` (Sinto fome)
- `assets/images/icons/icon-clock.png` (Sem tempo)

**Ícone do Passo 13 (Seringa):**
- `assets/images/icons/icon-syringe.png`

**Ícones do Passo 14 (Inchaço):**
- `assets/images/icons/icon-angry.png` (Inchada todo dia)
- `assets/images/icons/icon-neutral-flat.png` (Às vezes)
- `assets/images/icons/icon-happy.png` (Raramente)

### 8. Imagens dos Passos 15 e 19 (Como age e Rotina)
**Ícones/Imagens do Passo 15 (Como age):**
- `assets/images/icons/icon-before-woman.png` (Antes - Metabolismo)
- `assets/images/logos/logo-small.png` (Logo Segredo da Insulina)
- `assets/images/icons/icon-fire.png` (Fogo - Metabolismo)
- `assets/images/icons/icon-sparkles-stars.png` (Estrelas - Responde)

**Ícones do Passo 19 (Rotina diária):**
- `assets/images/icons/icon-building.png` (Trabalho fora)
- `assets/images/icons/icon-house.png` (Trabalho em casa)
- `assets/images/icons/icon-family.png` (Cuido da casa)
- `assets/images/icons/icon-running.png` (Rotina irregular)

### 9. Imagens dos Passos 20 a 23
**Ícones do Passo 20 (Sono):**
- `assets/images/icons/icon-sleepy.png` (Menos de 5h)
- `assets/images/icons/icon-moon.png` (5 - 7h)
- `assets/images/icons/icon-happy.png` (7 - 9h)
- `assets/images/icons/icon-zzz.png` (Mais de 9h)

**Imagens do Passo 21 (Gráfico):**
- `assets/images/step21/graph.png` (Curva do gráfico de peso)

**Imagens e Ícones do Passo 22 (Compromisso):**
- `assets/images/step22/women-compare.png` (Comparativo de mulheres)
- `assets/images/icons/icon-heart-eyes.png` (Sim, me comprometo)
- `assets/images/icons/icon-star-eyes.png` (Começar hoje mesmo)
- `assets/images/icons/icon-thinking.png` (Dúvidas)

**Ícones do Passo 23 (Qual resultado primeiro):**
*Estes ícones são os mesmos usados no Passo 11.*

### 10. Imagens dos Passos 24 a 28 (Loading e Checkout)
**Ícones do Passo 24 (Loading Análise):**
- `assets/images/icons/icon-brain.png` (Cérebro principal)
- `assets/images/icons/icon-scale-brain.png` (Balança)
- `assets/images/icons/icon-cake.png` (Bolo/Idade)
- `assets/images/icons/icon-magnifier.png` (Lupa)
- `assets/images/icons/icon-sparkles.png` (Brilho menor)

**Imagens do Passo 25 (Resultado e IMC):**
- `assets/images/step25/before-after-1.png` (Foto antes e depois 1 - Rose)

**Imagens do Passo 26 (Depoimentos):**
- `assets/images/step26/before-after-2.png` (Foto antes e depois 2 - Marta)
- `assets/images/step26/before-after-3.png` (Foto antes e depois 3 - Rosana)
- `assets/images/step26/before-after-4.png` (Foto antes e depois 4 - Fernanda)
- `assets/images/step26/before-after-5.png` (Foto antes e depois 5 - Claudia)

**Ícones do Passo 27 (Loading Rotina):**
- `assets/images/icons/icon-sparkles-large.png` (Brilho grande no topo)

**Ícones do Passo 28 (Checkout/Sales Page):**
- `assets/images/icons/icon-fire.png` (Fogo nos marcos de dias)
- `assets/images/icons/icon-trophy.png` (Troféu na meta de 21 dias)
- `assets/images/icons/icon-gift.png` (Caixa de presente nos bônus)
- `assets/images/icons/icon-guarantee.png` (Selo de garantia)

### 11. Imagens do Passo 1 (VSL / Resultados)
- **Caminho:** `assets/images/result/before.jpg`
- **Descrição:** Foto "Antes" (mulher com sobrepeso).
- **Caminho:** `assets/images/result/after.jpg`
- **Descrição:** Foto "Depois" (mulher magra/resultado).

## Tecnologias Utilizadas
- **HTML5:** Estruturação semântica em blocos (SPA).
- **CSS3:** Flexbox, responsividade Mobile-First.
- **JavaScript:** Oculta/mostra seções dinamicamente. Atualiza o texto do passo final com base no que foi selecionado na múltipla escolha ("na Barriga", "nos Braços", etc.).
