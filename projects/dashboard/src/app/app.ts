import { Component } from '@angular/core';
import { DashboardComponent } from './dashboard/dashboard.component';

@Component({
  selector: 'app-root',
  imports: [DashboardComponent],
  template: `<div class="min-h-screen bg-slate-50 p-6"><app-dashboard /></div>`,
})
export class App {}
