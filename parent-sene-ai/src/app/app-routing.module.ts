import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AgentComponent } from './pages/agent/agent.component';
import { ArticlesComponent } from './pages/articles/articles.component';
import { HistoryComponent } from './pages/history/history.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'agent', component: AgentComponent },
  { path: 'articles', component: ArticlesComponent },
  { path: 'history', component: HistoryComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
