import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Premier } from './premier/premier';
import { Appareil } from './appareil/appareil';
import { AppareilDashboard } from './appareil-dashboard/appareil-dashboard';
import { Welcome } from './welcome/welcome';
import { Contact } from './contact/contact';
import { Authentif } from './authentif/authentif';
import { AppareilDetail } from './appareil-detail/appareil-detail';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@NgModule({
  declarations: [
    App,
    Premier,
    Appareil,
    AppareilDashboard,
    Welcome,
    Contact,
    Authentif,
    AppareilDetail
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    NgbModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
