import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { Product } from './component-product';

describe('Product', () => {
  let component: Product;
  let fixture: ComponentFixture<Product>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Product],
    }).compileComponents();

    fixture = TestBed.createComponent(Product);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should log submitted product input to the browser console', () => {
    const product = {
      name: 'Desk',
      price: 99,
      quantity: 2,
      category: 'Furniture',
      description: '',
    };
    const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
    component.productForm.setValue(product);

    component.onSave();

    expect(logSpy).toHaveBeenCalledWith('Product input:', product);
    logSpy.mockRestore();
  });
});