import { Component, OnInit } from '@angular/core';
import { Persona } from '../../models/Personas';
import { ServicePersonas } from '../../service/service.personas';

@Component({
  selector: 'app-personas.component',
  imports: [],
  templateUrl: './personas.component.html',
  styleUrl: './personas.component.css',
})
export class PersonasComponent implements OnInit {
  public personas!: Array<Persona>;

  constructor(private _service: ServicePersonas){}

  ngOnInit(): void {
    this._service.getPersonasFetch().then(response => {
      this.personas = response
    })
  }
  
}
