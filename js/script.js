/* ================================================
   PORTFÓLIO - Alexander Kolacz
   JavaScript principal
   ================================================ */

/* -----------------------------------------------
   1. MENU ATIVO — detecta a página atual
   ----------------------------------------------- */
function marcarPaginaAtiva() {
    const links = document.querySelectorAll('nav a');
    const pagAtual = window.location.pathname.split('/').pop() || 'index.html';

    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === pagAtual || (pagAtual === '' && href === 'index.html')) {
            link.classList.add('ativa');
        } else {
            link.classList.remove('ativa');
        }
    });
}

/* -----------------------------------------------
   2. EFEITO MÁQUINA DE ESCREVER (typewriter)
   ----------------------------------------------- */
function typewriter(elementoId, texto, velocidade = 55) {
    const el = document.getElementById(elementoId);
    if (!el) return;

    let i = 0;
    el.innerHTML = '<span class="cursor"></span>';

    function escrever() {
        if (i < texto.length) {
            const cursor = el.querySelector('.cursor');
            el.insertBefore(document.createTextNode(texto.charAt(i)), cursor);
            i++;
            setTimeout(escrever, velocidade);
        }
    }

    // pequeno delay antes de começar
    setTimeout(escrever, 600);
}

/* -----------------------------------------------
   3. ANIMAÇÃO DE ENTRADA DAS CARDS/ITENS (IntersectionObserver)
   ----------------------------------------------- */
function observarEntrada() {
    const elementos = document.querySelectorAll('.card, .skill-item, .timeline-item, .rede-card, .info-card');

    if (!('IntersectionObserver' in window)) {
        elementos.forEach(el => el.style.opacity = '1');
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visivel');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    elementos.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(18px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });
}

// Adiciona classe que aciona CSS
document.addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style');
    style.textContent = '.visivel { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);
});

/* -----------------------------------------------
   4. CONTADOR DE ESTATÍSTICAS (sobre.html)
   ----------------------------------------------- */
function animarContadores() {
    const contadores = document.querySelectorAll('[data-count]');
    if (!contadores.length) return;

    contadores.forEach(el => {
        const alvo = parseInt(el.dataset.count);
        const sufixo = el.dataset.suffix || '';
        let atual = 0;
        const passo = Math.ceil(alvo / 40);

        const intervalo = setInterval(() => {
            atual = Math.min(atual + passo, alvo);
            el.textContent = atual + sufixo;
            if (atual >= alvo) clearInterval(intervalo);
        }, 35);
    });
}

/* -----------------------------------------------
   5. INICIALIZAÇÃO
   ----------------------------------------------- */
window.addEventListener('load', () => {
    marcarPaginaAtiva();
    observarEntrada();

    // Typewriter só no index
    if (document.getElementById('cargo')) {
        typewriter('cargo', 'Colaborador Volkswagen • Engenheiro de Software em formação');
    }

    // Contadores na página sobre
    if (document.querySelector('[data-count]')) {
        setTimeout(animarContadores, 400);
    }
});
