import { Component, Input, input } from '@angular/core';
import { Character } from '../../../interfaces/Character-hp';

@Component({
  selector: 'app-characters-card',
  templateUrl: './characters-card.component.html',
  styleUrls: ['./characters-card.component.scss']
})
export class CharactersCardComponent {
  @Input() character!: Character;
}
