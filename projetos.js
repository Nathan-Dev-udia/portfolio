/*
 * Fonte única de dados dos projetos do portfólio.
 *
 * - Os cards da home (index.html) e a página de detalhes (projeto.html?id=...)
 *   são gerados a partir desta lista.
 * - Para adicionar prints: salve as imagens em imagens/projetos/<id>/ e liste
 *   em "prints" como { src: 'imagens/projetos/<id>/arquivo.png', legenda: '...' }.
 * - Se o repositório for privado, marque repoPrivado: true (o botão do GitHub
 *   vira um aviso de "Código privado").
 * - capaTipo: 'logo' exibe a imagem inteira (contain) sobre um fundo na cor do
 *   projeto; 'foto' (padrão) preenche o card.
 */

window.CATEGORIAS = {
  mobile: { nome: 'Mobile', icone: 'fa-mobile-screen' },
  desktop: { nome: 'Desktop', icone: 'fa-desktop' },
  web: { nome: 'Web', icone: 'fa-globe' },
  automacao: { nome: 'Automação & Dados', icone: 'fa-gears' },
  estudos: { nome: 'Estudos', icone: 'fa-graduation-cap' }
};

(function () {
  var dev = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/';
  window.TECNOLOGIAS = {
    'Flutter': dev + 'flutter/flutter-original.svg',
    'Dart': dev + 'dart/dart-original.svg',
    'Firebase': dev + 'firebase/firebase-plain.svg',
    'Go': dev + 'go/go-original-wordmark.svg',
    'React': dev + 'react/react-original.svg',
    'TypeScript': dev + 'typescript/typescript-original.svg',
    'JavaScript': dev + 'javascript/javascript-original.svg',
    'Node.js': dev + 'nodejs/nodejs-original.svg',
    'Express': dev + 'express/express-original.svg',
    'Python': dev + 'python/python-original.svg',
    'Flask': dev + 'flask/flask-original.svg',
    'C#': dev + 'csharp/csharp-original.svg',
    '.NET': dev + 'dot-net/dot-net-original.svg',
    'Kotlin': dev + 'kotlin/kotlin-original.svg',
    'SQLite': dev + 'sqlite/sqlite-original.svg',
    'MySQL': dev + 'mysql/mysql-original.svg',
    'HTML': dev + 'html5/html5-original.svg',
    'CSS': dev + 'css3/css3-original.svg',
    'Selenium': dev + 'selenium/selenium-original.svg',
    'Pandas': dev + 'pandas/pandas-original.svg',
    'Google Drive API': dev + 'google/google-original.svg',
    'Cloudflare R2': dev + 'cloudflare/cloudflare-original.svg',
    'Cloudflare Workers': dev + 'cloudflare/cloudflare-original.svg',
    'GitHub Actions': dev + 'githubactions/githubactions-original.svg',
    'Android': dev + 'android/android-original.svg',
    'Streamlit': dev + 'streamlit/streamlit-original.svg',
    'Inno Setup': 'imagens/inno-setup-icon.png'
  };
})();

