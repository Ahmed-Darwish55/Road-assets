// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import gsap from "gsap";
import { defineScene } from "../engine/defineScene";

/**
 * Scene «personas» — المنصة نفسها… بعين كل مستخدم
 * Reads from the project JSON: personaViews, personas
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, $$, PSHOT, ic, ill, shotImg, shotNow, stage, still } = deck;
  const { personaViews, personas } = deck.data;
  /* 11 personas */
  return {
    html: `<div class="ptabs" role="tablist">${personas.map((p, i) => `<button class="ptab pop" role="tab" data-i="${i}" aria-selected="${i == 0}">${ic(p[1])}${p[0]}</button>`).join("")}</div><div class="screen" id="pscreen"></div>`,
    on: (tl, sc) => {
      const show = (i, a = true) => {
        $$(".ptab", sc).forEach((t, k) => t.setAttribute("aria-selected", k == i));
        $("#pscreen").innerHTML = personas[i][2]
          .map((v) => {
            const m = personaViews[v] || ["screen", "dash"];
            const k =
              PSHOT[
                v
              ]; /* the drawn tile as before; where the design file has the real screen, hovering shows it over the drawing and a click enlarges it */
            return `<div class="v${k ? " vs" : ""}"${k ? ` data-k="${k}" tabindex="0" role="button"` : ""}><div class="vh"><span class="vi">${ic(m[0], "currentColor", 1.7)}</span>${ill(m[1])}</div><span class="vt">${v}</span>${k ? `<span class="vpv">${shotImg(k, "vimg")}</span>` : ""}</div>`;
          })
          .join("");
        a &&
          !still &&
          gsap.from("#pscreen .v", {
            y: 30,
            opacity: 0,
            scale: 0.9,
            duration: 0.45,
            stagger: 0.08,
            ease: "back.out(1.7)",
          });
      };
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        $(".ptabs", sc).addEventListener("click", (e) => {
          const t = e.target.closest(".ptab");
          if (t) show(+t.dataset.i);
        });
        /* a click on a tile enlarges its screen; a click on the enlarged screen, or Esc, puts it back */
        let box = null;
        const shut = () => {
          if (!box) return;
          const b = box;
          box = null;
          still
            ? b.remove()
            : gsap.to(b, {
                opacity: 0,
                duration: 0.25,
                ease: "power2.in",
                onComplete: () => b.remove(),
              });
        };
        const open = (k) => {
          box = document.createElement("div");
          box.className = "shotbox";
          box.innerHTML = `<img src="${shotNow(k)}" alt="">`;
          stage.appendChild(box);
          box.addEventListener("click", shut);
          still ||
            gsap.fromTo(
              box,
              {
                opacity: 0,
              },
              {
                opacity: 1,
                duration: 0.3,
              },
            );
          still ||
            gsap.fromTo(
              box.firstChild,
              {
                scale: 0.72,
              },
              {
                scale: 1,
                duration: 0.55,
                ease: "back.out(1.4)",
              },
            );
        };
        $("#pscreen").addEventListener("click", (e) => {
          const t = e.target.closest(".vs");
          if (t) open(t.dataset.k);
        });
        $("#pscreen").addEventListener("keydown", (e) => {
          const t = e.target.closest(".vs");
          if (t && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            open(t.dataset.k);
          }
        });
        deck.listen(document, "keydown", (e) => {
          if (e.key === "Escape") shut();
        });
      }
      show(0, false);
      tl.from(
        "#pscreen .v",
        {
          y: 30,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
        },
        0.7,
      );
    },
  };
});
