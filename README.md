# Zé Recebedor — Landing Page 3D (GPT-6.3 Astra vs Claude Opus 5.6)

Projeto comparativo criado para testar **GPT-6.3 Astra** (ChatGPT) e **Claude Opus 5.6** (Claude) lado a lado usando o **Higgsfield MCP** (`muse_image_2_0` e `muse_video_2_0`) para construir uma Landing Page em 3D para o app **Zé Recebedor**.

[![Prévia do vídeo no YouTube — Mano Deyvin](preview.jpg)](https://www.youtube.com/watch?v=oBS3p6Qk8UI)

- **Vídeo no YouTube:** [https://www.youtube.com/watch?v=oBS3p6Qk8UI](https://www.youtube.com/watch?v=oBS3p6Qk8UI)
- **Canal:** [https://www.youtube.com/@manodeyvin](https://www.youtube.com/@manodeyvin)

> **Plano de Natal da Higgsfield:** ganhe **até 70% de desconto + 20.000 créditos** pelo link:
> **[https://higgsfield.ai/ab/liyetq](https://higgsfield.ai/ab/liyetq)**

---

## Sobre o App (Fluxo real do Zé Recebedor)

SaaS de entrega segura na portaria de prédios (paleta `#FFCC00` e `#111111`):

1. O condomínio deixa uma plaquinha de **QR Code** na portaria.
2. O porteiro pede para o entregador ler o QR Code pelo app (`tela-1-qr.png`).
3. O entregador assina na tela e toca em **"VER A PALAVRA CHAVE"** (`tela-2-assinatura.png`).
4. O app libera a palavra-chave gigante (**"SOLAR"**) e o botão **"FINALIZAR"** (`tela-3-palavra.png`), confirmando a entrega.

---

## Estrutura do repositório

```text
ze-recebedor-lp/
├── astra/   # Versão gerada pelo GPT-6.3 Astra
│   ├── index.html
│   ├── main.js
│   ├── phone.js
│   ├── style.css
│   ├── assets/        # Telas reais, imagens geradas e hero-360-6ea6ff3f.mp4
│   └── vendor/        # Three.js, GSAP + ScrollTrigger e fontes locais
└── opus/    # Versão gerada pelo Claude Opus 5.6
    ├── index.html
    ├── app.js         # Bundle gerado com esbuild
    ├── style.css
    ├── package.json   # Three.js + esbuild + opentype.js + fontes
    ├── src/           # Código-fonte JS e texturas/JSON
    ├── site/frames/   # 120 frames extraídos do vídeo 360º
    └── assets/        # Telas reais, imagens geradas e video-hero-360.mp4
```

---

## Ajustes feitos no fluxo

- **Escopo enxuto em 3 rodadas:** o Round 4 (Code Review separado) foi cortado para manter o comparativo direto entre as duas entregas (`astra/` vs `opus/`).
- **Design Brief com imagens já prontas:** o prompt de planejamento foi adaptado para reaproveitar as imagens já geradas do Zé Recebedor e as `4` referências reais, sem gastar novos créditos em imagem.
- **Vídeo 360º de 30s direto no `muse_video_2_0`:** em vez de gerar um teste prévio de `5s` e extrair *stills* via FFmpeg, o vídeo de rotação 360º de `30` segundos (`16:9`, câmera travada) foi gerado diretamente a partir das imagens já prontas na conversa.

---

## Passo a passo com os prompts usados

### Pré-requisitos

1. Conectar o **Higgsfield MCP** (`https://higgsfield.ai/mcp`) nos dois chats: ChatGPT (**GPT-6.3 Astra**) e Claude (**Claude Opus 5.6**).
2. Anexar nos dois chats as `4` imagens reais de referência do Zé Recebedor:
   - `tela-1-qr.png`
   - `tela-2-assinatura.png`
   - `tela-3-palavra.png`
   - `porteiro-referencia.webp`

---

### Passo 1 — Geração das imagens (`muse_image_2_0`)

Prompt colado nos dois modelos:

````markdown
Use o MCP da Higgsfield com o modelo `muse_image_2_0` (aspect_ratio: `16:9`, resolução: `2k`).

1. Anexei as 4 imagens reais do Zé Recebedor nesta conversa. Suba elas para a Higgsfield usando `media_upload` / `media_upload_widget` (sem tentar ler caminho local nem rodar curl):
- Image 1: `tela-1-qr.png` (tela de leitura do QR Code, amarelo #FFCC00 e preto #111111)
- Image 2: `tela-2-assinatura.png` (tela de assinatura em branco com botão amarelo "VER A PALAVRA CHAVE")
- Image 3: `tela-3-palavra.png` (tela de entrega liberada com palavra-chave gigante "SOLAR" e botão preto "FINALIZAR")
- Image 4: `porteiro-referencia.webp` (referência de aparência e identidade do porteiro)

2. Antes de gerar qualquer imagem, rode `estimate_image_cost` para as 3 imagens abaixo e me mostre o custo em créditos. Aguarde meu OK.

3. Depois do OK, gere 3 imagens separadas no `muse_image_2_0` (usando `generate_image`), todas 100% do app ZÉ RECEBEDOR, mantendo a mesma luz, direção de arte e o mesmo porteiro da Image 4:

Shared look for all 3 images:
Clean modern 3D SaaS commercial aesthetic for the Brazilian app "ZÉ RECEBEDOR" (yellow #FFCC00, matte black #111111, light concrete and warm wood accents). Crisp studio lighting, soft natural shadows, zero watermarks, zero gibberish text, keep UI screens completely faithful to the uploaded references.

- Image A (`hero-3d-ze-recebedor.png`): Hero key art for a 3D scroll landing page. A matte black smartphone floating slightly tilted beside a clean white QR Code reception plaque and a small kraft delivery box, isolated on a clean solid dark charcoal background (#111111) with subtle #FFCC00 rim light. Smartphone screen displays Image 3 ("SOLAR" and "FINALIZAR") crisp and readable.
- Image B (`card-qr-porteiro.png`): Reception desk scene (light concrete and warm wood). The exact doorman from Image 4 (same face and clothing) holds the white QR Code plaque while a courier's hand raises a matte black smartphone displaying Image 1 (QR scanner screen). Natural morning daylight, soft depth of field.
- Image C (`card-palavra-solar.png`): Clean front macro product shot (85mm) of the matte black smartphone over a minimal reception desk displaying Image 3 (yellow header, giant "SOLAR" keyword, black "FINALIZAR" button) completely flat, sharp, and legible, with a small kraft box softly blurred behind.
````

---

### Passo 2 — Design Brief da LP 3D (adaptado para usar as imagens já prontas)

Prompt adaptado para gerar o plano da Landing Page reaproveitando as imagens já geradas no Passo 1, sem gastar créditos novos:

````markdown
Você vai criar uma Landing Page em 3D para o app "ZÉ RECEBEDOR" (SaaS de entrega segura na portaria de prédios, paleta amarelo #FFCC00 e preto #111111).

Fluxo real do app (não invente funcionalidades fora disso):
1. O prédio deixa uma plaquinha de QR Code na portaria.
2. O porteiro pede pro entregador ler o QR Code pelo app (`tela-1-qr.png`).
3. O entregador assina na tela e toca em "VER A PALAVRA CHAVE" (`tela-2-assinatura.png`).
4. O app libera uma palavra-chave gigante ("SOLAR") e o botão "FINALIZAR" (`tela-3-palavra.png`), confirmando a entrega.

As imagens da campanha já foram geradas e estão aqui na conversa, junto com as 4 referências reais do Zé Recebedor (`tela-1-qr.png`, `tela-2-assinatura.png`, `tela-3-palavra.png` e `porteiro-referencia.webp`).

NÃO gere nenhuma nova imagem, NÃO gere nenhum vídeo ainda e NÃO gaste créditos da Higgsfield nesta etapa.

Tarefa (Design Brief usando as imagens já prontas):
Entregue um plano objetivo de 1 página para a Landing Page em 3D com:
1. Proposta de valor em 1 frase curta e direta (estilo produto real brasileiro, sem papo corporativo).
2. Direção visual: cores, tipografia, fundo do hero e contraste.
3. Objeto 3D central do Hero que gira conforme o scroll (usando as imagens já prontas + telas reais do Zé Recebedor).
4. Estrutura das seções na ordem (Hero -> Como funciona em 4 passos -> Prova visual/telas -> CTA final), dizendo qual imagem já gerada entra em cada seção e o que acontece no scroll.
5. Lista exata apenas dos vídeos (`muse_video_2_0`) que você vai gerar no próximo passo, indicando qual imagem já pronta será usada como referência em cada vídeo.
````

---

### Passo 3 — Vídeo 360º de 30s direto (`muse_video_2_0`)

Prompt adaptado para gerar o vídeo contínuo de `30` segundos direto a partir das imagens já prontas (sem o teste prévio de `5s`):

````markdown
Use o MCP da Higgsfield com o modelo `muse_video_2_0` (aspect_ratio: `16:9`, duration: `30`, áudio nativo ligado).

1. Use como `image_references` as imagens do **ZÉ RECEBEDOR** já geradas/enviadas aqui na conversa (ex.: a imagem 3D do Hero + o card da palavra-chave `"SOLAR"` + a placa de QR Code, usando os `job_id`s já gerados ou os arquivos anexados).

2. Antes de gerar, rode `estimate_video_cost` e me mostre o custo em créditos. Aguarde meu OK.

3. Depois do OK, rode `generate_video` com este prompt:

FORMAT: 30 seconds, 16:9, 1 single continuous shot, NO cuts, locked camera, 3D scroll hero turntable for a website.

REFERENCES: The image references set the exact ZÉ RECEBEDOR smartphone, screens ("SOLAR" and "FINALIZAR"), QR Code plaque, kraft delivery box, yellow #FFCC00 rim light and solid #111111 background. Keep the same object proportions and look throughout the entire 30 seconds.

PRODUCT: ZÉ RECEBEDOR, secure building package delivery app (yellow #FFCC00 and black #111111).

SHOT:
- 0.0 to 30.0 s: completely locked camera, smooth constant-speed 360-degree turntable rotation of the matte black smartphone, white QR Code plaque and small kraft delivery box floating together in the center of a solid dark charcoal #111111 background. Subtle #FFCC00 rim lighting stays consistent. No jumps, no cuts, no morphing, smooth start and end.

SOUND: very soft continuous minimal studio hum, no music, no voice.

PICTURE: crisp studio 3D product render look, clean edges, high contrast, consistent lighting across the full 360 turn.
````

---

### Passo 4 — Extração dos frames com FFmpeg (opcional para scroll em `<canvas>`)

```bash
mkdir -p site/frames
ffmpeg -i assets/video-hero-360.mp4 \
  -vf "fps=4,scale=1280:-1" -q:v 4 \
  site/frames/frame_%03d.jpg
```

---

### Passo 5 — Código da Landing Page 3D (`index.html`)

````markdown
Agora escreva o código completo de um único arquivo `index.html` (CSS e JS embutidos, podendo usar CDN do GSAP ScrollTrigger e Lenis se fizer sentido) para a Landing Page em 3D do **ZÉ RECEBEDOR**, seguindo o design brief do Round 1.

Assuma que já existem nesta mesma pasta do `index.html`:
- A sequência de 120 frames `frames/frame_001.jpg` até `frames/frame_120.jpg` (extraídos do vídeo 3D de 30s).
- As imagens `assets/card-qr-porteiro.png`, `assets/tela-2-assinatura.png` e `assets/card-palavra-solar.png`.

Requisitos:
- O objeto 3D gira suavemente em `<canvas>` amarrado ao scroll da página (scrub).
- As 4 etapas reais do Zé Recebedor aparecem no scroll (QR Code na portaria -> leitura no app -> assinatura -> palavra-chave "SOLAR").
- Paleta `#FFCC00` e `#111111`, responsivo, visual limpo, 100% em português (sem texto genérico em inglês).
- Entregue o código pronto para copiar/salvar como `index.html`, sem tentar rodar comandos ou salvar arquivos no meu computador.
````

---

## Como rodar localmente

### Versão Astra (`astra/`)

```bash
cd astra
python3 -m http.server 8080
```

Acesse `http://localhost:8080`.

### Versão Opus (`opus/`)

Para servir o build pronto (`app.js` já incluído):

```bash
cd opus
python3 -m http.server 8081
```

Acesse `http://localhost:8081`.

Para rodar em modo de desenvolvimento com `esbuild`:

```bash
cd opus
npm install
npm run dev
```

Acesse `http://localhost:5173`.
