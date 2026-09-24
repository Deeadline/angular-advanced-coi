import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DealView } from './deal-view';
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

describe('DealView', () => {
  let component: DealView;
  let fixture: ComponentFixture<DealView>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DealView],
    }).compileComponents();

    fixture = TestBed.createComponent(DealView);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('deal', TEST_DEAL);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
