import type { YDF_Component } from "../../_Auxiliaries/YDF_Component";
import YDF_ComponentsCoordinator from "../../_Auxiliaries/YDF_ComponentsCoordinator";
import SingleImageViewerLocalization__English from "./SingleImageViewerLocalization.english";


export abstract class SingleImageViewer {

  public static readonly CSS_NAMESPACE: string = "SingleImageViewer--YDF";


  /* ━━━ Theming ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static Themes: YDF_Component.Themes = { regular: "REGULAR" };

  /** @description May be computed but must be hardcoded to make CSS classes shortening available. */
  public static readonly themesCSS_Classes: { [themeValue: string]: string; } =
      { [SingleImageViewer.Themes.regular]: "SingleImageViewer--YDF__RegularTheme" };

  public static defineThemes(definitions: YDF_Component.CustomThemesDefinition): typeof SingleImageViewer {
    return YDF_ComponentsCoordinator.defineThemes(SingleImageViewer, definitions);
  }

  public static areThemesCSS_ClassesCommon: boolean = YDF_ComponentsCoordinator.areComponentsThemesCommon;

  public static considerThemesAsCommon(): typeof SingleImageViewer {
    SingleImageViewer.areThemesCSS_ClassesCommon = true;
    return SingleImageViewer;
  }


  /* ┅┅┅ Geometric Variations ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  public static readonly GeometricVariations: SingleImageViewer.GeometricVariations =
      {
        regular: "REGULAR",
        minimalistic: "MINIMALISTIC"
      };

  /** @description May be computed but must be hardcoded to make CSS classes shortening available. */
  public static readonly geometricVariationsCSS_Classes: { [geometricVariationValue: string]: string; } =
      {
        [SingleImageViewer.GeometricVariations.regular]: "SingleImageViewer--YDF__RegularGeometricVariation",
        [SingleImageViewer.GeometricVariations.minimalistic]: "SingleImageViewer--YDF__MinimalisticGeometricVariation"
      };

  public static defineGeometricVariations(
    definitions: YDF_Component.CustomGeometricVariationDefinition
  ): typeof SingleImageViewer {
    return YDF_ComponentsCoordinator.defineGeometricVariations(SingleImageViewer, definitions);
  }


  /* ┅┅┅ Decorative Variations ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  public static readonly DecorativeVariations: SingleImageViewer.DecorativeVariations =
      {
        regular: "REGULAR",
        minimalistic: "MINIMALISTIC"
      };

  /** @description May be computed but must be hardcoded to make CSS classes shortening available. */
  public static readonly decorativeVariationsCSS_Classes: { [decorativeVariationValue: string]: string; } =
      {
        [SingleImageViewer.DecorativeVariations.regular]: "SingleImageViewer--YDF__RegularDecorativeVariation",
        [SingleImageViewer.DecorativeVariations.minimalistic]: "SingleImageViewer--YDF__MinimalisticDecorativeVariation"
      };

  public static defineDecorativeVariations(
    definitions: YDF_Component.CustomDecorativeVariationDefinition
  ): typeof SingleImageViewer {
    return YDF_ComponentsCoordinator.defineDecorativeVariations(SingleImageViewer, definitions);
  }


  /* ━━━ CSS Classes ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  protected static getActualRootElementModifierCSS_Classes(
    relatedState:
        Readonly<{
          theme: string;
          areThemesCSS_ClassesCommon: boolean;
          geometricVariation: string;
          decorativeVariation: string;
        }>
  ): Array<string> {
    return YDF_ComponentsCoordinator.getActualRootElementModifierCSS_Classes(SingleImageViewer, relatedState);
  }


  /* ━━━ Localization ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static localization: SingleImageViewer.Localization = SingleImageViewerLocalization__English;

}


export namespace SingleImageViewer {

  export type GeometricVariations =

      YDF_Component.GeometricVariations<
        Readonly<{
          regular: "REGULAR";
          minimalistic: "MINIMALISTIC";
        }
    >>;

  export type DecorativeVariations =

      YDF_Component.GeometricVariations<
        Readonly<{
          regular: "REGULAR";
          minimalistic: "MINIMALISTIC";
        }
    >>;

  export type Localization =

      Readonly<{

        buttons: Readonly<{

          [
            key in
                "fullScreenViewActivating" |
                "fullScreenViewDeactivating" |
                "zoomingIn" |
                "zoomingOut" |
                "widthFitting" |
                "heightFitting" |
                "fitting"
          ]: Readonly<{ label: string; }>

        }>;

      }>;

}


export default SingleImageViewer;
