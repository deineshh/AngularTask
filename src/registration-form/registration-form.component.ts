import { Component, forwardRef, model } from '@angular/core';
import { FormControl, FormGroup, NG_VALIDATORS, Validators } from '@angular/forms';
import { ScoreService, UserScore } from 'src/Services/ScoreService';

@Component({
  selector: 'app-registration-form',
  templateUrl: './registration-form.component.html',
  styleUrls: ['./registration-form.component.css'],
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => RegistrationFormComponent),
      multi: true
    }
  ]
})
export class RegistrationFormComponent {
  successMessage: string = '';
  errorMessage: string = '';

  isOpen = model(true);

  fg = new FormGroup({
      nameFields: new FormControl<{ firstName: string; lastName: string } | null>(null),
      nickName: new FormControl<string>('', [ Validators.required, Validators.minLength(2), Validators.maxLength(10) ])
    });
  
  constructor(private _scoreService: ScoreService) {}
  
  clear() {
    this.fg.reset();
  }

  StartGame() {
    if (this.fg.valid) {
      this.successMessage = 'Form is valid!';
      this.errorMessage = '';
      const name = this.fg.value.nameFields;
      if (!name) return;
      const fullName = `${name.firstName ?? ''} ${name.lastName ?? ''}`.trim();
      const nickName = this.fg.value.nickName ?? '';
      const newScore = new UserScore(fullName, nickName, 0, 0);

      if (this._scoreService.scores().find(score => score.nickName === nickName)) {
        this.errorMessage = 'A user with the same nickname already exists.';
        this.successMessage = '';
        return;
      }

      this._scoreService.setCurrentUserScore(newScore);
      this._scoreService.addScore(newScore);
      this.isOpen.set(false);
      return;
    }
    
    const nameErrors = this.fg.get('nameFields')?.errors;
    const nickErrors = this.fg.get('nickName')?.errors;

    if (nameErrors) {
      if (nameErrors['required'] || nameErrors['nameInvalid']) {
        this.errorMessage = 'Full name is required and must contain only letters and spaces.';
      }
      else if (nameErrors['minLen']) {
        const required = nameErrors['minLen'].requiredLength;
        const actual = nameErrors['minLen'].actualLength;
        this.errorMessage = `Full name must be at least ${required} characters (current: ${actual}).`;
      }
      else if (nameErrors['maxLen']) {
        const required = nameErrors['maxLen'].requiredLength;
        const actual = nameErrors['maxLen'].actualLength;
        this.errorMessage = `Full name must be at most ${required} characters (current: ${actual}).`;
      }
    }
    else if (nickErrors) {
      if (nickErrors?.['required']) {
        this.errorMessage = 'Nickname is required.';
      }
      else if (nickErrors?.['minlength']) {
        const required = nickErrors['minlength'].requiredLength;
        const actual = nickErrors['minlength'].actualLength;
        this.errorMessage = `Nickname must be at least ${required} characters (current: ${actual}).`;
      }
      else if (nickErrors?.['maxlength']) {
        const required = nickErrors['maxlength'].requiredLength;
        const actual = nickErrors['maxlength'].actualLength;
        this.errorMessage = `Nickname must be at most ${required} characters (current: ${actual}).`;
      }
    }

    this.successMessage = '';
  }
}
