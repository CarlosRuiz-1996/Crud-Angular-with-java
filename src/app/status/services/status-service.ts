import { inject, Injectable } from '@angular/core';
import { baseStatusURL } from '@/api/apis';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class StatusService {

  private http = inject(HttpClient);

  getStatus():Observable<Status[]>{
    return this.http.get<Status[]>(baseStatusURL);
  }

  addStatus(status:Status):Observable<Object>{
    console.log(status);
    return this.http.post<Status>(baseStatusURL,status);
  }

}
