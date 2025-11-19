import { Injectable, signal } from '@angular/core';
import { Ressources } from '../model/ressources.model';

@Injectable({
  providedIn: 'root'
})
export class RessourcesService {

  constructor() { }
    public ressources = signal<Ressources>({ or: 100, metal: 100, epees: 0 });

    addOr(value: number): void {
      this.ressources().or += value;
    }

    subtractOr(value: number): void {
      this.ressources().or -= value;
    }

    addMetal(value: number): void {
      this.ressources().metal += value;
    }

    subtractMetal(value: number): void {
      this.ressources().metal -= value;
    }

    addEpees(value: number): void {
      const updatedRessources: Ressources = { 
          ...this.ressources(), 
          epees: this.ressources().epees + value 
      };

      this.ressources.set(updatedRessources);
    }

    subtractEpees(value: number): void {
      this.ressources().epees -= value;
    }
}
