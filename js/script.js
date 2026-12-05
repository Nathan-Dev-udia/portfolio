/* ---------- Cards de projetos (gerados a partir de projetos.js) ---------- */
function escHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function renderizarProjetos(filtro) {
  const lista = document.getElementById('lista-projetos');
  if (!lista || !window.PROJETOS) return;
  const categorias = window.CATEGORIAS || {};

  const projetos = window.PROJETOS.filter(p => !filtro || filtro === 'todos' || p.categoria === filtro);

  lista.innerHTML = projetos.map((p, i) => {
    const cat = categorias[p.categoria] || { nome: p.categoria, icone: 'fa-folder' };
    const tags = p.tecnologias.slice(0, 3).map(t => `<span>${escHtml(t)}</span>`).join('');
    return `
      <div class="projeto-card" style="--cor:${escHtml(p.cor || '#6366f1')}; --i:${i}">
        <a href="projeto.html?id=${encodeURIComponent(p.id)}">
          <div class="card-capa ${p.capaTipo === 'logo' ? 'is-logo' : ''}">
            <img src="${escHtml(p.capa)}" alt="Capa do projeto ${escHtml(p.titulo)}" loading="lazy" />
            <span class="card-cat"><i class="fas ${escHtml(cat.icone)}"></i> ${escHtml(cat.nome)}</span>
          </div>
          <div class="info">
            <h3>${escHtml(p.titulo)}</h3>
            <p>${escHtml(p.resumo)}</p>
            <div class="card-rodape">
              <div class="card-tags">${tags}</div>
              <span class="card-cta">Ver projeto <i class="fas fa-arrow-right"></i></span>
            </div>
          </div>
        </a>
      </div>`;
  }).join('');
}

function renderizarFiltros() {
  const box = document.getElementById('filtros-projetos');
  if (!box || !window.PROJETOS) return;
  const categorias = window.CATEGORIAS || {};
  const usadas = [...new Set(window.PROJETOS.map(p => p.categoria))];

  const botoes = [{ id: 'todos', nome: 'Todos', icone: 'fa-border-all' }]
    .concat(usadas.map(id => ({ id, ...(categorias[id] || { nome: id, icone: 'fa-folder' }) })));

  box.innerHTML = botoes.map(b => {
    const qtd = b.id === 'todos' ? window.PROJETOS.length : window.PROJETOS.filter(p => p.categoria === b.id).length;
    return `<button class="filtro${b.id === 'todos' ? ' ativo' : ''}" data-filtro="${b.id}" role="tab">
      <i class="fas ${b.icone}"></i> ${escHtml(b.nome)} <small>${qtd}</small></button>`;
  }).join('');

  box.addEventListener('click', e => {
    const btn = e.target.closest('.filtro');
    if (!btn) return;
    box.querySelectorAll('.filtro').forEach(f => f.classList.remove('ativo'));
    btn.classList.add('ativo');
    renderizarProjetos(btn.dataset.filtro);
    atualizarScroll();
  });
}

renderizarFiltros();
renderizarProjetos('todos');

/* ---------- Troca de seções com transição ---------- */
function irPara(destino, comAnimacao = true) {
  const nova = document.getElementById(destino);
  if (!nova) return;

  document.querySelectorAll('.nav-links a').forEach(l => {
    l.classList.toggle('ativo', l.getAttribute('href') === '#' + destino);
  });

  const atual = document.querySelector('.secao.ativa');
  if (atual === nova) return;

  const ativar = () => {
    if (atual) {
      atual.classList.remove('escondida');
      atual.classList.remove('projetos-animada');
    }
    nova.classList.add('ativa');

    if (nova.id === 'projetos') {
      void nova.offsetWidth;
      nova.classList.add('projetos-animada');
    }

    document.querySelector('.conteudo').scrollTop = 0;
    atualizarScroll();
  };

  if (atual) {
    atual.classList.remove('ativa');
    if (comAnimacao) {
      atual.classList.add('escondida');
      setTimeout(ativar, 500);
      return;
    }
  }
  ativar();
}

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const destino = link.getAttribute('href').replace('#', '');
    history.replaceState(null, '', '#' + destino);
    irPara(destino);
  });
});

/* ---------- Alternância de modo escuro/claro (salvo entre páginas) ---------- */
const btnModo = document.getElementById('modo-toggle');
const iconModo = document.getElementById('modo-icon');
const textoModo = document.getElementById('modo-texto');
const body = document.body;

const temaSalvo = localStorage.getItem('tema') === 'dark';
body.classList.toggle('dark', temaSalvo);
atualizarModoBtn(temaSalvo);

if (btnModo) {
  btnModo.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark');
    localStorage.setItem('tema', isDark ? 'dark' : 'light');
    atualizarModoBtn(isDark);
  });
}

function atualizarModoBtn(isDark) {
  if (iconModo) iconModo.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  if (textoModo) textoModo.textContent = isDark ? 'Modo Claro' : 'Modo Escuro';
}

/* ---------- Verifica e ativa/desativa scroll por seção ---------- */
function atualizarScroll() {
  const conteudo = document.querySelector('.conteudo');
  const ativa = document.querySelector('.secao.ativa');
  if (!conteudo || !ativa) return;

  if (ativa.scrollHeight > conteudo.clientHeight) {
    conteudo.style.overflowY = 'auto';
  } else {
    conteudo.style.overflowY = 'hidden';
  }
}

/* ---------- Seção inicial (permite voltar da página do projeto em #projetos) ---------- */
const inicial = location.hash.replace('#', '');
if (inicial && document.getElementById(inicial)) {
  irPara(inicial, false);
} else {
  document.querySelector('.nav-links a[href="#sobre"]').classList.add('ativo');
}

window.addEventListener('load', atualizarScroll);
window.addEventListener('resize', atualizarScroll);
