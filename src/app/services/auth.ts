import { Service } from '@angular/core';
import { Injectable, inject, signal } from '@angular/core';//para poder hacer inyecciones y poder realisar post, get y etc.
import { HttpClient } from '@angular/common/http';//para poder realizar peticiones http
import { Observable, throwError, catchError, map } from 'rxjs'; //para manejo de errores
import { User } from '../models/user.model';


@Injectable({providedIn:'root'})
export class Auth {
  private http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/users'//no se para que es el readonly
  private readonly sessionKey = 'session_user'//no se bien para que es esto


  //señales que detectan todo el tiempo si el usuario esta autenticado pero no se como funcionan tampoco
  isAutenticaded = signal<boolean>(this.hasSession());
  currentUser = signal<null | User>(this.getStoragedUser());

  private getStoragedUser(): User | null {//esta funcion lo que regresar es un valor de tipo user o null
    const raw = localStorage.getItem(this.sessionKey);//no se que onda con localStorage, y no me queda claro porque la constante se llama raw
    if (!raw) return null;//si raw no existe regresa null
    try {
      return JSON.parse(raw) as User;//intenta regresar el jason pasandolo a tipo de interfas User
    } catch {
      return null; //si no lo logra lo regresa como null
    }
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user).pipe(
      catchError((err) => {
        console.error('error en POST /users', err);
        return throwError(() => new Error('No se pudo hacer el post del usuario.'));
      })
    )
  }

  private hasSession():boolean {
    return Boolean(this.getStoragedUser());//bandera para saber si tenemos secion si hay algo en get getStoragedUser tenemos secion, si no regresa falso
  }

  login(email: string, password: string): Observable<User> {
    return this.http.get<User[]>(`${this.apiUrl}?email=${encodeURIComponent(email)}`).pipe(

      map((users) => {
        const found = users.find(
          (u) => u.email === email && u.password === password
        )
        if (!found) {
          throw new Error('Correo o contraseña incorrectos.');
        }

        //guardamos sin exponer en localStorage
        const safeUser: User = {
          id: found.id,
          name: found.name,
          email: found.email
        };//no entendi como no lo expone

        localStorage.setItem(this.sessionKey, JSON.stringify(safeUser))//entiendo que guardo algo en local storage pero no se bien que
        this.currentUser.set(safeUser);//defino current user con lo que meti en safe user
        this.isAutenticaded.set(true);//cambio la bandera para saber que esta autenticado

        return safeUser;//regreso safe user
      }),
      catchError((err) => {//en caso de que ocurra un error
        if (err instanceof Error && err.message === 'Correo o contraseña incorrectos.') {//si el error es este regresa err
          return throwError(() => err);
        }
        return throwError(() => new Error('No se pudo conectar con el servidor de autenticacion'))//si hay un error pero no es correo o contraseña asume que no se pudo conectar con el servido
      })
    );
  }

  logout():void{//funcion para salir
    localStorage.removeItem(this.sessionKey);//borro la secion key de mi almacenamiento local
    this.currentUser.set(null);//el usuario actual lo defino como null
    this.isAutenticaded.set(false);//la bandera la cambio a falsa
  }

}
