import { Component } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  template: `
    <div class="brand">
      <span style="font-size:20px">🅿️</span>
      <span>ParentAI</span>
    </div>
    <nav class="nav">
      <a routerLink="/" routerLinkActive="active">דשבורד</a>
      <a routerLink="/agent" routerLinkActive="active">סוכן AI</a>
      <a routerLink="/articles" routerLinkActive="active">מאמרים</a>
      <a routerLink="/history" routerLinkActive="active">היסטוריה</a>
    </nav>
  `,
  styles: []
})
export class SidebarComponent {

}
