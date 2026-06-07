import { Component, inject } from '@angular/core';
import { LayoutService } from '../layout/layout.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  layout = inject(LayoutService);

  user = {
    name: 'Tehseen Rana',
    email: 'tehseen@example.com',
    initials: 'TR',
  };
  notifications = 3;
}
