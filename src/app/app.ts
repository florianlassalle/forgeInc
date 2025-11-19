import { Component, signal, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RessourcesService } from './services/ressources.service';
import { MainComponent } from "./main/main.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MainComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('Forge_Inc');

  ressourcesService = inject(RessourcesService);

  
  protected metalPerEpee = 1;
  protected epeesProduced = 1;
  protected metalToAdd = 10;

  protected metalPrice = signal(10);
  protected readonly epeePrice = signal(10);

  protected apprentices = 0;
  protected apprenticeCost = 1000;

  protected nbrEpeeForgeeClick = 1;
  protected nbrEpeeForgeeApprenti = 1;

  constructor() {}

  ngOnInit(): void {
    this.changeMetalPrice();
    this.changeEpeePrice();

  }

  onClickForgerEpee() {
    this.forgerEpee(this.nbrEpeeForgeeClick);
  }

  forgerEpee(nbrEpees: number): void {

    if (this.ressourcesService.ressources().metal > nbrEpees) {
      this.ressourcesService.subtractMetal(nbrEpees);
      this.ressourcesService.addEpees(nbrEpees);
    } else {
      alert('Pas assez de métal pour forger une épée!');
    }
  }

  acheterMetal(): void {
    if (this.ressourcesService.ressources().or >= this.metalToAdd * this.metalPrice()) {
    this.ressourcesService.addMetal(this.metalToAdd);
    this.ressourcesService.subtractOr(this.metalToAdd * this.metalPrice());
    } else {
      alert('Pas assez d\'or !');
    }
    
  }

  vendreEpee(): void {
    if (this.ressourcesService.ressources().epees >= this.epeesProduced) {
      this.ressourcesService.subtractEpees(this.epeesProduced);
      this.ressourcesService.addOr(this.epeesProduced * this.epeePrice());
    } else {
      alert('Pas assez d\'épées pour vendre!');
    }
  }

  async changeMetalPrice(): Promise<void> {
    while (true) {
      const newPrice = Math.floor(Math.random() * (10 - 1 + 1)) + 1;
      this.metalPrice.set(newPrice);
      await new Promise(resolve => setTimeout(resolve, 10000));
    }
  }
  async changeEpeePrice(): Promise<void> {
    while (true) {
      const newPrice = Math.floor(Math.random() * (50 - 10 + 1)) + 10;
      // Assuming there's a signal for epeePrice similar to metalPrice
      this.epeePrice.set(newPrice);
      await new Promise(resolve => setTimeout(resolve, 10000));
    }
  }

  recruitApprentice(): void {
    if (this.ressourcesService.ressources().or >= this.apprenticeCost) {
      this.ressourcesService.subtractOr(this.apprenticeCost);
      this.apprentices += 1;
      this.apprenticeCost *= 2;
      this.startForgingApprentice();
    } else {
      alert('Pas assez d\'or pour recruter un apprenti !');
    }
  }

  async startForgingApprentice(): Promise<void> {
    const apprenticeId = this.apprentices;
    while (true) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      for (let index = 0; index < this.apprentices; index++) {
        this.forgerEpee(this.nbrEpeeForgeeApprenti);
      }
    }
  }

}
