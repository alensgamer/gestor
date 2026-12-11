import { Component, OnInit, inject, signal } from '@angular/core';
import { InventoryService } from '../../services/inventory';
import { Product } from '../../models/product.model';


@Component({
  imports: [],
  selector: 'app-inventory',
  styleUrl: './inventory.css',
  templateUrl: './inventory.html',
})
export class InventoryComponent implements OnInit{

  private inventoryService = inject(InventoryService);

  products = signal<Product[]>([]);
  loading = signal<boolean>(false);
  errormsg = signal<string | null>(null);

  ngOnInit() {
    this.loadProducts();
  }
  loadProducts() {
    this.loading.set(true);
    this.errormsg.set(null);

    this.inventoryService.getProducts().subscribe({
      next: (data) => {
        this.products.set(data);
        console.log(data)
        this.loading.set(false);
      },
      error: (err: Error) => {
        this.errormsg.set(err.message);
        this.loading.set(false);
      }
    })
  }

  Post() {

  }

}
