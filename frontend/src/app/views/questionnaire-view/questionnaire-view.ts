import { Component, OnInit, NgZone, OnDestroy, signal, ChangeDetectionStrategy } from '@angular/core';
import { Model } from "survey-core";
import { SurveyModule } from "survey-angular-ui";
import { Session } from '../../services/session';
import { QuestionnaireMapper } from '../../types/Questionnaires';
import { Web } from '../../services/web';
import { Subscription } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-questionnaire-view',
  imports: [MatButtonModule, SurveyModule],
  templateUrl: './questionnaire-view.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './questionnaire-view.scss'
})
export class QuestionnaireView implements OnInit, OnDestroy {

  disableButton = signal(false);
  protected _survey: Model;

  private requestSubscription: Subscription;
  private _questionnaires: string[]
  private _page: number;

  constructor(private _session: Session, private _webService: Web, private _ngZone: NgZone) {
    this._survey = new Model();
    this._questionnaires = [];
    this._page = 1;
    this.requestSubscription = this._webService.subscribeToRequesting((requesting) => {
      this.disableButton.set(requesting);
    });
  }

  ngOnInit(): void {
    if(this._session.isRouteValid("survey")) {
      const currentStep = this._session.currentStep;
      this._questionnaires = currentStep.content as string[];
      this._survey = new Model({
        pages: this._questionnaires.map(questionnaire => QuestionnaireMapper[questionnaire])
      });
      this._survey.showCompletedPage = false;
      // Off by default since SurveyJS v2; keep the numbering participants saw before
      this._survey.showQuestionNumbers = true;
      this._survey.showNavigationButtons = false;
    
      this._survey.onComplete.add(() => this.onSurveyCompletion());
    }
  }

  ngOnDestroy(): void {
    this.requestSubscription.unsubscribe();
  }

  public get isLastPage(): boolean {
    return this._page >= this._questionnaires.length;
  }

  public get notFirstPage(): boolean {
    return this._page > 1;
  }

  public nextPage() {
    if(this._survey.nextPage()) {
      this._page++;
    }
  }

  public previousPage() {
    if(this._survey.prevPage()) {
      this._page--;
    }
  }

  public completeSurvey() {
    this._survey.tryComplete();
  }

  private async onSurveyCompletion() {
    const results: any = {};
    const data = this._survey.data;
    
    for(let key in data) {
      const question = this._survey.getQuestionByValueName(key);
      const page = this._survey.getPageByQuestion(question);
      
      if(!results[page.name]) results[page.name] = {};
      results[page.name][key] = data[key];
    }

    await this._webService.submitQuestionnaires(results);
    this._ngZone.run(async () => {
      await this._webService.updateAndGetNextStep();
    });
  }
}
