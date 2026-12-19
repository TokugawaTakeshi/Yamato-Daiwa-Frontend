import type { YDF_Component } from "../../_Auxiliaries/YDF_Component";
import YDF_ComponentsCoordinator from "../../_Auxiliaries/YDF_ComponentsCoordinator";


export abstract class Table {

  public static readonly CSS_NAMESPACE: string = "Table--YDF";


  /* ━━━ Theming ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  public static Themes: YDF_Component.Themes = { regular: "REGULAR" };

  /** @description May be computed but must be hardcoded to make CSS classes shortening available. */
  public static readonly themesCSS_Classes: { [themeValue: string]: string; } =
      { [Table.Themes.regular]: "Table--YDF__RegularTheme" };

  public static defineThemes(definitions: YDF_Component.CustomThemesDefinition): typeof Table {
    return YDF_ComponentsCoordinator.defineThemes(Table, definitions);
  }

  public static areThemesCSS_ClassesCommon: boolean = YDF_ComponentsCoordinator.areComponentsThemesCommon;

  public static considerThemesAsCommon(): typeof Table {
    Table.areThemesCSS_ClassesCommon = true;
    return Table;
  }


  /* ┅┅┅ Geometric Variations ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  public static readonly GeometricVariations: Table.GeometricVariations =
      {
        regular: "REGULAR",
        small: "SMALL"
      };

  /** @description May be computed but must be hardcoded to make CSS classes shortening available. */
  public static readonly geometricVariationsCSS_Classes: { [geometricVariationValue: string]: string; } =
      {
        [Table.GeometricVariations.regular]: "Table--YDF__RegularGeometricVariation",
        [Table.GeometricVariations.small]: "Table--YDF__SmallGeometricVariation"
      };

  public static defineGeometricVariations(
    definitions: YDF_Component.CustomGeometricVariationDefinition
  ): typeof Table {
    return YDF_ComponentsCoordinator.defineGeometricVariations(Table, definitions);
  }


  /* ┅┅┅ Decorative Variations ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
  public static readonly DecorativeVariations: Table.DecorativeVariations =
      {
        neutralPastelSolid: "NEUTRAL_PASTEL_SOLID",
        modestlyCalmingPastelSolid: "MODESTLY_CALMING_PASTEL_SOLID",
        calmingPastelSolid: "CALMING_PASTEL_SOLID",
        achromaticPastelSolid: "ACHROMATIC_PASTEL_SOLID"
      };

  /** @description May be computed but must be hardcoded to make CSS classes shortening available. */
  public static readonly decorativeVariationsCSS_Classes: { [decorativeVariationValue: string]: string; } =
      {
        [Table.DecorativeVariations.neutralPastelSolid]: "Table--YDF__NeutralPastelSolidDecorativeVariation",
        [Table.DecorativeVariations.modestlyCalmingPastelSolid]: "Table--YDF__ModestlyCalmingPastelSolidDecorativeVariation",
        [Table.DecorativeVariations.calmingPastelSolid]: "Table--YDF__CalmingPastelSolidDecorativeVariation",
        [Table.DecorativeVariations.achromaticPastelSolid]: "Table--YDF__AchromaticPastelSolidDecorativeVariation"
      };

  public static defineDecorativeVariations(
    definitions: YDF_Component.CustomGeometricVariationDefinition
  ): typeof Table {
    return YDF_ComponentsCoordinator.defineDecorativeVariations(Table, definitions);
  }


  /* ━━━ CSS Classes ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  protected static getActualRootElementModifierCSS_Classes(
    relatedState:
        Readonly<{
          isAnchorTheTagNameOfRootElement?: boolean;
          disabled?: boolean;
          theme: string;
          areThemesCSS_ClassesCommon: boolean;
          geometricVariation: string;
          geometricModifiers: ReadonlyArray<Table.GeometricModifiers>;
          decorativeVariation?: string;
          decorativeModifiers?: ReadonlyArray<Table.DecorativeModifiers>;
        }>
  ): Array<string> {
    return YDF_ComponentsCoordinator.getActualRootElementModifierCSS_Classes(Table, relatedState);
  }

}


export namespace Table {

  export type GeometricVariations =
      YDF_Component.GeometricVariations<
        Readonly<{
          regular: "REGULAR";
          small: "SMALL";
        }>
      >;

  export enum GeometricModifiers {
    borderless = "BORDERLESS",
    verticalBordersOnly = "VERTICAL_BORDERS_ONLY",
    horizontalBordersOnly = "HORIZONTAL_BORDERS_ONLY"
  }

  export type DecorativeVariations =
      YDF_Component.DecorativeVariations<
        Readonly<{
          neutralPastelSolid: "NEUTRAL_PASTEL_SOLID";
          modestlyCalmingPastelSolid: "MODESTLY_CALMING_PASTEL_SOLID";
          calmingPastelSolid: "CALMING_PASTEL_SOLID";
          achromaticPastelSolid: "ACHROMATIC_PASTEL_SOLID";
        }>
      >;

  export enum DecorativeModifiers {
    noBackground = "NO_BACKGROUND"
  }

}


export default Table;
