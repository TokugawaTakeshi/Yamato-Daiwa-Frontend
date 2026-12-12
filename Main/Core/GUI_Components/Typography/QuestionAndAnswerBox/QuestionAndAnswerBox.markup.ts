import QuestionAndAnswerBoxBase from "./QuestionAndAnswerBox.base";
import type { RawObjectDataProcessor } from "@yamato-daiwa/es-extensions";


export abstract class QuestionAndAnswerBox extends QuestionAndAnswerBoxBase {

  public static readonly propertiesSpecification: RawObjectDataProcessor.PropertiesSpecification = {

    HTML_Type: {
      type: String,
      isUndefinedForbidden: true,
      isNullForbidden: true,
      allowedAlternatives:
          Object.entries(QuestionAndAnswerBoxBase.Types).
              map(
                ([ key, value ]: Readonly<[ string, string ]>): Readonly<{ key: string; value: string; }> =>
                    ({ key: `QuestionAndAnswerBox__YDF.Types.${ key }`, value })
              )
    },

    question: {
      type: String,
      isUndefinedForbidden: false,
      isNullForbidden: true,
      minimalCharactersCount: 1
    }

  };

}
