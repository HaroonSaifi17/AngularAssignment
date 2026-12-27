import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

interface MoreInfo {
  pros: string;
  cons: string;
  others: string;
}

export interface Item {
  name: string;
  tags: string[];
  image: string;
  description: string;
  availaleColors: string[];
  moreInfo: MoreInfo;
  fullUrl: string;
}

@Injectable({
  providedIn: 'root',
})
export class DataService {
  private dataSubject: BehaviorSubject<Item[]> = new BehaviorSubject<Item[]>(
    []
  );
  private query = '';
  private filters: string[] = [];
  private originalData: Item[] = [];

  constructor(private http: HttpClient) {
    this.loadData();
  }

  private loadData() {
    this.http.get<Item[]>('assets/data.json').subscribe((data) => {
      this.originalData = data;
      this.filterData(this.query, this.filters);
    });
  }

  getData(): Observable<Item[]> {
    return this.dataSubject.asObservable();
  }

  filterData(searchValue: string, filterArray: string[]): void {
    this.query = searchValue.trim().toLowerCase();
    this.filters = [...filterArray];
    const filteredData = this.originalData.filter(
      (item) =>
        item.name.toLowerCase().includes(this.query) &&
        filterArray.every((filter) => item.tags.includes(filter))
    );
    this.dataSubject.next(filteredData);
  }
}
