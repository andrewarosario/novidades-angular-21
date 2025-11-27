import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { Field, form, required, email } from '@angular/forms/signals';

interface ContactFormModel {
  name: string;
  email: string;
  message: string;
}

@Component({
  selector: 'app-contact-form',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Field],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {
  private readonly model = signal<ContactFormModel>({
    name: '',
    email: '',
    message: '',
  });

  protected readonly contactForm = form(this.model, (f) => {
    required(f.name);
    required(f.email);
    email(f.email);
    required(f.message);
  });

  protected readonly submitted = signal(false);

  onSubmit(event: Event) {
    event.preventDefault();

    if (this.contactForm().valid()) {
      console.log('Form submitted:', this.contactForm().value());
      this.submitted.set(true);
      // Reset the form
      this.model.set({ name: '', email: '', message: '' });
    }
  }
}
