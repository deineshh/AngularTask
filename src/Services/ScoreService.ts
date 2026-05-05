import { signal, Injectable } from "@angular/core";

export class UserScore {
  constructor(public fullName: string, public nickName: string, public level: number, public totalAccuracy: number) {}

  get avgAccuracy(): number {
    return this.level === 0 ? 0 : this.totalAccuracy / this.level;
  }

  toString(): string {
    return `${this.fullName} (${this.nickName}): Level ${this.level} (Total Accuracy: ${this.totalAccuracy.toFixed(2)})`;
  }
}

@Injectable({providedIn: 'root'})
export class ScoreService {
  private _scores = signal<UserScore[]>([]);
  scores = this._scores.asReadonly();
  private _currentUserScore = signal<UserScore | null>(null);
  readonly currentUserScore = this._currentUserScore.asReadonly();

  setCurrentUserScore(score: UserScore | null) {
    this._currentUserScore.set(score);
  }

  addScore(score: UserScore): void {
    this._scores.update(scores => [...scores, score]);
  }

  modifyScore(nickName: string, newScore: Partial<UserScore>): void {
    this._scores.update(scores =>
      scores.map(score => {
        if (score.nickName !== nickName) return score;
        
        return new UserScore(
          newScore.fullName ?? score.fullName,
          newScore.nickName ?? score.nickName,
          newScore.level ?? score.level,
          newScore.totalAccuracy ?? score.totalAccuracy
        );
      })
    );
  }

  updateCurrentUserProgress(level: number, totalAccuracy: number) {
    const current = this._currentUserScore();

    if (!current) return;

    const updated = new UserScore(
      current.fullName,
      current.nickName,
      level,
      totalAccuracy
    );
    
    this._currentUserScore.set(updated);
    this.modifyScore(current.nickName, {
      level,
      totalAccuracy
    });
  }

  clearScores(): void {
    this._scores.set([]);
  }
}