window.PROJETOS = [
  {
    id: 'pixelreader',
    titulo: 'PixelReader',
    subtitulo: 'Leitor de PDF e EPUB offline-first para Android, com leitura em voz alta neural.',
    categoria: 'mobile',
    plataforma: 'Android',
    cor: '#7c5cff',
    capa: 'imagens/pixelreader.png',
    capaTipo: 'logo',
    resumo: 'Leitor de livros e documentos (PDF e EPUB) em Flutter para Android com arquitetura offline-first, modo reflow, citações, dicionário/tradutor e leitura em voz alta em segundo plano.',
    descricao: [
      'O PixelReader nasceu da vontade de ter um leitor de livros confortável, no estilo papel digital, sem anúncios e sem depender de serviços pagos. Toda a biblioteca — catálogo, capas, progresso, marcadores e citações — fica salva localmente em SQLite.',
      'Além de renderizar PDFs e EPUBs, o app oferece um modo de leitura contínua (reflow) para PDFs, tipografia totalmente configurável e um motor de leitura em voz alta que continua tocando com a tela bloqueada, com vozes neurais online e offline.'
    ],
    destaques: [
      { icone: 'fa-book-open', titulo: 'PDF e EPUB', texto: 'Modo Documento com zoom, sumário e miniaturas, e Modo Leitura (reflow) em coluna única. EPUB paginado com parser em Isolate.' },
      { icone: 'fa-headphones', titulo: 'TTS em segundo plano', texto: 'Serviço nativo Android com controles na notificação e três motores de voz: Edge Neural, Piper offline (sherpa_onnx) e vozes do sistema.' },
      { icone: 'fa-highlighter', titulo: 'Citações e marcadores', texto: 'Destaques em 4 cores com notas pessoais e exportação em .txt ou Markdown.' },
      { icone: 'fa-language', titulo: 'Dicionário e tradutor', texto: 'Toque longo para ver o significado (Wikcionário / Free Dictionary) ou traduzir o trecho selecionado.' },
      { icone: 'fa-layer-group', titulo: 'Biblioteca organizada', texto: 'Estantes, Lendo Agora, Lista de Desejos, filtros por gênero e rastreamento de arquivos por hash SHA-256.' },
      { icone: 'fa-rotate', titulo: 'CI/CD e auto-update', texto: 'GitHub Actions gera o APK assinado a cada push, e o app se atualiza a partir do GitHub Releases.' }
    ],
    tecnologias: ['Flutter', 'Dart', 'Kotlin', 'SQLite', 'Android', 'GitHub Actions'],
    github: 'https://github.com/Nathan-Dev-udia/pixelreader',
    repoPrivado: false,
    prints: [
      { src: 'imagens/projetos/pixelreader/1.png', legenda: 'Tela inicial "Lendo agora" e leituras recentes' },
      { src: 'imagens/projetos/pixelreader/2.png', legenda: 'Biblioteca com filtros por favoritos, lidos e gênero' },
      { src: 'imagens/projetos/pixelreader/3.png', legenda: 'Prateleiras personalizadas por tema e saga' },
      { src: 'imagens/projetos/pixelreader/4.png', legenda: 'Aba de citações e destaques salvos' },
      { src: 'imagens/projetos/pixelreader/5.png', legenda: 'Lista de desejos com busca online integrada' },
      { src: 'imagens/projetos/pixelreader/6.png', legenda: 'Ajustes de aparência, temas de leitura e cache' }
    ]
  },
  {
    id: 'ondadeck',
    titulo: 'OndaDeck',
    subtitulo: 'Launcher de jogos estilo console para Android com temas declarativos e shaders GLSL.',
    categoria: 'mobile',
    plataforma: 'Android',
    cor: '#0ea5e9',
    capa: 'imagens/ondadeck.png',
    capaTipo: 'logo',
    resumo: 'Launcher/frontend de jogos para Android em Flutter e Kotlin, focado em navegação por gamepad, ports recomp, emuladores externos e temas customizáveis (.ondatheme / .zip) com shaders GLSL.',
    descricao: [
      'O OndaDeck (desenvolvido pela Onda Pixel) transforma o Android em uma interface de console de mesa (10-foot experience), reunindo jogos nativos, ports de recompilação estática e ROMs via emuladores externos em uma biblioteca unificada em SQLite.',
      'O projeto foi pensado para ceder praticamente toda a RAM, CPU e GPU ao jogo em execução, com hibernação em dois níveis antes do lançamento, teto rígido de texturas e fundos animados com Fragment Shaders GLSL compilados no Impeller.'
    ],
    destaques: [
      { icone: 'fa-gamepad', titulo: 'Gamepad-First', texto: 'Navegação completa via D-Pad, analógico esquerdo (mapeado nativamente em Kotlin) e botões de console.' },
      { icone: 'fa-paintbrush', titulo: 'Motor de temas (.ondatheme)', texto: 'Layouts declarativos importáveis via .zip/.ondatheme, incluindo estilo PSP XMB e editor de cores em tempo real.' },
      { icone: 'fa-microchip', titulo: 'Hibernação e teto de GPU', texto: 'Desmonta o tema e libera texturas antes de abrir o jogo, com limite rígido de cache de imagens (≤ 60 MB).' },
      { icone: 'fa-wand-magic-sparkles', titulo: 'Shaders GLSL', texto: 'Fundos animados via Fragment Shaders (.frag) sem uso de BackdropFilter dinâmico.' },
      { icone: 'fa-folder-open', titulo: 'Ponte nativa Android', texto: 'Detecção de jogos instalados, Storage Access Framework (SAF) e lançamento via Intent para emuladores.' },
      { icone: 'fa-rotate', titulo: 'Auto-updater integrado', texto: 'Verificação silenciosa e instalação de novas versões publicadas no GitHub Releases.' }
    ],
    tecnologias: ['Flutter', 'Dart', 'Kotlin', 'SQLite', 'Android'],
    github: 'https://github.com/Nathan-Dev-udia/PixelBar',
    repoPrivado: false,
    prints: [
      { src: 'imagens/projetos/ondadeck/1.png', legenda: 'Interface estilo XMB listando jogos e detalhes da biblioteca' },
      { src: 'imagens/projetos/ondadeck/2.png', legenda: 'Seleção de jogo com metadados, contagem de execuções e fundo dinâmico' },
      { src: 'imagens/projetos/ondadeck/3.png', legenda: 'Tema XMB com arte de fundo e navegação por controle' }
    ]
  },
  {
    id: 'tareffa',
    titulo: 'Tareffa Desktop',
    subtitulo: 'Gestão de obrigações contábeis com leitura automática de guias e baixa inteligente.',
    categoria: 'desktop',
    plataforma: 'Windows',
    cor: '#10b981',
    capa: 'imagens/tareffa.jpg',
    resumo: 'App desktop em Wails (Go + React + TypeScript) para gestão de serviços contábeis, leitura automática de PDFs e validação de cupons fiscais, com Firebase e auto-update via Cloudflare R2.',
    descricao: [
      'O Tareffa foi desenvolvido para um escritório de contabilidade que precisava controlar dezenas de obrigações mensais (DAS, DCTFWeb, FGTS, folha, NF-e...) para várias empresas clientes, sem planilhas espalhadas.',
      'O sistema gera a programação mensal de cada serviço e, quando os documentos são enviados (PDF, ZIP ou TXT), reconhece automaticamente a empresa, a competência e o tipo de guia — dando baixa na obrigação correspondente e registrando tudo em log.'
    ],
    destaques: [
      { icone: 'fa-calendar-check', titulo: 'Programação automática', texto: 'Gera os serviços do mês respeitando vencimento, dias úteis, antecipação/postergação e regra de competência.' },
      { icone: 'fa-file-pdf', titulo: 'Leitura de PDFs em Go puro', texto: 'Extração de texto com FlateDecode e CMaps ToUnicode para identificar empresa, competência e tipo de documento.' },
      { icone: 'fa-wand-magic-sparkles', titulo: 'Baixa automática', texto: 'Reconhecimento por conteúdo e nome do arquivo, com baixa automática do serviço e log de documentos publicados.' },
      { icone: 'fa-receipt', titulo: 'Validador de cupons XML', texto: 'Detecta numeração faltante e duplicidades em NF-e / NFC-e a partir de XMLs, ZIPs ou pastas.' },
      { icone: 'fa-building', titulo: 'Consulta de CNPJ', texto: 'Preenchimento automático do cadastro via BrasilAPI, com fallback para ReceitaWS e CNPJ.ws.' },
      { icone: 'fa-cloud-arrow-down', titulo: 'Sync e auto-update', texto: 'Sincronização em tempo real com Firestore e atualização silenciosa via Cloudflare R2 + instalador NSIS.' }
    ],
    tecnologias: ['Go', 'React', 'TypeScript', 'Firebase', 'Cloudflare R2'],
    github: 'https://github.com/Nathan-Dev-udia/atvd',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'fortis',
    titulo: 'Fortis App',
    subtitulo: 'Gestão comercial mobile: estoque, pedidos de venda e relatórios na palma da mão.',
    categoria: 'mobile',
    plataforma: 'Android',
    cor: '#2b5a96',
    capa: 'imagens/fortis.png',
    capaTipo: 'logo',
    resumo: 'App Android em Flutter com Firebase e OneSignal para gestão comercial: estoque físico e reservado, leitor de código de barras, pedidos de venda, balanço em lote e relatórios em PDF e Excel.',
    descricao: [
      'O Fortis App foi criado para uma loja de materiais de construção controlar produtos, estoque e vendas direto do celular, substituindo anotações e planilhas.',
      'Os dados ficam no Firebase Firestore e todas as movimentações de estoque são feitas em lote (WriteBatch), garantindo consistência. A cada novo pedido, a equipe recebe uma notificação push.'
    ],
    destaques: [
      { icone: 'fa-barcode', titulo: 'Leitor de código de barras', texto: 'Cadastro, busca e balanço contínuo de estoque usando a câmera — cada leitura soma +1 ao item.' },
      { icone: 'fa-boxes-stacked', titulo: 'Estoque inteligente', texto: 'Controle de estoque físico x reservado, localização (área, corredor, prateleira) e histórico de movimentações.' },
      { icone: 'fa-cart-shopping', titulo: 'Pedidos de venda', texto: 'Carrinho com rascunho automático, descontos por item ou no total, checklist de empacotamento e máquina de estados.' },
      { icone: 'fa-file-export', titulo: 'Relatórios e comprovantes', texto: 'Relatórios de produtos e vendas com filtros dinâmicos, exportados em PDF, Excel (.xlsx) e imagem.' },
      { icone: 'fa-bell', titulo: 'Notificações push', texto: 'Disparo automático via API do OneSignal a cada novo pedido criado.' },
      { icone: 'fa-rotate', titulo: 'Atualização automática', texto: 'O app verifica novas versões e baixa o APK publicado no Cloudflare R2 via Worker.' }
    ],
    tecnologias: ['Flutter', 'Dart', 'Firebase', 'Android', 'Cloudflare Workers'],
    github: 'https://github.com/Nathan-Dev-udia/fortis-construcoes',
    repoPrivado: false,
    prints: [
      { src: 'imagens/projetos/fortis/1.png', legenda: 'Visão Geral com resumo de vendas e atalhos das ferramentas' },
      { src: 'imagens/projetos/fortis/2.png', legenda: 'Consulta de produtos com estoque livre, filtros e leitor de código de barras' },
      { src: 'imagens/projetos/fortis/3.png', legenda: 'Lista de pedidos de venda com filtros por status, pagamento e entrega' }
    ]
  },
  {
    id: 'mmprocedural',
    titulo: 'Gerador de Fichas M&M 3e',
    subtitulo: 'Geração procedural de personagens de RPG para múltiplos gêneros de campanha.',
    categoria: 'web',
    plataforma: 'Web (Flask)',
    cor: '#8b5cf6',
    capa: 'imagens/mmprocedural.jpg',
    resumo: 'Aplicação web em Python e Flask para gerar fichas de RPG (Mutantes & Malfeitores 3e) em vários gêneros, com Escudo do Mestre, Bestiário e exportação em PDF, DOCX e XLSX.',
    descricao: [
      'Ferramenta para mestres e jogadores de Mutantes & Malfeitores 3ª edição que gera fichas válidas de jogadores e NPCs em segundos, respeitando todas as regras de custo e limites de Nível de Poder.',
      'Os gêneros (Faroeste, Cyberpunk, Fantasia Medieval, Chamado de Cthulhu, Escola de Magia e Star Wars) são definidos inteiramente em JSON, o que permite adicionar novas ambientações sem mexer no código.'
    ],
    destaques: [
      { icone: 'fa-dice-d20', titulo: 'Geração procedural', texto: 'NPCs montados a partir de fichas-base e módulos sorteados, escalados passo a passo até o NP escolhido.' },
      { icone: 'fa-user-pen', titulo: 'Ficha de jogador guiada', texto: 'Passo a passo com arquétipo, vantagens, poderes, equipamento comprado com dinheiro inicial e complicações.' },
      { icone: 'fa-dragon', titulo: 'Bestiário e Escudo do Mestre', texto: 'Criaturas prontas ajustáveis de NP 1 a 20 e tabelas de consulta rápidas por gênero.' },
      { icone: 'fa-file-export', titulo: 'Exportação completa', texto: 'Fichas editáveis em PDF, Word e planilhas .xlsx, com páginas de referência das regras usadas.' },
      { icone: 'fa-database', titulo: 'Dados em JSON', texto: 'Cada gênero é uma pasta de JSONs validados no carregamento, com relatório de todos os erros de uma vez.' },
      { icone: 'fa-vial', titulo: 'Testes automatizados', texto: 'Suíte pytest com sementes fixas para garantir que as fichas geradas sejam sempre válidas.' }
    ],
    tecnologias: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Nathan-Dev-udia/mmprocedural',
    demo: 'https://mmprocedural.onrender.com/',
    repoPrivado: false,
    prints: [
      { src: 'imagens/projetos/mmprocedural/1.png', legenda: 'Criação de ficha de jogador passo a passo e downloads por gênero' },
      { src: 'imagens/projetos/mmprocedural/2.png', legenda: 'Gerador de fichas de NPC por arquétipo, tipo e Nível de Poder' },
      { src: 'imagens/projetos/mmprocedural/3.png', legenda: 'Bestiário com filtros por gênero, tipo, NP e papel de combate' },
      { src: 'imagens/projetos/mmprocedural/4.png', legenda: 'Rolagem de Eventos para encontros e clima durante viagens' },
      { src: 'imagens/projetos/mmprocedural/5.png', legenda: 'Escudo do Mestre interativo com tabelas e exportação em PDF/XLSX' }
    ]
  },
  {
    id: 'pixelplanner',
    titulo: 'PixelPlanner',
    subtitulo: 'Agenda de atendimentos com timeline visual, clientes e serviços.',
    categoria: 'mobile',
    plataforma: 'Android',
    cor: '#6366f1',
    capa: 'imagens/pixelplanner.jpg',
    resumo: 'App em Flutter (Riverpod, GoRouter e Firestore) para agendamento de atendimentos, com timeline diária e semanal, gestão de clientes e serviços, notificações locais e atualização automática.',
    descricao: [
      'O PixelPlanner é uma agenda pensada para profissionais que trabalham com horários marcados: mostra o dia em uma linha do tempo visual e permite cadastrar clientes e serviços para agilizar cada agendamento.',
      'O projeto segue uma arquitetura em camadas por feature (data / domain / presentation), com gerenciamento de estado em Riverpod e repositórios desacoplados do Firestore.'
    ],
    destaques: [
      { icone: 'fa-timeline', titulo: 'Timeline do dia', texto: 'Visualização dos atendimentos em linha do tempo, com layout que trata horários sobrepostos.' },
      { icone: 'fa-calendar-week', titulo: 'Navegação semanal', texto: 'Faixa da semana e calendário para pular rapidamente entre datas.' },
      { icone: 'fa-users', titulo: 'Clientes e serviços', texto: 'Cadastros reutilizáveis que preenchem o agendamento em poucos toques.' },
      { icone: 'fa-bell', titulo: 'Lembretes locais', texto: 'Notificações agendadas com suporte a fuso horário do aparelho.' },
      { icone: 'fa-sitemap', titulo: 'Arquitetura limpa', texto: 'Separação por features com Riverpod, GoRouter e repositórios por interface.' },
      { icone: 'fa-rotate', titulo: 'Auto-update', texto: 'Verificação de novas versões com download e verificação de integridade do APK.' }
    ],
    tecnologias: ['Flutter', 'Dart', 'Firebase', 'Android'],
    github: 'https://github.com/Nathan-Dev-udia/pixelplanner',
    repoPrivado: false,
    prints: [
      { src: 'imagens/projetos/pixelplanner/1.png', legenda: 'Agenda diária em linha do tempo com faixa semanal' }
    ]
  },
  {
    id: 'teologia-na-mesa',
    titulo: 'Teologia na Mesa',
    subtitulo: 'Lições teológicas, estudos e agenda de eventos em um só app.',
    categoria: 'mobile',
    plataforma: 'Android / iOS',
    cor: '#c9a227',
    capa: 'imagens/teologianamesa.png',
    capaTipo: 'logo',
    resumo: 'App mobile em Flutter com Firebase Auth (Google Sign-In) e Firestore para disponibilizar lições teológicas organizadas por mês, conteúdos de estudo e agenda de eventos.',
    descricao: [
      'O Teologia na Mesa organiza o conteúdo de estudos de um grupo em um aplicativo simples: lições separadas por mês e tema, materiais de apoio e uma agenda com os próximos encontros.',
      'O login é feito com a conta Google e o conteúdo é servido em tempo real pelo Cloud Firestore, permitindo atualizar lições e eventos sem publicar uma nova versão do app.'
    ],
    destaques: [
      { icone: 'fa-book-bible', titulo: 'Lições por mês', texto: 'Conteúdo organizado em meses e temas, com tela de leitura dedicada.' },
      { icone: 'fa-calendar-days', titulo: 'Agenda de eventos', texto: 'Lista de eventos com categoria, data e detalhes.' },
      { icone: 'fa-brands fa-google', titulo: 'Login com Google', texto: 'Autenticação via Firebase Auth e cadastro complementar do perfil.' },
      { icone: 'fa-bolt', titulo: 'Conteúdo em tempo real', texto: 'Lições e eventos atualizados direto no Firestore, sem nova versão do app.' }
    ],
    tecnologias: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/Nathan-Dev-udia/teologia_na_mesa_mobile',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'plenusdesk',
    titulo: 'PlenusDesk',
    subtitulo: 'Painel administrativo para gestão de clientes e documentos fiscais.',
    categoria: 'web',
    plataforma: 'Web (Flask)',
    cor: '#2563eb',
    capa: 'imagens/plenusdesk.png',
    resumo: 'Painel administrativo integrado ao PlenusApp, feito em Flask com Firebase e Google Drive. Gerencia clientes, usuários e documentos fiscais, com controle financeiro e checagem de cupons fiscais.',
    descricao: [
      'O PlenusDesk é o painel usado pelo escritório para administrar os clientes que acessam o PlenusApp: cadastro de empresas e usuários, envio de guias e documentos fiscais e acompanhamento financeiro.',
      'Os documentos são armazenados no Google Drive e as informações sincronizadas com o Firebase, ficando disponíveis instantaneamente no aplicativo do cliente.'
    ],
    destaques: [
      { icone: 'fa-users-gear', titulo: 'Clientes e usuários', texto: 'Cadastro e gestão de empresas e dos usuários que acessam o app.' },
      { icone: 'fa-folder-open', titulo: 'Documentos fiscais', texto: 'Upload e organização de guias e documentos integrados ao Google Drive.' },
      { icone: 'fa-sack-dollar', titulo: 'Controle financeiro', texto: 'Ferramentas para acompanhamento financeiro dos clientes.' },
      { icone: 'fa-receipt', titulo: 'Checagem de cupons', texto: 'Verificação inteligente de cupons fiscais.' }
    ],
    tecnologias: ['Python', 'Flask', 'Firebase', 'Google Drive API'],
    github: 'https://github.com/Nathan-Dev-udia/PlenusDesk',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'plenusapp',
    titulo: 'PlenusApp',
    subtitulo: 'App do cliente para acessar guias e documentos fiscais em tempo real.',
    categoria: 'mobile',
    plataforma: 'Android / iOS',
    cor: '#0ea5e9',
    capa: 'imagens/4teladasguias.png',
    resumo: 'App multiplataforma em Flutter que permite aos clientes acessarem suas guias e documentos fiscais gerenciados pelo PlenusDesk, com sincronização em tempo real e Material Design.',
    descricao: [
      'O PlenusApp é a ponta do cliente do ecossistema Plenus: cada empresa acessa suas guias, impostos e documentos enviados pelo escritório, sem precisar pedir por e-mail ou WhatsApp.',
      'A sincronização com o Firebase faz com que um documento enviado pelo PlenusDesk apareça no app imediatamente.'
    ],
    destaques: [
      { icone: 'fa-file-invoice-dollar', titulo: 'Guias na mão', texto: 'Consulta de guias e documentos fiscais organizados por período.' },
      { icone: 'fa-bolt', titulo: 'Tempo real', texto: 'Documentos sincronizados instantaneamente com o PlenusDesk.' },
      { icone: 'fa-palette', titulo: 'Material Design', texto: 'Interface limpa e consistente em Android e iOS.' }
    ],
    tecnologias: ['Flutter', 'Dart', 'Firebase'],
    github: 'https://github.com/Nathan-Dev-udia/PlenusApp',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'autogest',
    titulo: 'AutoGest',
    subtitulo: 'Gestão de autocenters integrada ao ERP Bling.',
    categoria: 'web',
    plataforma: 'Web (Flask)',
    cor: '#ef4444',
    capa: 'imagens/autogest.jpeg',
    resumo: 'Sistema web Flask com Bling API para gestão de autocenters, consulta de baterias, estoque e dashboard interativo.',
    descricao: [
      'O AutoGest centraliza a rotina de um autocenter: consulta de baterias compatíveis por veículo, visão de estoque e indicadores de vendas.',
      'A integração com a API do Bling evita retrabalho, puxando produtos e estoque direto do ERP já utilizado pela loja.'
    ],
    destaques: [
      { icone: 'fa-car-battery', titulo: 'Consulta de baterias', texto: 'Busca rápida da bateria correta para cada veículo.' },
      { icone: 'fa-plug', titulo: 'Integração Bling', texto: 'Produtos e estoque sincronizados via API do ERP.' },
      { icone: 'fa-chart-line', titulo: 'Dashboard', texto: 'Painel interativo com indicadores de estoque e vendas.' }
    ],
    tecnologias: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Nathan-Dev-udia/AutoGest',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'bateriafacil',
    titulo: 'BateriaFácil',
    subtitulo: 'Identificação de baterias por modelo de carro, direto no balcão.',
    categoria: 'desktop',
    plataforma: 'Windows',
    cor: '#22c55e',
    capa: 'imagens/bateriafacil.jpeg',
    resumo: 'App desktop em C# com SQLite embarcado para identificar baterias por modelo de carro, com instalador para uso no dia a dia comercial.',
    descricao: [
      'O BateriaFácil foi feito para agilizar o atendimento no balcão: o vendedor escolhe o veículo e o sistema mostra as baterias compatíveis na hora.',
      'Por usar SQLite embarcado, funciona 100% offline e é distribuído com instalador próprio.'
    ],
    destaques: [
      { icone: 'fa-magnifying-glass', titulo: 'Busca por veículo', texto: 'Seleção de marca e modelo para encontrar a bateria ideal.' },
      { icone: 'fa-database', titulo: 'Offline', texto: 'Banco SQLite embarcado, sem depender de internet.' },
      { icone: 'fa-box', titulo: 'Instalador', texto: 'Distribuído com instalador Inno Setup para uso comercial.' }
    ],
    tecnologias: ['C#', '.NET', 'SQLite', 'Inno Setup'],
    github: 'https://github.com/Nathan-Dev-udia/BateriaFacil',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'react-node-bateria',
    titulo: 'React Node Bateria',
    subtitulo: 'API REST + front-end React para recomendação de baterias.',
    categoria: 'web',
    plataforma: 'Web',
    cor: '#06b6d4',
    capa: 'imagens/nodereact.png',
    resumo: 'Projeto fullstack com API Node.js + Express sobre SQLite e front-end em React para consulta e recomendação de baterias automotivas por veículo, marca e amperagem.',
    descricao: [
      'Versão web e fullstack da ideia do BateriaFácil: uma API REST em Node.js + Express expõe os dados de um banco SQLite e um front-end em React faz a consulta.',
      'O projeto foi uma forma de praticar a separação entre back-end e front-end e o consumo de APIs.'
    ],
    destaques: [
      { icone: 'fa-server', titulo: 'API REST', texto: 'Endpoints em Express consultando o banco SQLite local.' },
      { icone: 'fa-filter', titulo: 'Filtros', texto: 'Busca por veículo, marca e amperagem.' },
      { icone: 'fa-brands fa-react', titulo: 'Front-end React', texto: 'Interface reativa consumindo a API.' }
    ],
    tecnologias: ['React', 'Node.js', 'Express', 'SQLite', 'JavaScript'],
    github: 'https://github.com/Nathan-Dev-udia/react-node-bateria-api',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'backup-drive-csharp',
    titulo: 'Backup Google DriveAPI',
    subtitulo: 'Backup de pastas para o Google Drive com um clique.',
    categoria: 'desktop',
    plataforma: 'Windows',
    cor: '#4285f4',
    capa: 'imagens/pixeldrive.png',
    resumo: 'App desktop em C# que compacta e envia pastas locais ao Google Drive via API, com apenas um clique. Interface moderna e instalador incluso.',
    descricao: [
      'Ferramenta para quem precisa fazer backup de pastas importantes sem complicação: escolhe a pasta, clica e o app compacta e envia para o Google Drive.',
      'Usa a API oficial do Google Drive com autenticação OAuth e é distribuído com instalador.'
    ],
    destaques: [
      { icone: 'fa-file-zipper', titulo: 'Compactação', texto: 'Pastas compactadas automaticamente antes do envio.' },
      { icone: 'fa-cloud-arrow-up', titulo: 'Google Drive API', texto: 'Upload direto para a conta do usuário via OAuth.' },
      { icone: 'fa-hand-pointer', titulo: 'Um clique', texto: 'Interface moderna focada em simplicidade.' }
    ],
    tecnologias: ['C#', '.NET', 'Google Drive API', 'Inno Setup'],
    github: 'https://github.com/Nathan-Dev-udia/BackupDriveCSharp',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'tkbackupdrive',
    titulo: 'TkBackupDrive',
    subtitulo: 'Backup automatizado em Python com nomeação por data e hora.',
    categoria: 'automacao',
    plataforma: 'Desktop (Python)',
    cor: '#3776ab',
    capa: 'imagens/tkbackup.png',
    resumo: 'Backup automatizado em Python com Tkinter, enviando pastas para o Google Drive com nomeação por data e hora.',
    descricao: [
      'Versão em Python da ferramenta de backup: interface simples em Tkinter que envia pastas para o Google Drive, nomeando cada backup com data e hora para facilitar o histórico.'
    ],
    destaques: [
      { icone: 'fa-clock', titulo: 'Versionamento por data', texto: 'Cada backup recebe data e hora no nome.' },
      { icone: 'fa-cloud-arrow-up', titulo: 'Google Drive', texto: 'Envio automático via API.' },
      { icone: 'fa-window-maximize', titulo: 'Tkinter', texto: 'Interface gráfica leve e nativa.' }
    ],
    tecnologias: ['Python', 'Google Drive API'],
    github: 'https://github.com/Nathan-Dev-udia/TkBackupDrive',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'nfe-automation',
    titulo: 'Nfe Automation',
    subtitulo: 'Robô para cadastro de produtos e notas fiscais.',
    categoria: 'automacao',
    plataforma: 'Script (Python)',
    cor: '#14b8a6',
    capa: 'imagens/nfeautomacao.png',
    resumo: 'Script Python com Selenium e PyAutoGUI para automação do cadastro de produtos e notas fiscais no ConnectUse.',
    descricao: [
      'Automação criada para eliminar horas de digitação manual: o robô lê os dados das notas e preenche o cadastro de produtos e notas fiscais no sistema ConnectUse.',
      'Combina Selenium para a navegação web com PyAutoGUI para interações que não são acessíveis pelo DOM.'
    ],
    destaques: [
      { icone: 'fa-robot', titulo: 'RPA', texto: 'Preenchimento automático de formulários repetitivos.' },
      { icone: 'fa-globe', titulo: 'Selenium', texto: 'Navegação e interação automatizada no navegador.' },
      { icone: 'fa-computer-mouse', titulo: 'PyAutoGUI', texto: 'Controle de mouse e teclado para etapas fora do navegador.' }
    ],
    tecnologias: ['Python', 'Selenium'],
    github: 'https://github.com/Nathan-Dev-udia/nfe-automation-script',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'dashboard-vendas',
    titulo: 'Dashboard de Vendas',
    subtitulo: 'Painel interativo de vendas em Streamlit.',
    categoria: 'automacao',
    plataforma: 'Web (Streamlit)',
    cor: '#ff4b4b',
    capa: 'imagens/streamlit.png',
    resumo: 'Dashboard de vendas interativo em Streamlit, com filtros, métricas e gráficos dinâmicos.',
    descricao: [
      'Dashboard para análise de vendas construído em Streamlit: filtros por período e categoria atualizam métricas e gráficos instantaneamente.'
    ],
    destaques: [
      { icone: 'fa-sliders', titulo: 'Filtros dinâmicos', texto: 'Recorte dos dados por período, produto e categoria.' },
      { icone: 'fa-gauge-high', titulo: 'Métricas', texto: 'KPIs de vendas calculados em tempo real.' },
      { icone: 'fa-chart-pie', titulo: 'Gráficos', texto: 'Visualizações interativas para análise rápida.' }
    ],
    tecnologias: ['Python', 'Streamlit', 'Pandas'],
    github: 'https://github.com/Nathan-Dev-udia/Streamlit',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'plennus',
    titulo: 'Plennus',
    subtitulo: 'Importação e visualização de XMLs de NF-e.',
    categoria: 'desktop',
    plataforma: 'Windows',
    cor: '#1e40af',
    capa: 'imagens/plenus.png',
    resumo: 'Aplicação desktop C# para importação e visualização de XMLs de NF-e, exibindo dados de emitente, produtos e impostos.',
    descricao: [
      'Ferramenta para conferência rápida de notas fiscais: importa o XML da NF-e e apresenta de forma organizada os dados do emitente, os produtos e os impostos.'
    ],
    destaques: [
      { icone: 'fa-file-code', titulo: 'Leitura de XML', texto: 'Parser dos arquivos de NF-e.' },
      { icone: 'fa-table', titulo: 'Visualização organizada', texto: 'Emitente, produtos e impostos em telas claras.' },
      { icone: 'fa-scale-balanced', titulo: 'Conferência fiscal', texto: 'Facilita a checagem de valores e tributos.' }
    ],
    tecnologias: ['C#', '.NET'],
    github: 'https://github.com/Nathan-Dev-udia/Plennus',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'jogodavelha',
    titulo: 'Jogo da Velha 1.0 (XAML)',
    subtitulo: 'Estudo de interfaces XAML com separação entre lógica e visual.',
    categoria: 'estudos',
    plataforma: 'Windows',
    cor: '#a855f7',
    capa: 'imagens/jogodavelha.png',
    resumo: 'Projeto de estudo para interfaces em XAML com C#, focado em separar lógica e visual.',
    descricao: [
      'Projeto de estudo para aprender a construir interfaces declarativas em XAML com C#, mantendo a lógica do jogo separada da camada visual.'
    ],
    destaques: [
      { icone: 'fa-object-group', titulo: 'XAML', texto: 'Interface declarativa e estilizada.' },
      { icone: 'fa-code', titulo: 'Separação de camadas', texto: 'Lógica do jogo independente da interface.' }
    ],
    tecnologias: ['C#', '.NET'],
    github: 'https://github.com/Nathan-Dev-udia/jogodavelha1.0',
    repoPrivado: false,
    prints: []
  },
  {
    id: 'beecrowd',
    titulo: 'Resoluções do Beecrowd',
    subtitulo: 'Soluções de problemas de lógica em Python e Kotlin.',
    categoria: 'estudos',
    plataforma: 'Algoritmos',
    cor: '#eab308',
    capa: 'imagens/beec.png',
    resumo: 'Soluções em Python e Kotlin para problemas do Beecrowd (URI), reforçando lógica de programação durante a graduação.',
    descricao: [
      'Repositório com minhas soluções para problemas do Beecrowd (antigo URI Online Judge), resolvidos durante a graduação para praticar lógica, algoritmos e estruturas de dados.'
    ],
    destaques: [
      { icone: 'fa-brain', titulo: 'Lógica', texto: 'Problemas de matemática, strings, estruturas e grafos.' },
      { icone: 'fa-code-compare', titulo: 'Duas linguagens', texto: 'Soluções em Python e Kotlin.' }
    ],
    tecnologias: ['Python', 'Kotlin'],
    github: 'https://github.com/Nathan-Dev-udia/beecrownd-kt-py',
    repoPrivado: false,
    prints: []
  }
];
