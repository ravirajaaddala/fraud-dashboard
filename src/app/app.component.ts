import { Component } from '@angular/core';
import { FraudDashboardComponent } from './components/fraud-dashboard/fraud-dashboard.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [FraudDashboardComponent]
})
export class AppComponent {
  title = 'fraud-dashboard';
}
