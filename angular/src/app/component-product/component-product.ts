import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

export interface ProductItem {
  name: string;
  price: number;
  quantity: number;
  category: string;
  description?: string;
}

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './component-product.html',
  styleUrl: './component-product.css',
})
export class Product implements OnInit {
  productForm: FormGroup;

  products: ProductItem[] = [
    // { name: '', price: , quantity: , category: '', description: '' },
  ];

  constructor(private fb: FormBuilder) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      quantity: [0, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      description: [''],
    });
  }

  ngOnInit(): void {
    this.productForm.get('name')?.markAsTouched();
    this.productForm.get('category')?.markAsTouched();
  }

  isInvalid(controlName: string): boolean {
    const control = this.productForm.get(controlName);
    return Boolean(control && control.invalid && control.touched);
  }

  onSave(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    const newProduct: ProductItem = this.productForm.value;
    console.log('Product input:', newProduct);
    this.products = [...this.products, newProduct];

    this.productForm.reset({
      name: '',
      price: 0,
      quantity: 0,
      category: '',
      description: '',
    });
  }
}