import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  private readonly key = 'parentai-thread';

  getThread(): { role: 'user' | 'assistant'; content: string }[] {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  saveThread(messages: { role: 'user' | 'assistant'; content: string }[]): void {
    try {
      localStorage.setItem(this.key, JSON.stringify(messages));
    } catch {
      // ignore write errors
    }
  }
}
