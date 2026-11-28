import postsData from '../posts.json';

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: { name: string; avatar: string; role: string };
  image: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
}

export const POSTS = postsData.posts as Post[];
export const CATEGORIES = ['إضاءة', 'بورتريه', 'مناظر طبيعية', 'تقنيات', 'معدات'];

export function formatPostDate(date: string): string {
  return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(
    new Date(`${date}T00:00:00`),
  );
}
