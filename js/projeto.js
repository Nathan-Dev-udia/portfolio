(function () {
  var root = document.getElementById('pj-root');
  var projetos = window.PROJETOS || [];
  var categorias = window.CATEGORIAS || {};
  var techIcons = window.TECNOLOGIAS || {};

  document.getElementById('ano').textContent = new Date().getFullYear();

  /* ---------- Tema (compartilhado com a home via localStorage) ---------- */
  var html = document.documentElement;
  var iconModo = document.getElementById('modo-icon');
  function aplicarIcone() {
    iconModo.className = html.classList.contains('dark') ? 'fas fa-sun' : 'fas fa-moon';
  }
  aplicarIcone();
  document.getElementById('modo-toggle').addEventListener('click', function () {
    var dark = html.classList.toggle('dark');
    localStorage.setItem('tema', dark ? 'dark' : 'light');
    aplicarIcone();
  });

  /* ---------- Utilidades ---------- */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function iconeClasse(icone) {
    return icone.indexOf('fa-brands') === 0 ? icone : 'fas ' + icone;
  }
  function chipTech(nome) {
    var src = techIcons[nome];
    return '<li class="pj-tech">' +
      (src ? '<img src="' + esc(src) + '" alt="" loading="lazy" />' : '<i class="fas fa-code"></i>') +
      '<span>' + esc(nome) + '</span></li>';
  }

  /* ---------- Projeto atual ---------- */
  var params = new URLSearchParams(location.search);
  var id = params.get('id');
  var idx = -1;
  for (var i = 0; i < projetos.length; i++) {
    if (projetos[i].id === id) { idx = i; break; }
  }

  if (idx === -1) {
    document.title = 'Projeto não encontrado | Nathan Fernandes';
    root.innerHTML =
      '<section class="pj-vazio pj-container">' +
        '<i class="fas fa-compass"></i>' +
        '<h1>Projeto não encontrado</h1>' +
        '<p>O projeto que você procura não existe ou mudou de endereço.</p>' +
        '<a class="pj-btn pj-btn-primario" href="index.html#projetos"><i class="fas fa-arrow-left"></i> Ver todos os projetos</a>' +
      '</section>';
    return;
  }

  var p = projetos[idx];
  var cat = categorias[p.categoria] || { nome: p.categoria, icone: 'fa-folder' };
  var prints = p.prints || [];
  var anterior = projetos[(idx - 1 + projetos.length) % projetos.length];
  var proximo = projetos[(idx + 1) % projetos.length];

  document.title = p.titulo + ' | Nathan Fernandes';
  var metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', p.resumo);
  document.body.style.setProperty('--cor', p.cor || '#6366f1');

  /* ---------- Blocos ---------- */
  var botaoCodigo = p.repoPrivado
    ? '<span class="pj-btn pj-btn-desativado" title="O código deste projeto é privado"><i class="fas fa-lock"></i> Código privado</span>'
    : '<a class="pj-btn ' + (p.demo ? 'pj-btn-secundario' : 'pj-btn-primario') + '" href="' + esc(p.github) + '" target="_blank" rel="noopener noreferrer"><i class="fab fa-github"></i> Ver código no GitHub</a>';

  var botaoDemo = p.demo
    ? '<a class="pj-btn pj-btn-primario" href="' + esc(p.demo) + '" target="_blank" rel="noopener noreferrer"><i class="fas fa-arrow-up-right-from-square"></i> Acessar projeto online</a>'
    : '';

  var hero =
    '<section class="pj-hero">' +
      '<div class="pj-hero-bg" aria-hidden="true"></div>' +
      '<div class="pj-container pj-hero-grid">' +
        '<div class="pj-hero-texto reveal">' +
          '<span class="pj-badge"><i class="fas ' + esc(cat.icone) + '"></i> ' + esc(cat.nome) + '</span>' +
          '<h1>' + esc(p.titulo) + '</h1>' +
          '<p class="pj-subtitulo">' + esc(p.subtitulo) + '</p>' +
          '<ul class="pj-meta">' +
            '<li><i class="fas fa-layer-group"></i> ' + esc(p.plataforma) + '</li>' +
            '<li><i class="fas fa-code"></i> ' + esc(p.tecnologias.slice(0, 3).join(' · ')) + '</li>' +
          '</ul>' +
          '<div class="pj-acoes">' +
            botaoDemo +
            botaoCodigo +
            '<a class="pj-btn pj-btn-secundario" href="#galeria"><i class="fas fa-images"></i> Ver telas</a>' +
          '</div>' +
        '</div>' +
        '<div class="pj-hero-visual reveal">' +
          '<div class="pj-capa ' + (p.capaTipo === 'logo' ? 'is-logo' : '') + '">' +
            '<img src="' + esc(p.capa) + '" alt="Capa do projeto ' + esc(p.titulo) + '" />' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';

  var visaoGeral =
    '<section class="pj-secao pj-container pj-visao">' +
      '<div class="pj-visao-texto reveal">' +
        '<h2 class="pj-titulo-secao"><span>01</span> Visão geral</h2>' +
        p.descricao.map(function (par) { return '<p>' + esc(par) + '</p>'; }).join('') +
      '</div>' +
      '<aside class="pj-ficha reveal">' +
        '<h3>Ficha técnica</h3>' +
        '<dl>' +
          '<div><dt>Categoria</dt><dd>' + esc(cat.nome) + '</dd></div>' +
          '<div><dt>Plataforma</dt><dd>' + esc(p.plataforma) + '</dd></div>' +
          '<div><dt>Stack principal</dt><dd>' + esc(p.tecnologias.slice(0, 2).join(' + ')) + '</dd></div>' +
          '<div><dt>Código</dt><dd>' + (p.repoPrivado ? '<i class="fas fa-lock"></i> Privado' : '<i class="fas fa-lock-open"></i> Aberto') + '</dd></div>' +
        '</dl>' +
      '</aside>' +
    '</section>';

  var destaques =
    '<section class="pj-secao pj-container">' +
      '<h2 class="pj-titulo-secao reveal"><span>02</span> Destaques</h2>' +
      '<div class="pj-destaques">' +
        p.destaques.map(function (d) {
          return '<article class="pj-destaque reveal">' +
            '<div class="pj-destaque-icone"><i class="' + esc(iconeClasse(d.icone)) + '"></i></div>' +
            '<h3>' + esc(d.titulo) + '</h3>' +
            '<p>' + esc(d.texto) + '</p>' +
          '</article>';
        }).join('') +
      '</div>' +
    '</section>';

  var tecnologias =
    '<section class="pj-secao pj-container">' +
      '<h2 class="pj-titulo-secao reveal"><span>03</span> Tecnologias</h2>' +
      '<ul class="pj-techs reveal">' + p.tecnologias.map(chipTech).join('') + '</ul>' +
    '</section>';

  var galeriaConteudo = prints.length
    ? '<div class="pj-galeria">' +
        prints.map(function (pr, n) {
          return '<button class="pj-print reveal" data-index="' + n + '" aria-label="Ampliar: ' + esc(pr.legenda || p.titulo) + '">' +
            '<img src="' + esc(pr.src) + '" alt="' + esc(pr.legenda || 'Tela do ' + p.titulo) + '" loading="lazy" />' +
            (pr.legenda ? '<span>' + esc(pr.legenda) + '</span>' : '') +
            '<i class="fas fa-expand"></i>' +
          '</button>';
        }).join('') +
      '</div>'
    : '<div class="pj-galeria-vazia reveal">' +
        '<div class="pj-mock" aria-hidden="true"><span></span><span></span><span></span></div>' +
        '<div><h3>Telas em breve</h3><p>Os prints deste projeto estão sendo preparados. Enquanto isso, você pode conferir o código no GitHub.</p></div>' +
      '</div>';

  var galeria =
    '<section class="pj-secao pj-container" id="galeria">' +
      '<h2 class="pj-titulo-secao reveal"><span>04</span> Telas do projeto</h2>' +
      galeriaConteudo +
    '</section>';

  var cta =
    '<section class="pj-secao pj-container">' +
      '<div class="pj-cta reveal">' +
        '<div>' +
          '<h2>Quer ver como foi construído?</h2>' +
          '<p>' + (p.repoPrivado
            ? 'O código deste projeto é privado, mas posso apresentar a arquitetura e as decisões técnicas em uma conversa.'
            : 'O código-fonte completo está disponível no GitHub. Fique à vontade para explorar, ou me chame para conversar sobre o projeto.') + '</p>' +
        '</div>' +
        '<div class="pj-cta-acoes">' +
          botaoDemo +
          botaoCodigo +
          '<a class="pj-btn pj-btn-fantasma" href="mailto:nathan.dev.udia@gmail.com?subject=' + encodeURIComponent('Sobre o projeto ' + p.titulo) + '"><i class="fas fa-envelope"></i> Falar comigo</a>' +
        '</div>' +
      '</div>' +
    '</section>';

  var navegacao =
    '<nav class="pj-container pj-navproj" aria-label="Outros projetos">' +
      '<a href="projeto.html?id=' + encodeURIComponent(anterior.id) + '" class="pj-navcard">' +
        '<i class="fas fa-arrow-left"></i><div><small>Anterior</small><strong>' + esc(anterior.titulo) + '</strong></div>' +
      '</a>' +
      '<a href="projeto.html?id=' + encodeURIComponent(proximo.id) + '" class="pj-navcard pj-navcard-prox">' +
        '<div><small>Próximo</small><strong>' + esc(proximo.titulo) + '</strong></div><i class="fas fa-arrow-right"></i>' +
      '</a>' +
    '</nav>';

  root.innerHTML = hero + visaoGeral + destaques + tecnologias + galeria + cta + navegacao;

  /* ---------- Animação de entrada ao rolar ---------- */
  var reveals = root.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { obs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visivel'); });
  }

  /* ---------- Lightbox ---------- */
  if (!prints.length) return;
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lb-img');
  var lbLegenda = document.getElementById('lb-legenda');
  var atual = 0;

  function mostrar(n) {
    atual = (n + prints.length) % prints.length;
    lbImg.src = prints[atual].src;
    lbImg.alt = prints[atual].legenda || p.titulo;
    lbLegenda.textContent = prints[atual].legenda || '';
  }
  function abrir(n) {
    mostrar(n);
    lb.classList.add('aberto');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function fechar() {
    lb.classList.remove('aberto');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  root.querySelectorAll('.pj-print').forEach(function (btn) {
    btn.addEventListener('click', function () { abrir(parseInt(btn.dataset.index, 10)); });
  });
  lb.querySelector('.lb-fechar').addEventListener('click', fechar);
  lb.querySelector('.lb-ant').addEventListener('click', function () { mostrar(atual - 1); });
  lb.querySelector('.lb-prox').addEventListener('click', function () { mostrar(atual + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) fechar(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('aberto')) return;
    if (e.key === 'Escape') fechar();
    if (e.key === 'ArrowLeft') mostrar(atual - 1);
    if (e.key === 'ArrowRight') mostrar(atual + 1);
  });
  if (prints.length < 2) lb.classList.add('unico');
})();
