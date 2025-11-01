import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

@NgModule({
  imports: [
    BrowserModule,
    AppRoutingModule,
    AppComponent // ✅ standalone კომპონენტი აქ იწერება imports-ში, არა declarations-ში
  ],
  providers: [provideClientHydration()],
  bootstrap: []
})
export class AppModule {}
