import { Component, Input } from '@angular/core';
import { Character } from '../../../interfaces/Character-hp';

@Component({
  selector: 'app-characters-list',
  templateUrl: './characters-list.component.html',
  styleUrls: ['./characters-list.component.scss']
})
export class CharactersListComponent {
 @Input() characterList!: Character[];
}
