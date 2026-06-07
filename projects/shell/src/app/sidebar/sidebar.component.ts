import { Component, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LayoutService } from '../layout/layout.service';

interface NavItem {
  label: string;
  route?: string;
  icon: string;
  disabled?: boolean;
  badge?: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, NgTemplateOutlet],
  templateUrl: './sidebar.component.html',
})
export class SidebarComponent {
  layout = inject(LayoutService);

  workspace = { name: 'Acme Corporation', plan: 'Pro plan' };

  mainNav: NavItem[] = [
    { label: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'Timesheets', icon: 'clock', disabled: true, badge: '12' },
    { label: 'Projects', icon: 'folder', disabled: true },
    { label: 'Employees', icon: 'users', disabled: true },
  ];

  secondaryNav: NavItem[] = [
    { label: 'Integrations', icon: 'plug', disabled: true },
    { label: 'Reports', icon: 'chart', disabled: true },
    { label: 'Settings', icon: 'cog', disabled: true },
  ];
}
