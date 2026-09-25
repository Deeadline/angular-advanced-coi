import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DealEditForm } from './deal-edit-form';
import { Deal } from '../../models/deal.model';

const TEST_DEAL: Deal = {
  id: '1',
  title: 'Test Deal',
  value: 1000,
  stage: 'new',
  contact: 'Test Contact',
  description: 'Test description',
  isPublic: false,
  tasks: [],
};

describe('DealEditForm', () => {
  let component: DealEditForm;
  let fixture: ComponentFixture<DealEditForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DealEditForm],
    }).compileComponents();

    fixture = TestBed.createComponent(DealEditForm);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('deal', TEST_DEAL);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
