import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES, formatPostDate, POSTS } from '../models/post';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `<main dir="rtl">
    <section class="home-hero">
      <div class="hero-backdrop"></div>
      <div class="hero-inner">
        <span class="eyebrow"><i></i> مرحباً بك في عدسة</span>
        <h1>اكتشف <em>فن</em><br />التصوير الفوتوغرافي</h1>
        <p>انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
        <div class="hero-buttons">
          <a class="button" routerLink="/blog">استكشف المقالات　←</a
          ><a class="button button-outline" routerLink="/about">اعرف المزيد　ⓘ</a>
        </div>
        <div class="stats-row">
          <div><span class="stat-icon">▤</span><b>50+</b><span>مقالة</span></div>
          <div><span class="stat-icon">♟</span><b>10,000+</b><span>قارئ</span></div>
          <div><span class="stat-icon">▰</span><b>4</b><span>تصنيفات</span></div>
          <div><span class="stat-icon">✎</span><b>6</b><span>كاتب</span></div>
        </div>
      </div>
    </section>
    <section class="featured-section section-wrap">
      <div class="section-title">
        <div>
          <span class="eyebrow">مميز</span>
          <h2>مقالات مختارة</h2>
          <p>محتوى منتقى لبدء رحلة تعلمك</p>
        </div>
        <a class="text-link" routerLink="/blog">عرض الكل ←</a>
      </div>
      <div class="featured-list">
        @for (post of featured; track post.id) {
          <a class="featured-card" [routerLink]="['/blog', post.slug]"
            ><div class="featured-copy">
              <span class="category">{{ post.category }}</span><span class="read-time"
                >◷ {{ post.readTime }}</span
              >
              <h3>{{ post.title }}</h3>
              <p>{{ post.excerpt }}</p>
              <div class="author">
                <img [src]="post.author.avatar" [alt]="post.author.name" /><span
                  ><b>{{ post.author.name }}</b
                  ><small>{{ post.author.role }}</small></span
                ><strong>اقرأ المقال ←</strong>
              </div>
            </div>
            <div class="featured-image">
              <img [src]="post.image" [alt]="post.title" /><span>★ مميز</span>
            </div></a
          >
        }
      </div>
    </section>
    <section class="categories-section">
      <div class="section-wrap">
        <div class="section-title">
          <div>
            <span class="eyebrow">التصنيفات</span>
            <h2>استكشف حسب الموضوع</h2>
            <p>اعثر على محتوى مصمم حسب اهتماماتك</p>
          </div>
        </div>
        <div class="category-grid">
          @for (cat of categories; track cat; let i = $index) {
            <a [routerLink]="['/blog']" [queryParams]="{ category: cat }" class="category-card"
              ><span class="category-icon">{{ icons[i] }}</span
              ><b>{{ cat }}</b
              ><small>{{ count(cat) }} مقالات</small></a
            >
          }
        </div>
      </div>
    </section>
    <section class="latest-section section-wrap">
      <div class="section-title">
        <div>
          <span class="eyebrow">الأحدث</span>
          <h2>أحدث المقالات</h2>
          <p>محتوى جديد طازج من المطبعة</p>
        </div>
        <a class="text-link" routerLink="/blog">عرض جميع المقالات ←</a>
      </div>
      <div class="post-grid">
        @for (post of latest; track post.id) {
          <a class="post-card" [routerLink]="['/blog', post.slug]"
            ><div class="post-image">
              <img [src]="post.image" [alt]="post.title" /><span class="tag">{{
                post.category
              }}</span>
            </div>
            <div class="post-copy">
              <div class="post-meta">{{ date(post.date) }}　•　{{ post.readTime }}</div>
              <h3>{{ post.title }}</h3>
              <p>{{ post.excerpt }}</p>
              <div class="author">
                <img [src]="post.author.avatar" [alt]="post.author.name" /><b>{{
                  post.author.name
                }}</b>
              </div>
            </div></a
          >
        }
      </div>
    </section>
    <section class="newsletter">
      <span class="newsletter-icon">✉</span>
      <h2>اشترك في <em>نشرتنا الإخبارية</em></h2>
      <p>احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>
      <form (submit)="$event.preventDefault(); subscribed = true">
        <input type="email" placeholder="أدخل بريدك الإلكتروني" required /><button class="button">
          {{ subscribed ? 'تم الاشتراك ✓' : 'اشترك الآن' }}
        </button>
      </form>
      <small>انضم إلى 10,000+ مصور　·　بدون إزعاج　·　إلغاء الاشتراك في أي وقت</small>
    </section>
  </main>`,
})
export class HomePage {
  categories = CATEGORIES;
  featured = POSTS.filter((p) => p.featured).slice(0, 3);
  latest = POSTS.slice(0, 3);
  icons = ['☼', '◉', '◈', '⚙', '▣'];
  subscribed = false;
  count(category: string) {
    return POSTS.filter((post) => post.category === category).length;
  }
  date = formatPostDate;
}
