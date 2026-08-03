<p align="center">
  <img src="extension/public/logo.png" alt="شعار tatami-a11y" width="120" />
</p>

## اقرأ هذا README بلغتك

| اللغة | README |
|:---------|:---------|
| 🇺🇸 English | [README.md](https://github.com/chejholloway/tatami-a11y/blob/main/README.md) |
| 🌐 العربية (Arabic) | [README_ar.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_ar.md) |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese) | [README_cn.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_cn.md) |
| 🇩🇪 Deutsch (German) | [README_de.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_de.md) |
| 🇪🇸 Español (Spanish) | [README_es.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_es.md) |
| 🇫🇷 Français (French) | [README_fr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_fr.md) |
| 🇯🇵 日本語 (Japanese) | [README_jp.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_jp.md) |
| 🇰🇷 한국어 (Korean) | [README_kr.md](https://github.com/chejholloway/tatami-a11y/blob/main/README_kr.md) |

### 🙏🏽 شكر الترجمة

A special thanks to [Mark Mind](https://www.markmind.dev/) for making these translations possible.

# امتداد Chrome لـ tatami-a11y

امتداد Chrome خفيف الوزن يوفر لوحة تدقيق إمكانية الوصول لمكونات `tatami-a11y`. يقوم بحقن ماسح ضوئي في علامة التبويب النشطة، ويكتشف مكونات `tatami-a11y`، ويشغل فحوصات Axe لإمكانية الوصول، ويعرض النتائج القابلة للتنفيذ في واجهة منبثقة صغيرة.

## ما الغرض من هذا المشروع

هذا المستودع هو الغلاف القابل للبناء لامتداد المتصفح حول مكتبة مكونات `tatami-a11y`. إنه ليس المكتبة نفسها. بدلاً من ذلك، فإنه يوفّر امتداد Chrome يقوم بما يلي:

- يكتشف مكونات `tatami-a11y` على صفحة الويب الحالية
- يشغل فحوصات Axe الآلية ضد تلك المكونات
- يعرض المخالفات ومستويات التأثير وإرشادات WCAG
- يولّف مقتطفات إصلاح صغيرة داخلية لمشاكل إمكانية الوصول الشائعة
- يلتقط تحذيرات خاصة بـ Tatami من `console.warn`
- يعرض لوحة روابط سريعة للمستندات وStorybook والعروض التوضيحية

الهدف هو مساعدة المطورين على تدقيق وتحسين إمكانية الوصول لمكونات Tatami UI من خلال تجربة امتداد المتصفح.

## الحالة الحالية

- المشروع موجود في جذر المستودع.
- ملفات المصدر في `extension/`.
- يتم كتابة مخرجات البناء في `dist/`.
- `dist/` متجاهل عمداً في git ولا يجب تتبعه.
- يستخدم الامتداد Manifest V3 ونص خلفية خدمة worker.
- يتم بناء `popup.html` في جذر `dist/` ليتوافق مع تكوين التعريف.

## ماذا يأمل أن يحقق

- توفير تجربة تدقيق بدون تثبيت لصفحات مكونات Tatami.
- الحفاظ على نطاق الأذونات بسيطًا باستخدام `activeTab` وحقن السكربت حسب الطلب.
- تقديم سير عمل مطور سريع لفحص محتوى الصفحة دون سكربتات محتوى تعمل دائمًا.
- إظهار مشاكل إمكانية الوصول وتحذيرات وقت التشغيل الخاصة بـ Tatami.
- مساعدة الفرق على تحسين المكونات مع إرشادات إصلاح قابلة للنسخ وموجهة.

## التثبيت

هذا المستودع يستخدم `pnpm`.

```bash
pnpm install
```

إذا لم تكن قد قمت بتثبيت pnpm مسبقًا، فثبته عالميًا أولاً:

```bash
npm install -g pnpm
```

## البناء

عملية البناء تقوم بترجمة TypeScript وتجميع نقاط دخول الامتداد.

```bash
pnpm build
```

يضع هذا ملفات الامتداد في `dist/`. يُصدر `popup.html` المبني إلى `dist/popup.html` حتى يتمكن التعريف من تحميله بشكل صحيح.

## المعاينة

لأن هذا امتداد Chrome، يتم العرض داخل المتصفح عن طريق تحميل الامتداد بدون تعبئة من `dist/`.

1. شغّل البناء:
   ```bash
   pnpm build
   ```
2. افتح Chrome وانتقل إلى `chrome://extensions`.
3. فعّل وضع المطور.
4. اضغط `Load unpacked` واختر مجلد `dist/`.

## الاختبار

الاختبارات مطبقة باستخدام Vitest ومساعدي اختبار الامتداد في `extension/test/`.

شغّل مجموعة الاختبارات باستخدام:

```bash
pnpm vitest run --reporter=verbose
```

إذا أردت نمط مراقبة أثناء التطوير، استخدم:

```bash
pnpm vitest
```

## الملفات الرئيسية في المشروع

- `package.json` — سكربتات npm وإعلانات التبعيات
- `tsconfig.json` — إعدادات ترجمة TypeScript
- `vite.config.ts` — إعدادات التجميع والمخرجات
- `extension/manifest.json` — تعريف امتداد Chrome
- `extension/background.ts` — معالج رسائل خدمة العامل وحقن السكربت
- `extension/popup.ts` — منطق واجهة المستخدم وسلوك التشغيل
- `extension/scanner.ts` — ماسح الصفحة وتكامل Axe
- `extension/audit-panel.ts` — منطق واجهة لوحة التدقيق
- `extension/warning-interceptor.ts` — التقاط تحذيرات وحدة التحكم
- `extension/quick-links.ts` — ميزات الروابط السريعة والأنماط

## بنية الدليل

```text
.
├── .gitignore
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── extension/
│   ├── manifest.json
│   ├── background.ts
│   ├── popup.html
│   ├── popup.ts
│   ├── scanner.ts
│   ├── audit-panel.ts
│   ├── audit-panel.css
│   ├── snippet-generator.ts
│   ├── warning-interceptor.ts
│   ├── quick-links.ts
│   └── public/
│       └── icons/
├── README.md
├── README_ar.md
├── README_br-pt.md
├── README_cn.md
├── README_de.md
├── README_es.md
├── README_fr.md
├── README_jp.md
└── README_kr.md
```

## المساهمة

### إصلاح الأخطاء

1. ثبّت التبعيات باستخدام `pnpm install`.
2. أجرِ تغييراتك في `extension/` أو إعدادات الجذر.
3. شغّل الاختبارات ذات الصلة:
   - `pnpm vitest run --reporter=verbose`
4. انشئ البناء للتحقق من موقع المخرجات وتوافق التعريف:
   - `pnpm build`
5. إذا غيرت التعريف أو مدخلات البناء، تأكد من وجود `dist/popup.html` وأنه مشار إليه في `extension/manifest.json`.

### إضافة ميزات

- حافظ على نموذج أذونات امتداد Chrome بسيطًا.
- فضّل حقن السكربت حسب الطلب على سكربتات المحتوى التي تعمل طوال الوقت.
- إذا أضفت موارد web-accessible جديدة، حدّث `extension/manifest.json` وتأكد من تجميعها إلى `dist/`.
- تجنّب تتبّع الملفات المولدة في git؛ قم بالتزام المصدر والإعداد فقط.

### أسلوب الشيفرة

- اتبع نمط TypeScript / ESM الحالي في الجذر و`extension/`.
- اجعل أسماء API المصدرة ثابتة إذا كانت مستخدمة بواسطة الاختبارات أو الاستيرادات في خدمة العامل.
- أحضر الوحدات ذات التأثير الجانبي صراحةً حيثما تكون مطلوبة من قبل مخطط Vite.

## ملاحظات للصيانة

- `dist/` متجاهل عمداً ولا يجب الالتزام به.
- الامتداد يستخدم مستودعًا على مستوى الجذر، وليس مستودع git متداخل داخل `extension/`.
- إذا كنت بحاجة إلى إعادة إنشاء الامتداد للاختبار المحلي في Chrome، استخدم `pnpm build` وحمّل `dist/` كامتداد غير معبأ.
- التعريف مهيأ لـ Manifest V3 ويستخدم `service_worker`.

## أفكار تحسين

- أضف سكربتات `pnpm test` أو `pnpm lint` لتبسيط سير العمل.
- أضف README مخصصًا أو وثائق لعملية بناء وتحميل الامتداد.
- أضف اختبارات نهاية إلى نهاية حقيقية لامتداد Chrome باستخدام Playwright أو Puppeteer.
- أضف تقارير تغطية لـ Vitest واحتفظ بخطوط أساس للتغطية.
- حسّن تجربة المستخدم في النافذة المنبثقة لنتائج تدقيق إمكانية الوصول وتعليقات نسخ المقتطفات.

---

إذا أردت، يمكنني أيضًا المساعدة في كتابة `CONTRIBUTING.md` أصغر أو قالب مشكلة/طلب سحب لهذا المستودع.
