import { Component, DestroyRef, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CATEGORIES, formatPostDate, Post, POSTS } from '../../models/post';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-el-modawna',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './elModawna.component.html',
  styleUrl: './elModawna.component.css',
})
export class ElModawnaComponent {
  categories = CATEGORIES;
  query = signal('');
  category = signal('الكل');
  view = signal<'grid' | 'list'>('grid');
  page = signal(1);
  perPage = 9;
  filtered: Post[] = [];
  visible: Post[] = [];
  pages: number[] = [];
  pageCount = 1;
  date = formatPostDate;

  constructor(route: ActivatedRoute, destroyRef: DestroyRef) {
    route.queryParamMap.pipe(takeUntilDestroyed(destroyRef)).subscribe((params) => {
      const selected = params.get('category');
      this.category.set(selected && CATEGORIES.includes(selected) ? selected : 'الكل');
      this.page.set(1);
      this.refresh();
    });
  }

  search(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.page.set(1);
    this.refresh();
  }

  filter(category: string): void {
    this.category.set(category);
    this.page.set(1);
    this.refresh();
  }

  changePage(value: number): void {
    this.page.set(Math.max(1, Math.min(value, this.pageCount)));
    this.refresh();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private refresh(): void {
    const term = this.query().trim().toLocaleLowerCase();
    this.filtered = POSTS.filter(
      (post) =>
        (this.category() === 'الكل' || post.category === this.category()) &&
        (!term || `${post.title} ${post.excerpt} ${post.category} ${post.author.name}`.toLocaleLowerCase().includes(term)),
    );
    this.pageCount = Math.max(1, Math.ceil(this.filtered.length / this.perPage));
    this.pages = Array.from({ length: this.pageCount }, (_, index) => index + 1);
    this.visible = this.filtered.slice((this.page() - 1) * this.perPage, this.page() * this.perPage);
  }
}
