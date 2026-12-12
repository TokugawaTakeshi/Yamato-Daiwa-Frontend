import SingleImageViewerBase from "./SingleImageViewer.base";
import { isUndefined, RawObjectDataProcessor } from "@yamato-daiwa/es-extensions";


export abstract class SingleImageViewer extends SingleImageViewerBase {

  /* ━━━ Properties specification ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static readonly propertiesSpecification: RawObjectDataProcessor.PropertiesSpecification = {

    imageURI: {
      type: String,
      isUndefinedForbidden: false,
      isNullForbidden: true,
      minimalCharactersCount: 1
    },

    imagesSet: {

      type: Array,
      undefinedForbiddenIf: {
        predicate:
            (
              { rawData__full: properties }:
                  RawObjectDataProcessor.ConditionAssociatedWithProperty.Predicate.Parameter
            ): boolean =>
                isUndefined(properties.imageURI),
        descriptionForLogging: "`imageURI` is not defined"
      },
      isNullForbidden: true,
      areUndefinedElementsForbidden: true,
      areNullElementsForbidden: true,

      element: {
        type: Object,
        properties: {

          isMain: {
            type: Boolean,
            undefinedValueSubstitution: false,
            isNullForbidden: true
          },

          URI: {
            type: String,
            isUndefinedForbidden: true,
            isNullForbidden: true
          },

          minimalViewportsWidth__pixels: {
            type: Number,
            numbersSet: RawObjectDataProcessor.NumbersSets.naturalNumber,
            isNaN_Forbidden: true,
            isUndefinedForbidden: false,
            isNullForbidden: true
          },

          maximalViewportWidth__pixels: {
            type: Number,
            numbersSet: RawObjectDataProcessor.NumbersSets.naturalNumber,
            isNaN_Forbidden: true,
            isUndefinedForbidden: false,
            isNullForbidden: true
          }

        }
      }

    },

    imageAlternateText: {
      type: String,
      isUndefinedForbidden: true,
      isNullForbidden: true
    },

    fullScreenView: {
      type: Boolean,
      undefinedValueSubstitution: false,
      isNullForbidden: true
    },

    aspectRatio: {
      type: String,
      isUndefinedForbidden: false,
      isNullForbidden: true,
      validValueRegularExpression: /^\d+\/\d+$/u
    },

    autoAspectRatioByYDA: {
      type: Boolean,
      undefinedValueSubstitution: false,
      isNullForbidden: true
    },

    maximalWidth__anyValidCSS_Value: {
      type: String,
      isUndefinedForbidden: false,
      isNullForbidden: true,
      minimalCharactersCount: 1
    },

    maximalHeight__anyValidCSS_Value: {
      type: String,
      isUndefinedForbidden: false,
      isNullForbidden: true,
      minimalCharactersCount: 1
    },

    theme: {
      type: String,
      undefinedValueSubstitution: SingleImageViewer.Themes.regular,
      isNullForbidden: true,
      allowedAlternatives: Object.
          entries(SingleImageViewer.Themes).
          map(
            ([ key, value ]: Readonly<[ string, string ]>): Readonly<{ key: string; value: string; }> =>
                ({ key: `SingleImageViewer.Themes.${ key }`, value })
          )
    },

    areThemesCSS_ClassesCommon: {
      type: Boolean,
      undefinedValueSubstitution: SingleImageViewer.areThemesCSS_ClassesCommon,
      isNullForbidden: true
    },

    geometricVariation: {
      type: String,
      undefinedValueSubstitution: SingleImageViewer.GeometricVariations.regular,
      isNullForbidden: true,
      allowedAlternatives: Object.
          entries(SingleImageViewer.GeometricVariations).
          map(
            ([ key, value ]: Readonly<[ string, string ]>): Readonly<{ key: string; value: string; }> =>
                ({ key: `SingleImageViewer.GeometricVariations.${ key }`, value })
          )
    },

    decorativeVariation: {
      type: String,
      undefinedValueSubstitution: SingleImageViewer.DecorativeVariations.regular,
      isNullForbidden: true,
      allowedAlternatives: Object.
          entries(SingleImageViewer.DecorativeVariations).
          map(
            ([ key, value ]: Readonly<[ string, string ]>): Readonly<{ key: string; value: string; }> =>
                ({ key: `SingleImageViewer.DecorativeVariations.${ key }`, value })
          )
    }

  };


  /* ━━━ State simulations specification ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static readonly statesSimulationsSpecification: RawObjectDataProcessor.PropertiesSpecification = {

    fullScreenMode: {
      type: Boolean,
      isUndefinedForbidden: false,
      isNullForbidden: true
    }

  };

}
