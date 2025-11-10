import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FraudDashboardComponent } from './components/fraud-dashboard/fraud-dashboard.component';


@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    AppComponent,
    FraudDashboardComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}