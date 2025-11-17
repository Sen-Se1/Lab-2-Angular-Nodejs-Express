import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppareilService {
  private appareils: Appareil[] = [];
  private apiUrl = 'http://localhost:3001/api/appareils';

  constructor(private http: HttpClient) {}

  getAppareils(): Observable<Appareil[]> {
    return this.http.get<Appareil[]>(this.apiUrl);
  }

  getAppareil(id: string): Observable<Appareil> {
    return this.http.get<Appareil>(`${this.apiUrl}/${id}`);
  }

  setAppareils(appareils: Appareil[]) {
    this.appareils = appareils;
  }

  switchOnAll() {
    this.appareils.forEach((a) => {
      a.status = 'Allumé';
      this.http.put(`${this.apiUrl}/${a._id}`, a).subscribe();
    });
  }

  switchOffAll() {
    this.appareils.forEach((a) => {
      a.status = 'Eteint';
      this.http.put(`${this.apiUrl}/${a._id}`, a).subscribe();
    });
  }

  switchOneOn(index: number) {
    const a = this.appareils[index];
    if (a) {
      a.status = 'Allumé';
      this.http.put(`${this.apiUrl}/${a._id}`, a).subscribe();
    }
  }

  switchOneOff(index: number) {
    const a = this.appareils[index];
    if (a) {
      a.status = 'Eteint';
      this.http.put(`${this.apiUrl}/${a._id}`, a).subscribe();
    }
  }
}

export interface Appareil {
  _id?: string;
  name: string;
  status: 'Allumé' | 'Eteint';
}
