import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES } from '../../models/post';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `<footer class="site-footer" dir="rtl">
    <div class="footer-main">
      <div class="footer-brand">
        <a class="brand" routerLink="/"><span class="brand-logo">ع</span><b>عدسة</b></a>
        <p>
          مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير
          مهاراتكم.
        </p>
        <div class="socials">
          <a aria-label="يوتيوب">▶</a><a aria-label="لينكدإن">in</a><a aria-label="Github">◉</a
          ><a aria-label="إكس">𝕏</a>
        </div>
      </div>
      <div>
        <h3>استكشف</h3>
        <a routerLink="/">الرئيسية</a><a routerLink="/blog">المدونة</a
        ><a routerLink="/about">من نحن</a>
      </div>
      <div>
        <h3>التصنيفات</h3>
        @for (cat of categories; track cat) {
          <a [routerLink]="['/blog']" [queryParams]="{ category: cat }">{{ cat }}</a>
        }
      </div>
      <div class="subscribe">
        <h3>ابق على اطلاع</h3>
        <p>اشترك للحصول على أحدث المقالات والتحديثات.</p>
        <form (submit)="$event.preventDefault(); subscribed.set(true)">
          <input
            type="email"
            placeholder="أدخل بريدك الإلكتروني"
            required
            aria-label="البريد الإلكتروني"
          /><button class="button" type="submit">
            {{ subscribed() ? 'تم الاشتراك ✓' : 'اشترك' }}
          </button>
        </form>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 عدسة. صُنع بكل ♥. جميع الحقوق محفوظة.</span
      ><span>سياسة الخصوصية　 شروط الخدمة</span>
    </div>
  </footer>`,
})
export class FooterComponent {
  categories = CATEGORIES;
  subscribed = signal(false);
}
