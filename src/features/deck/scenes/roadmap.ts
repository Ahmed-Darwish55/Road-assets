// @ts-nocheck — ported from the standalone deck; the typed boundary is engine/types.ts
import { defineScene } from "../engine/defineScene";

/**
 * Scene «roadmap» — نؤسّس، ثم نطوّر، ثم نشغّل
 * Reads from the project JSON: —
 * Returns the slide body (html | raw) and `on(tl, sc)`, which builds its GSAP timeline each time the slide is entered.
 */
export default defineScene((deck) => {
  const { ic } = deck;
  /* 23 roadmap */
  return {
    html: `<div class="rm" style="position:absolute;inset:14px 0 0 0"><svg viewBox="0 0 1354 60" preserveAspectRatio="none" aria-hidden="true"><path class="draw" d="M1354 30 H903" stroke="var(--gold-hi)" stroke-width="5" fill="none"/><path class="fade" d="M903 30 H0" stroke="var(--mute)" stroke-width="4" stroke-dasharray="14 12" fill="none"/></svg>
 <div class="phases"><div class="ph"><div class="dot pop">1</div><small>نعمل عليها الآن</small><h3 class="hh">${ic("bricks")}نؤسّس</h3><ul>${["نموذج بيانات موحّد لأصول الطريق ودورة حياته", "بيئة تشغيل قابلة للتوسّع", "ربط الأنظمة الأساسية بالمنصة"].map((x) => `<li class="rise">${x}</li>`).join("")}</ul></div>
 <div class="ph todo"><div class="dot pop">2</div><small>المرحلة التالية</small><h3 class="hh">${ic("rocket")}نطوّر</h3><ul>${["استكمال بناء التطبيقات والبوابات المرتبطة بالمنصة الموحدة", "ذكاء تشغيلي يدعم القرار", "لوحات وتطبيقات تُبنى دون كتابة كود", "جاهزية مواسم الحج والعمرة مع الجهات المعنية"].map((x) => `<li class="rise">${x}</li>`).join("")}</ul></div>
 <div class="ph todo"><div class="dot pop">3</div><small>ثم</small><h3 class="hh">${ic("play")}نشغّل</h3><ul>${["منصة يُعتمد عليها يوميًا في التشغيل", "تمكين المقاولين من متابعة عقودهم عبر المنصة", "تطبيق ميداني ومراكز تحكم فرعية للفروع"].map((x) => `<li class="rise">${x}</li>`).join("")}</ul></div></div></div>`,
  };
});
