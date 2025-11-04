import { Component } from '@angular/core';
import { HistoryService } from '../../services/history.service';

@Component({
  selector: 'app-history',
  template: `
    <h2>היסטוריית שיחות</h2>
    <div class="card" *ngIf="thread.length; else empty">
      <div *ngFor="let m of thread" class="msg" [style.textAlign]="m.role==='user' ? 'right':'left'">
        <div class="bubble" [style.background]="m.role==='user' ? '#eafaf8':'#ffffff'">{{ m.content }}</div>
      </div>
    </div>
    <ng-template #empty>
      <div class="card">אין היסטוריה עדיין.</div>
    </ng-template>
  `,
  styles: []
})
export class HistoryComponent {
  thread = this.history.getThread();
  constructor(private history: HistoryService) {}
}
