import { Component, OnDestroy, OnInit } from '@angular/core';
import { Character } from './interfaces/Character-hp';
import { map, Subscription } from 'rxjs';
import { HpService } from './services/hp.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {

  private _characters: Character[] = [];
  private subscription: Subscription;

  get characters() {
    return this._characters;
  }

  constructor(private characterService: HpService) { }

  ngOnInit(): void {
    this.subscription = this.characterService
      .getCharacters()
      .pipe(
        map((characterList) => {
          return characterList.map((character) => {
            return {
              id: character.id,
              name: character.name,
              // alternate_names: character.alternate_names,
              species: character.species,
              gender: character.gender,
              house: character.house,
              dateOfBirth: character.dateOfBirth,
              // "yearOfBirth": 1980,
              // "wizard": true,
              // "ancestry": "half-blood",
              // "eyeColour": "green",
              // "hairColour": "black",
              // "wand": {
              //   "wood": "holly",
              //   "core": "phoenix tail feather",
              //   "length": 11
              // },
              // "patronus": "stag",
              // "hogwartsStudent": true,
              // "hogwartsStaff": false,
              // "actor": "Daniel Radcliffe",
              // "alternate_actors": [],
              // "alive": true,
              image: character.image
            };
          });
        }),
      ).subscribe({
        next: (data: Character[]) => {
          console.log(data);
          this._characters = data
        },
        error: () => {}
        
      })
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
