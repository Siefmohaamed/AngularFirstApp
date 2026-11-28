import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { POSTS } from '../../models/post';

@Component({
  selector: 'app-who-are-we',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './whoAreWe.component.html',
  styleUrl: './whoAreWe.component.css',
})
export class WhoAreWeComponent {
  team = Array.from(new Map(POSTS.map((post) => [post.author.name, post.author])).values()).slice(0, 12);
}
