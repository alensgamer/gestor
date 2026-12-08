import { Service } from '@angular/core';
import { Injectable, inject } from '@angular/core';//me deja hacer injecciones sin
import { HttpClient } from '@angular/common/http';//me deja hacer peticiones post,get, delete y asi, me permite hacer CRUD
import { Observable, throwError, catchError } from 'rxjs';//me permite manejar errores
import { Product } from '../models/product.model';//mi modelo previamente hecho con 'ng g i product --type=model'


//@Service() //este es el servicio automatico
@Injectable ({providedIn: 'root'})//este es el manual, la diferencia es que el servicio tendra memoria temporal (creo)
export class InventoryService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/products'

  getProducts(): Observable<Product[]>{
    return this.http.get<Product[]>(this.apiUrl).pipe(
      catchError((err) => {
        console.error('error en GET /products', err);
        return throwError(() => new Error('No se pudieron cargar los productos.'));
      })
    )
  }
  createProduct(product:Product): Observable<Product>{
    return this.http.post<Product>(this.apiUrl, product).pipe(
      catchError((err) => {
        console.error('error en POST /products', err);
        return throwError(() => new Error('No se pudo hacer el post del producto.'));
      })
    )
  }
  updateStock(id: number|string, stock:number): Observable<Product>{
    return this.http.patch<Product>(`${this.apiUrl}/${id}`, { stock }).pipe(
      catchError((err) => {
        console.error('error en UPDATE /products', err);
        return throwError(()=> new Error('No se pudo hacer el update del stock.'))
      })
    )
  }
  deleteProduct(id: number | string): Observable<void>{
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError((err) => {
        console.error('error en DELETE /products', err);
        return throwError(() => new Error('No se puedo hacer el delete del producto.'));
      })
    )
  }




}
