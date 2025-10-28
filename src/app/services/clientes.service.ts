import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private apiUrl = 'http://localhost:5000/api/v1/clientes/';

  constructor(private http: HttpClient) {}

  // Guardar un cliente
  guardarCliente(cliente: any): Observable<any> {
    return this.http.post(`${this.apiUrl}`, cliente);
  }

  // Obtener todos los clientes
  obtenerClientes(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
