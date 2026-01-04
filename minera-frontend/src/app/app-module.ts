import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import {FormsModule} from '@angular/forms';
import {BaseChartDirective, provideCharts, withDefaultRegisterables} from 'ng2-charts';
import {authInterceptor} from './core/auth-interceptor';
import { ProductionForm } from './components/production-form/production-form';

@NgModule({
  declarations: [
    App,
    Login,
    Dashboard,
    ProductionForm
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    BaseChartDirective
  ],
  providers: [
    provideCharts(withDefaultRegisterables()), // Configuración moderna de ng2-charts
    { provide: HTTP_INTERCEPTORS, useClass: authInterceptor, multi: true }
  ],
  bootstrap: [App]
})
export class AppModule { }
