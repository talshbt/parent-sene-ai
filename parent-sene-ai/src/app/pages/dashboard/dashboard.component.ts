import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  template: `
    <section class="hero mat-elevation-z2">
      <div>
        <h1>מטמיס, המנחית, פצית</h1>
        <p>שאלות AI-הוריות שמעלות עת לילמוד אדיבית.</p>
        <div class="cta" style="margin-top:10px">
          <mat-form-field appearance="outline" style="min-width:320px">
            <mat-label>שאלה לדוגמה</mat-label>
            <input matInput [(ngModel)]="quickPrompt" placeholder="איך להתמודד עם קנאה לאח חדש?"/>
          </mat-form-field>
          <button mat-raised-button color="primary" routerLink="/agent" [queryParams]="{q: quickPrompt}">שאלו עכשיו</button>
        </div>
      </div>
      <div class="hero-illus">👨‍👩‍👧‍👦</div>
    </section>

    <mat-card style="max-width:720px;margin:0 auto">
      <mat-chip-set>
        <mat-chip>משתית</mat-chip>
      </mat-chip-set>
      <div class="msg" style="text-align:right">
        <div class="bubble" style="background:#ffffff">משהו י'ב בול הריאון חלה, ראשית?</div>
      </div>
      <div style="text-align:left" class="msg">
        <div class="bubble" style="background:#f1fbfa">נסו אמפתיה + גבול קצר וברור, ואז הצעה לבחירה.</div>
      </div>
    </mat-card>

    <h3 style="margin:22px 0 8px">משולה השבעהנדה הרחבים</h3>
    <div class="card-grid">
      <mat-card>
        <img src="https://picsum.photos/seed/sleep/400/240" style="width:100%;border-radius:12px" alt="sleep"/>
        <b>שינה רגועה</b>
        <p>טקס ערב קצר לתינוקות בני 9–18 חודשים</p>
      </mat-card>
      <mat-card>
        <img src="https://picsum.photos/seed/bond/400/240" style="width:100%;border-radius:12px" alt="bonding"/>
        <b>חיזוק קשר</b>
        <p>5 דקות של משחק חופשי שמחזקות מסוגלות</p>
      </mat-card>
      <mat-card>
        <img src="https://picsum.photos/seed/routine/400/240" style="width:100%;border-radius:12px" alt="routine"/>
        <b>שגרה בבוקר</b>
        <p>לוח בחירה קצר שממזער התנגדות</p>
      </mat-card>
    </div>
  `,
  styles: []
})
export class DashboardComponent {
  quickPrompt = '';
}
