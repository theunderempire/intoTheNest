import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';


import { AppComponent } from './app.component';
import { MapComponent } from './map/map.component';
import { MessageBoxComponent } from './message-box/message-box.component';
import { CommandInputComponent } from './command-input/command-input.component';


@NgModule({
  declarations: [
    AppComponent,
    MapComponent,
    MessageBoxComponent,
    CommandInputComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
