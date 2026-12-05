using Demos.GUI_Components.ThemesShowcase;
using YamatoDaiwa.Frontend.GUI_Components.Controls.Buttons.Plain;

namespace Demos.Pages.GUI_Components.Controls.Buttons.Plain;


public partial class ButtonDemoPage : Microsoft.AspNetCore.Components.ComponentBase
{
  
  private const string THEME_KEY_LABEL_PREFIX = "Button.StandardThemes.";
  private const string GEOMETRIC_VARIATION_KEY_LABEL_PREFIX = "Button.StandardGeometricVariations.";
  private const string DECORATIVE_VARIATION_KEY_LABEL_PREFIX = "Button.StandardDecorativeVariations.";

  private record Partials(
    bool minimal,
    bool longLabels,
    bool prependedSVG_Icons,
    bool appendedSVG_Icons,
    bool loneSVG_Icons,
    bool customIcons,
    bool pillShapeGeometricModifier,
    bool squareShapeGeometricModifier,
    bool squareShapeUnlessOverflowedGeometricModifier,
    bool singleLineGeometricModifier,
    bool noLeftBorderAndRoundingsGeometricModifier,
    bool noRightBorderAndRoundingsGeometricModifier,
    bool noTopBorderAndRoundingsGeometricModifier,
    bool noBottomBorderAndRoundingsGeometricModifier,
    bool noRoundingsGeometricModifier,
    bool horizontallyShrinkableGeometricModifier,
    bool bordersDisguisingDecorativeModifier,
    bool noBackgroundDecorativeModifier,
    bool noBackgroundInDefaultStateDecorativeModifier,
    bool loadingPlaceholder
  );

  [Microsoft.AspNetCore.Components.Inject]
  private Microsoft.AspNetCore.Components.NavigationManager navigationManager { get; set; } = null!;

  private Partials partials = null!;

  private const string textOverflowSafetyTest = "OVERFLOW_TEST-ghghghghghghghghghghghghghghghghghghghghghghghghghghgh";

  protected override void OnInitialized()
  {
    base.OnInitialized();

    Uri URI = this.navigationManager.ToAbsoluteUri(this.navigationManager.Uri);
    System.Collections.Specialized.NameValueCollection queryParameters = System.Web.HttpUtility.ParseQueryString(URI.Query);
    bool hasPartialQueryParameter =
        queryParameters.Get("minimal") is not null ||
        queryParameters.Get("long_labels") is not null ||
        queryParameters.Get("prepended_svg_icons") is not null ||
        queryParameters.Get("appended_svg_icons") is not null ||
        queryParameters.Get("lone_svg_icons") is not null ||
        queryParameters.Get("custom_icons") is not null ||
        queryParameters.Get("pill_shape_geometric_modifier") is not null ||
        queryParameters.Get("square_shape_geometric_modifier") is not null ||
        queryParameters.Get("square_shape_unless_overflowed_geometric_modifier") is not null ||
        queryParameters.Get("single_line_geometric_modifier") is not null ||
        queryParameters.Get("no_left_border_and_roundings_geometric_modifier") is not null ||
        queryParameters.Get("no_right_border_and_roundings_geometric_modifier") is not null ||
        queryParameters.Get("no_top_border_and_roundings_geometric_modifier") is not null ||
        queryParameters.Get("no_bottom_border_and_roundings_geometric_modifier") is not null ||
        queryParameters.Get("no_roundings_geometric_modifier") is not null ||
        queryParameters.Get("horizontally_shrinkable_geometric_modifier") is not null ||
        queryParameters.Get("borders_disguising_decorative_modifier") is not null ||
        queryParameters.Get("no_background_decorative_modifier") is not null ||
        queryParameters.Get("no_background_in_default_state_decorative_modifier") is not null ||
        queryParameters.Get("loading_placeholder") is not null;

    this.partials = new Partials(
      minimal: !hasPartialQueryParameter || queryParameters.Get("minimal") == "true",
      longLabels: !hasPartialQueryParameter || queryParameters.Get("long_labels") == "true",
      prependedSVG_Icons: !hasPartialQueryParameter || queryParameters.Get("prepended_svg_icons") == "true",
      appendedSVG_Icons: !hasPartialQueryParameter || queryParameters.Get("appended_svg_icons") == "true",
      loneSVG_Icons: !hasPartialQueryParameter || queryParameters.Get("lone_svg_icons") == "true",
      customIcons: !hasPartialQueryParameter || queryParameters.Get("custom_icons") == "true",
      pillShapeGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("pill_shape_geometric_modifier") == "true",
      squareShapeGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("square_shape_geometric_modifier") == "true",
      squareShapeUnlessOverflowedGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("square_shape_unless_overflowed_geometric_modifier") == "true",
      singleLineGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("single_line_geometric_modifier") == "true",
      noLeftBorderAndRoundingsGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("no_left_border_and_roundings_geometric_modifier") == "true",
      noRightBorderAndRoundingsGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("no_right_border_and_roundings_geometric_modifier") == "true",
      noTopBorderAndRoundingsGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("no_top_border_and_roundings_geometric_modifier") == "true",
      noBottomBorderAndRoundingsGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("no_bottom_border_and_roundings_geometric_modifier") == "true",
      noRoundingsGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("no_roundings_geometric_modifier") == "true",
      horizontallyShrinkableGeometricModifier: !hasPartialQueryParameter || queryParameters.Get("horizontally_shrinkable_geometric_modifier") == "true",
      bordersDisguisingDecorativeModifier: !hasPartialQueryParameter || queryParameters.Get("borders_disguising_decorative_modifier") == "true",
      noBackgroundDecorativeModifier: !hasPartialQueryParameter || queryParameters.Get("no_background_decorative_modifier") == "true",
      noBackgroundInDefaultStateDecorativeModifier: !hasPartialQueryParameter || queryParameters.Get("no_background_in_default_state_decorative_modifier") == "true",
      loadingPlaceholder: !hasPartialQueryParameter || queryParameters.Get("loading_placeholder") == "true"
    );
  }

  private readonly Func<ThemesShowcase.ComponentSlotData, bool> mustSkipDecorativeVariation = 
    (ThemesShowcase.ComponentSlotData slotData) =>
        (
          slotData.decorativeVariationValue.ToString() == nameof(Button.StandardDecorativeVariations.linkLike) &&
            slotData.geometricVariationValue.ToString() != nameof(Button.StandardGeometricVariations.linkLike)
        ) ||
        (
          slotData.decorativeVariationValue.ToString() != nameof(Button.StandardDecorativeVariations.linkLike) &&
            slotData.geometricVariationValue.ToString() == nameof(Button.StandardGeometricVariations.linkLike)
        );

}
