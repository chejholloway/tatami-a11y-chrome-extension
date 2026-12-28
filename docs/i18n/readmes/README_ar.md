<p align="center">
  <img src="../../extension/public/logo.png" alt="شعار tatami-a11y" width="120" />
</p>

## اقرأ هذا README بلغتك

| Language                                      | README                               |
| :-------------------------------------------- | :----------------------------------- |
| 🇺🇸 English                                    | [README.md](../../../README.md)      |
| 🌐 العربية (Arabic)                           | [README_ar.md](./README_ar.md)       |
| 🇧🇷 Português do Brasil (Brazilian Portuguese) | [README_br-pt.md](./README_br-pt.md) |
| 🇨🇳 简体中文 (Simplified Chinese)              | [README_cn.md](./README_cn.md)       |
| 🇩🇪 Deutsch (German)                           | [README_de.md](./README_de.md)       |
| 🇪🇸 Español (Spanish)                          | [README_es.md](./README_es.md)       |
| 🇫🇷 Français (French)                          | [README_fr.md](./README_fr.md)       |
| 🇯🇵 日本語 (Japanese)                          | [README_jp.md](./README_jp.md)       |
| 🇰🇷 한국어 (Korean)                            | [README_kr.md](./README_kr.md)       |

### 🙏🏽 شكر الترجمة

شكر خاص لـ [Mark Mind](https://www.markmind.dev/) لجعل هذه الترجمات ممكنة.

# امتداد Chrome لـ tatami-a11y

امتداد Chrome يدقّق مكونات [tatami-a11y](https://github.com/chejholloway/tatami-a11y) بحثًا عن مشكلات إمكانية الوصول. يفحص علامة التبويب النشطة بحثًا عن مكونات `tatami-a11y`، ويشغّل فحوصات Axe الآلية، ويعرض النتائج مع مقتطفات رمز قابلة للإصلاح — عبر لوحة DevTools أو نافذة منبثقة، بحسب ما يناسب طريقة عملك.

## المتطلبات

تحتاج الصفحة التي تفحصها إلى `tatami-a11y` بالإصدار 1.2.2 أو أحدث. يجد الماسح المكونات عبر السمة `data-tatami-component`، وهي سمة لا تضيفها الإصدارات الأقدم.

## ما يفعله

عند فتح لوحة DevTools أو النقر على أيقونة الامتداد في صفحة تستخدم
مكونات `tatami-a11y`، فإن الامتداد:

- يكتشف مكونات `tatami-a11y` عبر `data-tatami-component`
- يشغّل فحوصات Axe ضد كل مكون باستخدام قواعد WCAG 2.1 AA/AAA وأفضل الممارسات
- يعرض الانتهاكات مع مستويات التأثير وإرشادات WCAG
- يولّد مقتطفات رمز قابلة للنسخ للانتهاكات الشائعة
- يلتقط تحذيرات وحدة التحكم الخاصة بـ `tatami-a11y` في لوحة مخصصة
- يوفر روابط سريعة إلى الوثائق وStorybook ومواقع العرض التوضيحي

للحصول على الدليل الكامل، راجع [USAGE.md](../../../USAGE.md).

## الحالة الحالية

**الواجهات:** لوحة DevTools (رئيسية) ونافذة منبثقة (ثانوية، لفحص سريع لمرة واحدة). تشتركان في نفس منطق الفحص/التدقيق.

**مُنفَّذ ومُختبر:**

- ماسح صفحات مع تكامل Axe-core
- لوحة تدقيق مع عرض مطهّر، وإدارة تركيز، ودعم الحركة المخفَّضة
- مولّد مقتطفات يغطي أكثر من 10 أنواع من الانتهاكات الشائعة
- معترض تحذيرات وحدة التحكم (مخزّن مؤقتًا حتى 100 عنصر)
- لوحة روابط سريعة
- واجهة الامتداد الخاصة به دُقّقت وفق WCAG 2.2 AA — انظر `WCAG-2.2-AA-AUDIT-REPORT.md`
- 150 اختبار وحدة/تكامل و8 اختبار E2E، جميعها ناجحة؛ CI أخضر على `main`

**نموذج الأذونات:** `activeTab` + `scripting` فقط. حقن عند الطلب عبر مشغّل النافذة المنبثقة أو اللوحة — لا سكربتات محتوى تعمل دائمًا، ولا أذونات مضيف.

**القيود المعروفة، موضحة بأمانة:**

- تُلتقط تحذيرات وحدة التحكم بدءًا من أول فحص، ولا تظهر التحذيرات السابقة له
- مُختبر ضد Chrome تحديدًا؛ متصفحات Chromium الأخرى (Edge وBrave) لم تُجرَّب
- حدود المخزن المؤقت للتحذيرات (50 في النافذة المنبثقة، 100 في المعترض) مكتوبة بشكل ثابت وغير قابلة للتكوين
- لا يُفرض حد تغطية في CI

## الخصوصية

تتم جميع المعالجة محليًا في متصفحك. لا يُنقل أي شيء إلى أي مكان. راجع [PRIVACY.md](../../../PRIVACY.md).

## التثبيت

```bash
pnpm install
```

إذا لم يكن لديك pnpm: `npm install -g pnpm`

## البناء

```bash
pnpm build
```

يُخرج النتائج إلى `dist/`.

## المعاينة

1. `pnpm build`
2. Chrome → `chrome://extensions`
3. فعّل وضع المطوّر
4. Load unpacked → حدد مجلد `dist/extension/`

## الاختبارات

```bash
pnpm test        # وحدة/تكامل
pnpm e2e          # Playwright E2E
pnpm typecheck
pnpm lint
```

## ملفات المشروع الأساسية

- `extension/manifest.json` — بيان MV3
- `extension/background.ts` — عامل الخدمة، معالجة الرسائل، الحقن
- `extension/popup.ts` / `extension/panel.ts` — الواجهتان
- `extension/scanner.ts` — الماسح + تكامل Axe
- `extension/audit-panel.ts` — منطق واجهة التدقيق
- `extension/snippet-generator.ts` و`extension/warning-interceptor.ts` و`extension/quick-links.ts`
- `CHANGELOG.md` — سجل الإصدارات (Keep a Changelog، الإصدارات الدلالية)

## المساهمة

راجع [CONTRIBUTING.md](../../../CONTRIBUTING.md).

## الأمان

- جميع المحتويات المشتقة من صفحة المستخدم تُطهَّر عبر `escapeHtml` قبل العرض
- فشل Axe-core يُلتقط، ولا يُرمى
- نموذج أذونات أدنى؛ لا نقل بيانات خارجي
- CSP محدَّد لصفحات الامتداد في `manifest.json`

---

هذا الامتداد يُصان بنشاط. المساهمات مرحب بها.
