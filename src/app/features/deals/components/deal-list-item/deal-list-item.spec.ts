import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DealListItem } from './deal-list-item';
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

describe('DealListItem', () => {
  let component: DealListItem;
  let fixture: ComponentFixture<DealListItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DealListItem],
    }).compileComponents();

    fixture = TestBed.createComponent(DealListItem);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('deal', TEST_DEAL);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
