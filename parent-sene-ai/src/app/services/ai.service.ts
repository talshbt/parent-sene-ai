import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  constructor() {}

  async generate(prompt: string): Promise<string> {
    // Simple local heuristic to mimic guidance; can be swapped with real API.
    const tips: string[] = [
      'התחילו באמפתיה: נסחו במילים את תחושת הילד.',
      'קבעו גבול ברור ומכבד, והציעו בחירה בתוך הגבול.',
      'הכינו טקס קבוע לפני המעבר בין פעילויות.',
      'חזקו התנהגות רצויה מיד כשקורה משהו קטן וטוב.',
      'שמרו על שגרות קצרות ועקביות; פחות זה יותר.'
    ];
    const suggestion = tips[Math.floor(Math.random() * tips.length)];
    return `סיכום קצר לגבי "${prompt}":\n1) ${suggestion}\n2) בחרו צעד קטן ליישום השבוע.\n3) עקבו ביומן קצר אחרי שינוי במצב הרוח/שיתוף פעולה.`;
  }
}
