import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FraudDashboardComponent } from './components/fraud-dashboard/fraud-dashboard.component';

const routes: Routes = [
  { path: '', component: FraudDashboardComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}