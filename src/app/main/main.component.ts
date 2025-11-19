import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RessourcesService } from '../services/ressources.service';

@Component({
  selector: 'app-main',
  imports: [],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainComponent { 
    protected readonly title = signal('Forge_Inc');

  ressourcesService = inject(RessourcesService);

  
  protected metalPerEpee = 1;
  protected epeesVendues = 1;
  protected metalToAdd = 10;

  protected metalPrice = signal(10);
  protected readonly epeePrice = signal(10);

  protected apprentices = 0;
  protected apprenticeCost = 1000;

  protected nbrEpeeForgeeClick = 1;
  protected nbrEpeeForgeeApprenti = 1;

  protected respAchatMetal = 0;
  protected respAchatMetalCost = 1000;


  protected respVenteEpees = 0;
  protected respVenteEpeesCost = 1000;

  protected marchand = 0;
  protected marchandCost = 500;


  constructor() {}

  ngOnInit(): void {
    this.changeMetalPrice();
    this.changeEpeePrice();

  }

  onClickForgerEpee() {
    this.forgerEpee(this.nbrEpeeForgeeClick);
  }

  forgerEpee(nbrEpees: number): void {

    if (this.ressourcesService.ressources().metal >= nbrEpees) {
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
    if (this.ressourcesService.ressources().epees >= this.epeesVendues) {
      this.ressourcesService.subtractEpees(this.epeesVendues);
      this.ressourcesService.addOr(this.epeesVendues * this.epeePrice());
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
      this.apprenticeCost = Math.round(this.apprenticeCost + this.apprenticeCost * 0.2);
      if (this.apprentices === 1) {
        this.startForgingApprentice();
      }
    } else {
      alert('Pas assez d\'or pour recruter un apprenti !');
    }
  }

  async startForgingApprentice(): Promise<void> {
    while (true) {
      const coefCreation = (this.apprentices <= 10) ? this.apprentices : 10;
      await new Promise(resolve => setTimeout(resolve, 1000/coefCreation));
      if(this.ressourcesService.ressources().metal >= this.apprentices * this.nbrEpeeForgeeApprenti){
        for (let index = 1; index <= this.apprentices - (coefCreation - 1); index++) {
          this.forgerEpee(this.nbrEpeeForgeeApprenti);
        }
      }
    }
  }

  recruterResponsableMetal(): void {
    if (this.ressourcesService.ressources().or >= this.respAchatMetalCost) {
      this.ressourcesService.subtractOr(this.respAchatMetalCost);
      this.respAchatMetal += 1;
      this.respAchatMetalCost *= 2;
      if(this.respAchatMetal === 1){
        this.startBuyingMetalResponsable();
      }
    } else {
      alert('Pas assez d\'or pour acheter un responsable d\'achat de métal!');
    }
  }

  async startBuyingMetalResponsable(): Promise<void> {
    while (true) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      if ((this.metalPrice() <= 2.5) && (this.ressourcesService.ressources().or >= this.metalToAdd * this.metalPrice())) {
        for (let index = 0; index < this.respAchatMetal; index++) {
          this.acheterMetal();
        }
      }
    }
  }

  recruterResponsableVenteEpees(): void {
      if (this.ressourcesService.ressources().or >= this.respVenteEpeesCost) { // Assuming the same cost as metal responsibles
        this.ressourcesService.subtractOr(this.respVenteEpeesCost);
        this.respVenteEpees += 1; // Using the same cost increment logic
        this.respVenteEpeesCost *= 2;
        if(this.respVenteEpees === 1){
          this.startSellingEpeesResponsable();
        }
      } else {
        alert('Pas assez d\'or pour acheter un responsable de vente d\'épées!');
      }
    }

  async startSellingEpeesResponsable(): Promise<void> {
    const upperQuarterPriceThreshold = 37.5; // 75% of the range max (50) as the price range is 10 to 50
    while (true) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      if ((this.epeePrice() > upperQuarterPriceThreshold) && (this.ressourcesService.ressources().epees >= this.epeesVendues * this.respVenteEpees)) {
        for (let index = 0; index < this.respVenteEpees; index++) {
          this.vendreEpee();
        }
      }
    }
  }

  recruterMarchand(): void {
    if (this.ressourcesService.ressources().or >= this.marchandCost) {
      this.ressourcesService.subtractOr(this.marchandCost);
      this.marchand +=1 ;
      this.epeesVendues += 1;
      this.marchandCost *= 2;
    } else {
      alert('Pas assez d\'or pour recruter un marchand !');
    }
  }
}
