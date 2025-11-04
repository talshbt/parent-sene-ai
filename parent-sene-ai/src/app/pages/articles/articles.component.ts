import { Component } from '@angular/core';

@Component({
  selector: 'app-articles',
  template: `
    <h2>מאמרים לדוגמה</h2>
    <div class="card-grid">
      <article class="card" *ngFor="let a of articles">
        <h3>{{ a.title }}</h3>
        <p>{{ a.summary }}</p>
        <a [href]="a.link" target="_blank">קרא עוד</a>
      </article>
    </div>
  `,
  styles: []
})
export class ArticlesComponent {
  articles = [
    { title: 'איך לשוחח עם ילד כועס', summary: 'כלים פשוטים לתקשורת אמפתית בזמן סערה.', link: 'https://parents.example/1' },
    { title: 'שגרות ערב אפקטיביות', summary: 'טקסי מעבר קצרים שמרגיעים לפני השינה.', link: 'https://parents.example/2' },
    { title: 'חיזוק קשר דרך משחק', summary: 'משחקי 5 דקות שמייצרים חוויות חיוביות.', link: 'https://parents.example/3' }
  ];
}
