import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StageBadge } from './stage-badge';

describe('StageBadge', () => {
  let component: StageBadge;
  let fixture: ComponentFixture<StageBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StageBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(StageBadge);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('stage', 'new');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
