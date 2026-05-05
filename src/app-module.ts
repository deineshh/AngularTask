import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { PlaygroundComponent } from './game/playground.component';
import { A11yModule } from '@angular/cdk/a11y';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { CommonModule } from '@angular/common';
import { RegistrationFormComponent } from './registration-form/registration-form.component';
import { NameFieldsComponent } from './registration-form/name-fields/name-fields.component';
import { MessageComponent } from './registration-form/message/message-component';
import { ReactiveFormsModule } from '@angular/forms';
import { ScoreService } from './Services/ScoreService';
import { ScoresTableComponent } from './scores-table/scores-table.component';

@NgModule({
  declarations: [PlaygroundComponent, RegistrationFormComponent, MessageComponent, NameFieldsComponent, ScoresTableComponent],
  imports: [BrowserModule, CommonModule, MatSlideToggleModule, A11yModule, ReactiveFormsModule],
  providers: [ScoreService],
  bootstrap: [PlaygroundComponent],
})
export class AppModule {}
