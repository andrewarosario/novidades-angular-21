import { TestBed } from '@angular/core/testing';
import { ContactForm } from './contact-form';

describe('ContactForm', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactForm],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(ContactForm);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should render the form title', async () => {
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h2')?.textContent).toContain('Contact Us');
  });

  it('should have submit button disabled when form is invalid', async () => {
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const submitButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(submitButton.disabled).toBe(true);
  });

  it('should enable submit button when form is valid', async () => {
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const nameInput = compiled.querySelector('#name') as HTMLInputElement;
    const emailInput = compiled.querySelector('#email') as HTMLInputElement;
    const messageInput = compiled.querySelector('#message') as HTMLTextAreaElement;

    nameInput.value = 'John Doe';
    nameInput.dispatchEvent(new Event('input'));

    emailInput.value = 'john@example.com';
    emailInput.dispatchEvent(new Event('input'));

    messageInput.value = 'Hello, this is a test message';
    messageInput.dispatchEvent(new Event('input'));

    await fixture.whenStable();

    const submitButton = compiled.querySelector('button[type="submit"]') as HTMLButtonElement;
    expect(submitButton.disabled).toBe(false);
  });

  it('should show error message for invalid email after touch', async () => {
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const emailInput = compiled.querySelector('#email') as HTMLInputElement;
    emailInput.value = 'invalid-email';
    emailInput.dispatchEvent(new Event('input'));
    emailInput.dispatchEvent(new Event('blur'));

    await fixture.whenStable();

    const errorSpan = compiled.querySelector('.form-field:nth-child(3) .error');
    expect(errorSpan?.textContent).toContain('Please enter a valid email');
  });

  it('should show success message after valid form submission', async () => {
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const nameInput = compiled.querySelector('#name') as HTMLInputElement;
    const emailInput = compiled.querySelector('#email') as HTMLInputElement;
    const messageInput = compiled.querySelector('#message') as HTMLTextAreaElement;

    nameInput.value = 'John Doe';
    nameInput.dispatchEvent(new Event('input'));

    emailInput.value = 'john@example.com';
    emailInput.dispatchEvent(new Event('input'));

    messageInput.value = 'Hello, this is a test message';
    messageInput.dispatchEvent(new Event('input'));

    await fixture.whenStable();

    const form = compiled.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));

    await fixture.whenStable();

    const successMessage = compiled.querySelector('.success');
    expect(successMessage?.textContent).toContain('Form submitted successfully!');
  });

  it('should reset form after successful submission', async () => {
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const nameInput = compiled.querySelector('#name') as HTMLInputElement;
    const emailInput = compiled.querySelector('#email') as HTMLInputElement;
    const messageInput = compiled.querySelector('#message') as HTMLTextAreaElement;

    nameInput.value = 'John Doe';
    nameInput.dispatchEvent(new Event('input'));

    emailInput.value = 'john@example.com';
    emailInput.dispatchEvent(new Event('input'));

    messageInput.value = 'Hello, this is a test message';
    messageInput.dispatchEvent(new Event('input'));

    await fixture.whenStable();

    const form = compiled.querySelector('form') as HTMLFormElement;
    form.dispatchEvent(new Event('submit'));

    await fixture.whenStable();

    expect(nameInput.value).toBe('');
    expect(emailInput.value).toBe('');
    expect(messageInput.value).toBe('');
  });

  it('should show required error for name field after touch', async () => {
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const nameInput = compiled.querySelector('#name') as HTMLInputElement;
    nameInput.dispatchEvent(new Event('blur'));

    await fixture.whenStable();

    const errorSpan = compiled.querySelector('.form-field:nth-child(2) .error');
    expect(errorSpan?.textContent).toContain('Name is required');
  });
});
