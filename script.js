/* ===========================================================
   Power Lift — página de vendas
   -----------------------------------------------------------
   >>> EDITE AQUI: cole o link do seu checkout (Kiwify, etc.)
   Enquanto estiver com o placeholder, os botões rolam até a
   seção de preço em vez de ir pro pagamento.
   =========================================================== */
const CHECKOUT_URL = "COLE_SEU_LINK_DE_CHECKOUT_AQUI";

(function wireCheckout() {
  const ready = CHECKOUT_URL && !CHECKOUT_URL.startsWith("COLE_");
  document.querySelectorAll("[data-checkout]").forEach((el) => {
    if (ready) {
      el.setAttribute("href", CHECKOUT_URL);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    } else if (!el.getAttribute("href") || el.getAttribute("href") === "#") {
      el.setAttribute("href", "#precos");
    }
  });
})();

/* Uma única sequência orquestrada: o placar "levanta" quando entra em tela —
   os kg contam até o valor e as três luzes acendem (levantamento válido). */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function runBoard(board) {
  const nums = board.querySelectorAll("[data-to]");
  const lights = board.querySelectorAll(".light");

  if (reduce) {
    nums.forEach((n) => (n.textContent = n.dataset.to));
    lights.forEach((l) => l.classList.add("on"));
    return;
  }

  const DUR = 1100;
  nums.forEach((n) => {
    const to = parseInt(n.dataset.to, 10);
    const start = performance.now();
    (function tick(now) {
      const p = Math.min((now - start) / DUR, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      n.textContent = Math.round(to * eased);
      if (p < 1) requestAnimationFrame(tick);
      else n.textContent = to;
    })(start);
  });

  lights.forEach((l, i) => setTimeout(() => l.classList.add("on"), DUR - 150 + i * 160));
}

const boards = document.querySelectorAll(".board, .offer-card");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        const b = e.target;
        if (b.classList.contains("board")) runBoard(b);
        else b.querySelectorAll(".light").forEach((l, i) => {
          if (reduce) l.classList.add("on");
          else setTimeout(() => l.classList.add("on"), i * 150);
        });
        obs.unobserve(b);
      }
    });
  }, { threshold: 0.4 });
  boards.forEach((b) => io.observe(b));
} else {
  document.querySelectorAll("[data-to]").forEach((n) => (n.textContent = n.dataset.to));
  document.querySelectorAll(".light").forEach((l) => l.classList.add("on"));
}
