/* =========================================================
   QFG Curitiba — scripts do site
   Aqui ficam: menu e rodapé (iguais em todas as páginas),
   contagem para o próximo culto, agenda automática,
   devocional, visualizador de imagens e animações.
   ========================================================= */
{
  /* ---------- CONFIGURAÇÕES FÁCEIS DE EDITAR ---------- */
  const IGREJA = {
    whatsapp: "https://wa.me/5541997721943",
    youtube: "https://www.youtube.com/@QFG_Curitiba",
    instagram: "https://www.instagram.com/qfgcuritiba/",
    facebook: "https://www.facebook.com/qfgcuritibaavante",
    tiktok: "https://www.tiktok.com/@qfg_curitiba"
  };

  // Cultos usados na contagem "Próximo culto" (0 = domingo ... 6 = sábado)
  const CULTOS = [
    { dia: 0, h: 19, m: 0, nome: "Culto da Família" },
    { dia: 3, h: 20, m: 0, nome: "Quarta de Milagres" },
    { dia: 6, h: 18, m: 0, nome: "Escola Bíblica" },
    { dia: 6, h: 20, m: 0, nome: "Culto Inconformados" }
  ];

  // Agenda semanal — o calendário é montado sozinho todo mês a partir daqui.
  // "semanas" (opcional) = em quais semanas do mês acontece. Ex.: [1] = só na 1ª; [1,3] = 1ª e 3ª.
  // tipo: "culto", "escola", "especial" ou "" (muda a cor no calendário)
  const AGENDA_SEMANAL = [
    { dia: 1, hora: "05h", nome: "Oração Legendários", semanas: [1], tipo: "especial" },
    { dia: 1, hora: "18h", nome: "Projeto Jonas", tipo: "" },
    { dia: 2, hora: "20h", nome: "Escola de Ester", tipo: "escola" },
    { dia: 3, hora: "09h", nome: "Jejum", tipo: "" },
    { dia: 3, hora: "20h", nome: "Culto de Milagres", tipo: "culto" },
    { dia: 4, hora: "20h", nome: "Escola Sacerdócio Real", tipo: "escola" },
    { dia: 4, hora: "20h", nome: "Elas com DEUS", semanas: [1, 3], tipo: "" },
    { dia: 6, hora: "18h", nome: "Escola Bíblica", tipo: "escola" },
    { dia: 6, hora: "20h", nome: "Inconformados", tipo: "culto" },
    { dia: 0, hora: "19h", nome: "Culto de SANTA CEIA", semanas: [1], tipo: "especial" },
    { dia: 0, hora: "19h", nome: "Culto das PRIMÍCIAS", semanas: [2], tipo: "especial" },
    { dia: 0, hora: "19h", nome: "Culto da Família", semanas: [3, 4, 5], tipo: "culto" }
  ];

  // Eventos especiais (datas únicas). Formato da data: "AAAA-MM-DD".
  // Para ADICIONAR um evento, copie uma linha e mude a data, hora e nome.
  const EVENTOS_ESPECIAIS = [
    { data: "2026-08-27", hora: "20h", nome: "FORMATURA Sacerdócio Real" },
    { data: "2026-08-28", hora: "19h", nome: "Churrasco e Culto dos Homens" }
  ];

  const VERSICULOS = [
    ["Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar o fim que esperais.", "Jeremias 29:11"],
    ["Mas graças a Deus, que nos dá a vitória por nosso Senhor Jesus Cristo.", "1 Coríntios 15:57"],
    ["E eis que eu estou convosco todos os dias, até a consumação dos séculos.", "Mateus 28:20"],
    ["O Senhor é o meu pastor, nada me faltará.", "Salmos 23:1"],
    ["Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.", "João 3:16"],
    ["Jesus Cristo é o mesmo, ontem, e hoje, e eternamente.", "Hebreus 13:8"],
    ["Posso todas as coisas naquele que me fortalece.", "Filipenses 4:13"],
    ["Mas recebereis a virtude do Espírito Santo, que há de vir sobre vós; e ser-me-eis testemunhas.", "Atos 1:8"],
    ["Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará.", "Salmos 37:5"],
    ["Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.", "Mateus 11:28"],
    ["Eu sou o caminho, e a verdade, e a vida.", "João 14:6"],
    ["Os que esperam no Senhor renovarão as suas forças.", "Isaías 40:31"],
    ["Lâmpada para os meus pés é tua palavra, e luz para o meu caminho.", "Salmos 119:105"],
    ["Eu e a minha casa serviremos ao Senhor.", "Josué 24:15"]
  ];

  /* ---------- Ícones ---------- */
  const ICO = {
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.4-1.6.5-4.8.5-4.8s0-3.2-.5-4.8ZM9.7 15.1V8.9L15.5 12Z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    face: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6.5c0-.8.2-1.3 1.4-1.3H17V2.2C16.7 2.1 15.7 2 14.6 2 12.2 2 10.6 3.4 10.6 6.1V8H8v3.4h2.6V22H14V11.4h2.7L17 8Z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.2a2.9 2.9 0 1 1-2.1-2.8V9a6.3 6.3 0 1 0 5.4 6.2V8.6a8 8 0 0 0 4.6 1.5V6.8a4.7 4.7 0 0 1-4.6-4.8Z"/></svg>',
    zap: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1a17 17 0 0 1-1.7-.6 13.4 13.4 0 0 1-5.1-4.5 5.8 5.8 0 0 1-1.2-3.1 3.3 3.3 0 0 1 1-2.5 1.1 1.1 0 0 1 .8-.4h.6c.2 0 .4 0 .7.5l.9 2.2c.1.2.1.4 0 .6l-.3.5-.5.5c-.1.2-.3.3-.1.6a9 9 0 0 0 1.6 2 8 8 0 0 0 2.4 1.5c.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.3.7-.2l2.1 1c.3.2.5.2.6.4a2.7 2.7 0 0 1-.2 1.4Z"/></svg>',
    livro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>'
  };
  window.QFG_ICO = ICO;
  document.querySelectorAll("[data-ico]").forEach(el => { el.innerHTML = ICO[el.dataset.ico] || ""; });
  window.QFG = IGREJA;

  /* ---------- Cabeçalho ---------- */
  const pagina = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";
  const links = [
    ["index", "Início"], ["quem-somos", "Quem somos"], ["ministerios", "Ministérios"],
    ["agenda", "Agenda"], ["escolas", "Escolas"], ["projetos", "Projetos Sociais"]
  ];
  const topo = document.getElementById("topo");
  if (topo) {
    topo.className = "topo";
    topo.innerHTML = `
      <div class="conteudo topo-inner">
        <a class="marca" href="index.html">
          <img src="imagens/logo-igreja.png" alt="Logo QFG Curitiba">
          <div><strong>QFG Curitiba</strong><span>Templo Arca</span></div>
        </a>
        <button class="abrir-menu" aria-label="Abrir menu" aria-expanded="false"><span></span></button>
        <ul class="menu">
          ${links.map(([p, t]) => `<li><a href="${p}.html"${p === pagina ? ' aria-current="page"' : ""}>${t}</a></li>`).join("")}
          <li><a class="btn-vivo" href="${IGREJA.youtube}" target="_blank" rel="noopener">Ao vivo</a></li>
        </ul>
      </div>`;
    const btn = topo.querySelector(".abrir-menu");
    btn.addEventListener("click", () => {
      const aberto = topo.classList.toggle("aberto");
      btn.setAttribute("aria-expanded", aberto);
    });
  }

  /* ---------- Rodapé ---------- */
  const rodape = document.getElementById("rodape");
  if (rodape) {
    rodape.className = "rodape";
    rodape.innerHTML = `
      <div class="conteudo">
        <div class="rodape-grade">
          <div>
            <a class="marca" href="index.html">
              <img src="imagens/logo-igreja.png" alt="">
              <div><strong>Igreja Quadrangular Família Global</strong><span>Templo Arca · Curitiba/PR</span></div>
            </a>
            <p style="margin-top:16px">Ministério: Bp. William Ortiz e Prª Carla Ortiz</p>
            <div class="sociais">
              <a href="${IGREJA.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${ICO.play}</a>
              <a href="${IGREJA.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICO.insta}</a>
              <a href="${IGREJA.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${ICO.face}</a>
              <a href="${IGREJA.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${ICO.tiktok}</a>
            </div>
          </div>
          <div><h4>A igreja</h4><ul>
            <li><a href="quem-somos.html">Quem somos</a></li>
            <li><a href="ministerios.html">Ministérios</a></li>
            <li><a href="projetos.html">Projetos Sociais</a></li>
          </ul></div>
          <div><h4>Participe</h4><ul>
            <li><a href="agenda.html">Agenda</a></li>
            <li><a href="escolas.html">Escolas</a></li>
            <li><a href="dizimos.html">Dízimos e Ofertas</a></li>
          </ul></div>
          <div><h4>Contato</h4><ul>
            <li><a href="${IGREJA.whatsapp}" target="_blank" rel="noopener">Fale conosco (WhatsApp)</a></li>
            <li><a href="redes.html">Redes sociais</a></li>
            <li><a href="${IGREJA.youtube}" target="_blank" rel="noopener">Assista ao vivo</a></li>
          </ul></div>
        </div>
        <div class="direitos">
          <span>© ${new Date().getFullYear()} Igreja Quadrangular Família Global — Curitiba/PR</span>
          <span>Jesus Cristo salva, batiza, cura e em breve voltará.</span>
        </div>
      </div>`;
  }

  /* ---------- Fundo (céu) ---------- */
  if (!document.querySelector(".ceu")) {
    const ceu = document.createElement("div");
    ceu.className = "ceu";
    document.body.prepend(ceu);
  }

  /* ---------- Visualizador de imagens ---------- */
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = '<button aria-label="Fechar">×</button><img alt="">';
  document.body.append(lb);
  const fecharLb = () => { lb.classList.remove("aberto"); document.body.style.overflow = ""; };
  document.addEventListener("click", e => {
    const img = e.target.closest("[data-ampliar]");
    if (img) {
      const alvo = img.tagName === "IMG" ? img : img.querySelector("img");
      lb.querySelector("img").src = alvo.src;
      lb.querySelector("img").alt = alvo.alt;
      lb.classList.add("aberto");
      document.body.style.overflow = "hidden";
    } else if (e.target === lb || e.target.tagName === "BUTTON" && lb.contains(e.target)) fecharLb();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { fecharLb(); fecharDev(); } });

  /* ---------- Versículo do dia ---------- */
  const hoje = new Date();
  const diaDoAno = Math.floor((hoje - new Date(hoje.getFullYear(), 0, 0)) / 864e5);
  const [vTexto, vRef] = VERSICULOS[diaDoAno % VERSICULOS.length];
  document.querySelectorAll("[data-versiculo]").forEach(el => {
    el.querySelector("blockquote").textContent = `“${vTexto}”`;
    el.querySelector("cite").textContent = vRef;
  });

  /* ---------- Devocional flutuante ---------- */
  const dBtn = document.createElement("button");
  dBtn.className = "devocional-btn";
  dBtn.innerHTML = ICO.livro + "Palavra do dia";
  const dBox = document.createElement("div");
  dBox.className = "devocional";
  dBox.setAttribute("role", "dialog");
  dBox.innerHTML = `
    <h4>Palavra para hoje <button aria-label="Fechar">×</button></h4>
    <blockquote></blockquote><cite></cite>
    <a class="btn btn-ouro" href="${IGREJA.youtube}" target="_blank" rel="noopener">Assistir mensagens</a>
    <a class="btn btn-vidro" href="${IGREJA.whatsapp}" target="_blank" rel="noopener">Pedir oração</a>`;
  dBox.querySelector("blockquote").textContent = `“${vTexto}”`;
  dBox.querySelector("cite").textContent = vRef;
  document.body.append(dBtn, dBox);
  const fecharDev = () => dBox.classList.remove("aberto");
  dBtn.addEventListener("click", () => dBox.classList.toggle("aberto"));
  dBox.querySelector("h4 button").addEventListener("click", fecharDev);

  /* ---------- Próximo culto (contagem) ---------- */
  const proximo = document.getElementById("proximo");
  if (proximo) {
    const achar = () => {
      const agora = new Date();
      let melhor = null;
      for (const c of CULTOS) {
        const d = new Date(agora);
        d.setDate(agora.getDate() + ((c.dia - agora.getDay() + 7) % 7));
        d.setHours(c.h, c.m, 0, 0);
        if (d - agora < -90 * 60000) d.setDate(d.getDate() + 7); // culto já terminou
        if (!melhor || d < melhor.data) melhor = { ...c, data: d };
      }
      return melhor;
    };
    const nomesDia = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
    const doisDig = n => String(n).padStart(2, "0");
    const atualizar = () => {
      const c = achar();
      const falta = c.data - new Date();
      proximo.querySelector("strong").textContent =
        `${c.nome} · ${nomesDia[c.dia]}, ${doisDig(c.h)}:${doisDig(c.m)}`;
      const cont = proximo.querySelector(".contagem");
      if (falta <= 0) {
        cont.innerHTML = '<div style="min-width:auto;padding:8px 14px"><b style="font-size:17px">Acontecendo agora</b></div>';
        return;
      }
      const s = Math.floor(falta / 1000);
      const partes = [[Math.floor(s / 86400), "dias"], [Math.floor(s % 86400 / 3600), "horas"], [Math.floor(s % 3600 / 60), "min"], [s % 60, "seg"]];
      cont.innerHTML = partes.map(([v, r]) => `<div><b>${doisDig(v)}</b><span>${r}</span></div>`).join("");
    };
    atualizar();
    setInterval(atualizar, 1000);
  }

  /* ---------- Agenda automática ---------- */
  const cal = document.getElementById("calendario");
  if (cal) {
    let ref = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
    const titulo = document.getElementById("cal-titulo");
    const sem = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    const doisDig = n => String(n).padStart(2, "0");
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const desenhar = () => {
      const ano = ref.getFullYear(), mes = ref.getMonth();
      const nomeMes = ref.toLocaleDateString("pt-BR", { month: "long" });
      titulo.textContent = `${nomeMes[0].toUpperCase()}${nomeMes.slice(1)} de ${ano}`;
      const inicio = new Date(ano, mes, 1).getDay();
      const totalDias = new Date(ano, mes + 1, 0).getDate();
      let html = sem.map(s => `<div class="cal-sem">${s}</div>`).join("");
      for (let i = 0; i < inicio; i++) html += '<div class="cal-dia vazio"></div>';
      for (let d = 1; d <= totalDias; d++) {
        const data = new Date(ano, mes, d);
        const semanaDoMes = Math.ceil(d / 7);
        const chave = `${ano}-${doisDig(mes + 1)}-${doisDig(d)}`;
        const evs = AGENDA_SEMANAL
          .filter(e => e.dia === data.getDay() && (!e.semanas || e.semanas.includes(semanaDoMes)))
          .concat(EVENTOS_ESPECIAIS.filter(e => e.data === chave).map(e => ({ ...e, tipo: "especial" })))
          .sort((a, b) => parseInt(a.hora) - parseInt(b.hora));
        const ehHoje = data.toDateString() === hoje.toDateString();
        html += `<div class="cal-dia${ehHoje ? " hoje" : ""}${evs.length ? "" : " sem-ev"}">
          <div class="n">${d}<small>${sem[data.getDay()]}</small></div>
          ${evs.map(e => `<div class="ev ${esc(e.tipo || "")}">${esc(e.hora)} ${esc(e.nome)}</div>`).join("")}
        </div>`;
      }
      cal.innerHTML = html;
    };
    document.getElementById("cal-ant").addEventListener("click", () => { ref.setMonth(ref.getMonth() - 1); desenhar(); });
    document.getElementById("cal-prox").addEventListener("click", () => { ref.setMonth(ref.getMonth() + 1); desenhar(); });
    desenhar();
  }

  /* ---------- Copiar chave PIX ---------- */
  const copiar = document.getElementById("copiar-pix");
  if (copiar) {
    copiar.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(copiar.dataset.chave);
        const aviso = document.getElementById("pix-copiado");
        aviso.classList.add("ver");
        setTimeout(() => aviso.classList.remove("ver"), 2500);
      } catch (e) { /* navegador não permitiu copiar */ }
    });
  }

  /* ---------- Animação ao rolar ---------- */
  const revelaveis = document.querySelectorAll(".revelar");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(entradas => {
      entradas.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); } });
    }, { threshold: 0.12 });
    revelaveis.forEach(el => obs.observe(el));
  } else revelaveis.forEach(el => el.classList.add("visivel"));
}
