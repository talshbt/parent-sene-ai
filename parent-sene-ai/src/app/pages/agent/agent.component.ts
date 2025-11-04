import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AiService } from '../../services/ai.service';
import { HistoryService } from '../../services/history.service';

@Component({
  selector: 'app-agent',
  template: `
    <div class="card" style="max-width:840px;margin:0 auto">
      <h2>סוכן הורים AI</h2>
      <div style="display:flex;flex-direction:column;gap:10px">
        <div *ngFor="let m of messages" class="msg" [style.textAlign]="m.role==='user' ? 'right':'left'">
          <div class="bubble" [style.background]="m.role==='user' ? '#eafaf8':'#ffffff'">{{ m.content }}</div>
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px">
        <input [(ngModel)]="input" (keyup.enter)="send()" placeholder="כתבו שאלה הורית..." style="flex:1;padding:10px;border-radius:10px;border:1px solid #e0f3f0"/>
        <button class="primary" (click)="send()">שלח</button>
      </div>
    </div>
  `,
  styles: []
})
export class AgentComponent implements OnInit {
  input = '';
  messages: { role: 'user' | 'assistant'; content: string }[] = [];

  constructor(private route: ActivatedRoute, private ai: AiService, private history: HistoryService) {}

  ngOnInit(): void {
    const seed = this.route.snapshot.queryParamMap.get('q');
    if (seed) {
      this.input = seed;
      this.send();
    }
    this.messages = this.history.getThread();
  }

  async send(): Promise<void> {
    const text = this.input.trim();
    if (!text) return;
    this.input = '';
    this.messages.push({ role: 'user', content: text });
    const reply = await this.ai.generate(text);
    this.messages.push({ role: 'assistant', content: reply });
    this.history.saveThread(this.messages);
  }
}
