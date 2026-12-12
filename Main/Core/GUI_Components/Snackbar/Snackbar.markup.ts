import SnackbarBase from "./Snackbar.base";
import type { RawObjectDataProcessor } from "@yamato-daiwa/es-extensions";


export abstract class Snackbar extends SnackbarBase {

  /* ━━━ Properties Specification ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static readonly propertiesSpecification: RawObjectDataProcessor.PropertiesSpecification = {

    textOrHTML: {
      type: String,
      isUndefinedForbidden: false,
      isNullForbidden: true,
      minimalCharactersCount: 1
    },

    position: {
      type: String,
      undefinedValueSubstitution: Snackbar.Positions.topMiddle,
      isNullForbidden: true,
      allowedAlternatives: Object.
          entries(Snackbar.Themes).
          map(
            ([ key, value ]: Readonly<[ string, string ]>): Readonly<{ key: string; value: string; }> =>
                ({ key: `Snackbar.Positions.${ key }`, value })
          )
    },

    theme: {
      type: String,
      undefinedValueSubstitution: Snackbar.Themes.regular,
      isNullForbidden: true,
      allowedAlternatives: Object.
          entries(Snackbar.Themes).
          map(
            ([ key, value ]: Readonly<[ string, string ]>): Readonly<{ key: string; value: string; }> =>
                ({ key: `Snackbar.Themes.${ key }`, value })
          )
    },

    areThemesCSS_ClassesCommon: {
      type: Boolean,
      undefinedValueSubstitution: Snackbar.areThemesCSS_ClassesCommon,
      isNullForbidden: true
    },

    geometricVariation: {
      type: String,
      undefinedValueSubstitution: Snackbar.GeometricVariations.regular,
      isNullForbidden: true,
      allowedAlternatives: Object.
          entries(Snackbar.GeometricVariations).
          map(
            ([ key, value ]: Readonly<[ string, string ]>): Readonly<{ key: string; value: string; }> =>
                ({ key: `Snackbar.GeometricVariations.${ key }`, value })
          )
    },

    decorativeVariation: {
      type: String,
      undefinedValueSubstitution: Snackbar.DecorativeVariations.guidance,
      isNullForbidden: true,
      allowedAlternatives: Object.
          entries(Snackbar.DecorativeVariations).
          map(
            ([ key, value ]: Readonly<[ string, string ]>): Readonly<{ key: string; value: string; }> =>
                ({ key: `Snackbar.DecorativeVariations.${ key }`, value })
          )
    }

  };


  /* ━━━ State Simulations Specification ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static readonly statesSimulationsSpecification: RawObjectDataProcessor.PropertiesSpecification = {

    mounted: {
      type: Boolean,
      undefinedValueSubstitution: false,
      isNullForbidden: true
    },

    hidden: {
      type: Boolean,
      undefinedValueSubstitution: false,
      isNullForbidden: true
    }

  };

}
