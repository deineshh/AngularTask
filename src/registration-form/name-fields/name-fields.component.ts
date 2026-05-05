import { Component, forwardRef, Input } from '@angular/core';
import { AbstractControl, ControlValueAccessor, FormControl, FormGroup, NG_VALIDATORS, NG_VALUE_ACCESSOR, ValidationErrors, Validator, Validators } from '@angular/forms';

@Component({
  selector: 'app-name-fields',
  templateUrl: './name-fields.component.html',
  styleUrls: ['./name-fields.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => NameFieldsComponent),
      multi: true
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => NameFieldsComponent),
      multi: true
    }
  ],
})
export class NameFieldsComponent implements ControlValueAccessor, Validator {
  @Input() minLen: number = 3;
  @Input() maxLen: number = 10;

  form = new FormGroup({
    firstName: new FormControl<string>('', Validators.required),
    lastName: new FormControl<string>('', Validators.required)
  });
  
  private onChange = (value: any) => {};
  private onTouched = () => {};
  private onValidatorChange = () => {};

  constructor() {
    this.form.valueChanges.subscribe(value => {
      this.onChange(value);
      this.onValidatorChange();
    });
  }

  writeValue(value: any): void {
    if (value) {
      this.form.setValue(value, { emitEvent: false });
    } else {
      this.form.reset({ firstName: '', lastName: '' }, { emitEvent: false });
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  setDisabledState?(isDisabled: boolean): void {
    isDisabled ? this.form.disable() : this.form.enable();
  }

  validate(control: AbstractControl): ValidationErrors | null {
    if (this.form.invalid) {
      return { nameInvalid: true };
    }
  
    const first = this.form.value.firstName?.trim() ?? '';
    const last = this.form.value.lastName?.trim() ?? '';
    const totalLength = first.length + last.length;
  
    if (totalLength < this.minLen) {
      return {
        minLen: {
          requiredLength: this.minLen,
          actualLength: totalLength
        }
      };
    }
  
    if (totalLength > this.maxLen) {
      return {
        maxLen: {
          requiredLength: this.maxLen,
          actualLength: totalLength
        }
      };
    }
  
    return null;
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }
}
