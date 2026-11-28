import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CATEGORIES, formatPostDate, POSTS } from '../../models/post';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './Home.component.html',
  styleUrl: './Home.component.css',
})
export class HomeComponent {
  categories = CATEGORIES;
  featured = POSTS.filter((post) => post.featured).slice(0, 3);
  latest = POSTS.slice(0, 3);
  icons = ['☼', '◉', '◈', '⚙', '▣'];
  subscribed = false;
  date = formatPostDate;

  count(category: string): number {
    return POSTS.filter((post) => post.category === category).length;
  }
}
