import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StructuralDirectiveNgSwitchVsSwitch } from './structural-directive-ng-switch-vs-switch';

describe('StructuralDirectiveNgSwitchVsSwitch', () => {
  let component: StructuralDirectiveNgSwitchVsSwitch;
  let fixture: ComponentFixture<StructuralDirectiveNgSwitchVsSwitch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StructuralDirectiveNgSwitchVsSwitch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StructuralDirectiveNgSwitchVsSwitch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
