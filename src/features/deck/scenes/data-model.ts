// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import { defineScene } from "../engine/defineScene";

/**
 * Scene «data-model» — هوية واحدة لكل ما على الطريق
 * Reads from the project JSON: dataDomains
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { $, DOM_I, DOM_ID, chipI, ic, tiles } = deck;
  const { dataDomains } = deck.data;
  /* 13 data model numbers */
  return {
    html: `<div class="split" style="grid-template-columns:520px 1fr">
 <div>${tiles([
   [892, "كيانًا (جدولًا منطقيًا)", "", "table"],
   [9238, "خاصية", "", "tag"],
   [2290, "علاقة", "", "link"],
   [398, "طبقة مكانية", "", "layers"],
   [298, "نوع أصل", "", "blocks"],
   [357, "قاعدة عمل", "", "tasks"],
 ])}
 <p class="lead" data-in style="font-size:18.5px;margin-top:14px">يجمع أصول الطريق ودورة حياتها كاملة: الحالة، العيوب، الفحص، الحوادث، أوامر العمل.</p></div>
 <div><h3 data-in style="font-size:20px;color:var(--gold-hi)">ستة مجالات، وكلها ترجع إلى سجل أصول واحد وفقًا لكود ودورة حياة الطريق</h3>
 <div class="doms">${dataDomains.map((d, k) => `<div class="dom" data-d="${DOM_ID[k]}" tabindex="0" role="button" aria-label="${d[0]}" style="--k:${d[2]}"><b data-n="${d[1]}">0</b><i class="grow" style="height:${Math.max(6, (d[1] / 491) * 290)}px"></i><span>${ic(DOM_I[k])}${d[0]}</span></div>`).join("")}</div>
 <div class="chips" data-in style="margin-top:22px">${chipI("checkC", "الإصدار 1.2.19 · نهائي")}${chipI("checkC", "0 أخطاء في اختبار التحميل")}${chipI("checkC", "0 بنود تعيق النموذج المنطقي")}</div></div></div>`,
    on: (tl, sc) => {
      if (!sc.dataset.b) {
        sc.dataset.b = 1;
        const g = $(".doms", sc),
          h = (e) => {
            const d = e.target.closest(".dom");
            if (d) deck.openApp("tree-" + d.dataset.d, d);
          };
        g.addEventListener("click", h);
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            h(e);
          }
        });
      }
    },
  };
});
