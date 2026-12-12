using Demos.GUI_Components.ThemesShowcase;
using YamatoDaiwa.Frontend.GUI_Components.Controls.Buttons.Plain;

namespace Demos.Pages.GUI_Components.Controls.Buttons.Plain;


public partial class ButtonDemoPage : Microsoft.AspNetCore.Components.ComponentBase
{
  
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

  private Partials partials = null!;
  
  
  private const string THEME_KEY_LABEL_PREFIX = "Button.StandardThemes.";
  private const string GEOMETRIC_VARIATION_KEY_LABEL_PREFIX = "Button.StandardGeometricVariations.";
  private const string DECORATIVE_VARIATION_KEY_LABEL_PREFIX = "Button.StandardDecorativeVariations.";

  
  private bool mustRenderGeometricModifiersSection;
  private bool mustRenderDecorativeModifiersSection;
  
  
  [Microsoft.AspNetCore.Components.Inject]
  private Microsoft.AspNetCore.Components.NavigationManager navigationManager { get; set; } = null!;
  
  [Microsoft.AspNetCore.Components.SupplyParameterFromQuery(Name = "invisible_headings")]
  private bool mustVisuallyHideAllHeadings { get; set; }
  
  
  private const string textOverflowSafetyTest = "OVERFLOW_TEST-ghghghghghghghghghghghghghghghghghghghghghghghghghghgh";

  protected override void OnInitialized()
  {
    
    base.OnInitialized();

    Uri URI = this.navigationManager.ToAbsoluteUri(this.navigationManager.Uri);
    System.Collections.Specialized.NameValueCollection queryParameters = System.Web.HttpUtility.ParseQueryString(URI.Query);

    this.partials = 
        new Partials(
          minimal: queryParameters.Get("minimal") == "true",
          longLabels: queryParameters.Get("long_labels") == "true",
          prependedSVG_Icons: queryParameters.Get("prepended_svg_icons") == "true",
          appendedSVG_Icons: queryParameters.Get("appended_svg_icons") == "true",
          loneSVG_Icons: queryParameters.Get("lone_svg_icons") == "true",
          customIcons: queryParameters.Get("custom_icons") == "true",
          pillShapeGeometricModifier: queryParameters.Get("pill_shape_geometric_modifier") == "true",
          squareShapeGeometricModifier: queryParameters.Get("square_shape_geometric_modifier") == "true",
          squareShapeUnlessOverflowedGeometricModifier: queryParameters.Get("square_shape_unless_overflowed_geometric_modifier") == "true",
          singleLineGeometricModifier: queryParameters.Get("single_line_geometric_modifier") == "true",
          noLeftBorderAndRoundingsGeometricModifier: queryParameters.Get("no_left_border_and_roundings_geometric_modifier") == "true",
          noRightBorderAndRoundingsGeometricModifier: queryParameters.Get("no_right_border_and_roundings_geometric_modifier") == "true",
          noTopBorderAndRoundingsGeometricModifier: queryParameters.Get("no_top_border_and_roundings_geometric_modifier") == "true",
          noBottomBorderAndRoundingsGeometricModifier: queryParameters.Get("no_bottom_border_and_roundings_geometric_modifier") == "true",
          noRoundingsGeometricModifier: queryParameters.Get("no_roundings_geometric_modifier") == "true",
          horizontallyShrinkableGeometricModifier: queryParameters.Get("horizontally_shrinkable_geometric_modifier") == "true",
          bordersDisguisingDecorativeModifier: queryParameters.Get("borders_disguising_decorative_modifier") == "true",
          noBackgroundDecorativeModifier: queryParameters.Get("no_background_decorative_modifier") == "true",
          noBackgroundInDefaultStateDecorativeModifier: queryParameters.Get("no_background_in_default_state_decorative_modifier") == "true",
          loadingPlaceholder: queryParameters.Get("loading_placeholder") == "true"
        );
    
    this.mustRenderGeometricModifiersSection =
        this.partials.pillShapeGeometricModifier ||
        this.partials.squareShapeGeometricModifier ||
        this.partials.squareShapeUnlessOverflowedGeometricModifier ||
        this.partials.singleLineGeometricModifier ||
        this.partials.noLeftBorderAndRoundingsGeometricModifier ||
        this.partials.noRightBorderAndRoundingsGeometricModifier ||
        this.partials.noTopBorderAndRoundingsGeometricModifier ||
        this.partials.noBottomBorderAndRoundingsGeometricModifier ||
        this.partials.noRoundingsGeometricModifier ||
        this.partials.horizontallyShrinkableGeometricModifier;
    
    this.mustRenderDecorativeModifiersSection = 
        this.partials.bordersDisguisingDecorativeModifier ||
        this.partials.noBackgroundDecorativeModifier ||
        this.partials.noBackgroundInDefaultStateDecorativeModifier;
    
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