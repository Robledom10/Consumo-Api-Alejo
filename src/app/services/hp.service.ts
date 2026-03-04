import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Character } from '../interfaces/Character-hp';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class HpService {
  private apiUrl = 'https://hp-api.onrender.com/api/characters/house/gryffindor';

  constructor(private http: HttpClient) {}

  getCharacters():Observable<Character[]> {
    return this.http.get<Character[]>(this.apiUrl)
  }
}
