import QuestionAndAnswerBoxLocalization__English from "./QuestionAndAnswerBoxLocalization.english";


export abstract class QuestionAndAnswerBox {

  /* ━━━ Localization ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static localization: QuestionAndAnswerBox.Localization = QuestionAndAnswerBoxLocalization__English;


  /* ━━━ Localization ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  protected static counterForInstanceID_Generating: number = 0;

  public static generateInstanceID(uniqueDynamicPart?: string): string {
    return `QUESTION_AND_ANSWER_BOX--YDF-${ uniqueDynamicPart ?? ++QuestionAndAnswerBox.counterForInstanceID_Generating }`;
  }

}


export namespace QuestionAndAnswerBox {

  export enum Types {
    question = "QUESTION",
    objection = "OBJECTION",
    criticism = "CRITICISM"
  }

  export type Localization =

      Readonly<{

        [
          key in
              "question" |
              "objection" |
              "criticism" |
              "answer"
        ]: string;

      }>;

}


export default QuestionAndAnswerBox;
