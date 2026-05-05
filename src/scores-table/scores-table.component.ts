import { Component } from '@angular/core';
import { ScoreService } from 'src/Services/ScoreService';

@Component({
  selector: 'app-scores-table',
  templateUrl: './scores-table.component.html',
  styleUrls: ['./scores-table.component.css']
})
export class ScoresTableComponent {

  scores = this._scoreService.scores;

  constructor(private _scoreService: ScoreService) {}
}
