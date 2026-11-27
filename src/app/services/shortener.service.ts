import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ShortenerService {
  public base = environment.apiBase ?? '';

  constructor(private http: HttpClient) { }

  shorten(url: string) {
    return this.http.post<{ shortUrl: string; longUrl: string; code: string }>(
      `${this.base}/api/shorten`,
      { url }
    );
  }
}
