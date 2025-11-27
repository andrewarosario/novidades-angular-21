import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AriaShowcaseComponent } from './aria-showcase';

describe('AriaShowcaseComponent', () => {
  let component: AriaShowcaseComponent;
  let fixture: ComponentFixture<AriaShowcaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AriaShowcaseComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AriaShowcaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have default selectedTab as overview', () => {
    expect(component.selectedTab()).toBe('overview');
  });

  it('should have default toolbarValues with left alignment', () => {
    expect(component.toolbarValues()).toEqual(['left']);
  });

  it('should render tabs', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const tabs = compiled.querySelectorAll('[ngTab]');
    expect(tabs.length).toBe(3);
  });

  it('should render toolbar buttons', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    const toolbarButtons = compiled.querySelectorAll('[ngToolbarWidget]');
    expect(toolbarButtons.length).toBeGreaterThan(0);
  });
});
