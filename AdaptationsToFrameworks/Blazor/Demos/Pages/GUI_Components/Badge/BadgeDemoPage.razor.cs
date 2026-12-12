namespace Demos.Pages.GUI_Components.Badge;


public partial class BadgeDemoPage : Microsoft.AspNetCore.Components.ComponentBase
{
  
  private record Partials(
    bool minimal,
    bool keysAndValues,
    bool longLabels,
    bool iconsAndKeysAndValues,
    bool iconsAndValues,
    bool pillShapeGeometricModifier,
    bool singleLineGeometricModifier,
    bool bordersDisguisingDecorativeModifier,
    bool noBackgroundDecorativeModifier,
    bool loadingPlaceholder
  );
  
  private Partials partials = null!;
  
  
  private const string THEME_KEY_LABEL_PREFIX = "Badge.StandardThemes.";
  private const string GEOMETRIC_VARIATION_KEY_LABEL_PREFIX = "Badge.StandardGeometricVariations.";
  private const string DECORATIVE_VARIATION_KEY_LABEL_PREFIX = "Badge.StandardDecorativeVariations.";
  
  
  private bool mustRenderGeometricModifiersSection;
  private bool mustRenderDecorativeModifiersSection;
  

  [Microsoft.AspNetCore.Components.Inject]
  private Microsoft.AspNetCore.Components.NavigationManager navigationManager { get; set; } = null!;
  
  [Microsoft.AspNetCore.Components.SupplyParameterFromQuery(Name = "invisible_headings")]
  private bool mustVisuallyHideAllHeadings { get; set; }

  
  private const string textOverflowSafetyTest = "OVERFLOW_TEST-ghghghghghghghghghghghghghghghghghghghghghghghghghghgh";
  private readonly string stringifiedTodayDate = DateTime.Now.ToShortDateString();
  
  
  protected override async Task OnInitializedAsync()
  {
    await base.OnInitializedAsync();

    Uri URI = this.navigationManager.ToAbsoluteUri(this.navigationManager.Uri);
    System.Collections.Specialized.NameValueCollection queryParameters = System.Web.HttpUtility.ParseQueryString(URI.Query);
    
    this.partials = 
        new Partials(
          minimal: queryParameters.Get("minimal") == "true",
          keysAndValues: queryParameters.Get("keys_and_values") == "true",
          longLabels: queryParameters.Get("long_labels") == "true",
          iconsAndKeysAndValues: queryParameters.Get("icons_and_keys_and_values") == "true",
          iconsAndValues: queryParameters.Get("icons_and_values") == "true",
          pillShapeGeometricModifier: queryParameters.Get("pill_shape_geometric_modifier") == "true",
          singleLineGeometricModifier: queryParameters.Get("single_line_geometric_modifier") == "true",
          bordersDisguisingDecorativeModifier: queryParameters.Get("borders_disguising_decorative_modifier") == "true",
          noBackgroundDecorativeModifier: queryParameters.Get("no_background_decorative_modifier") == "true",
          loadingPlaceholder: queryParameters.Get("loading_placeholder") == "true"
        );
    
    this.mustRenderGeometricModifiersSection = 
        this.partials.pillShapeGeometricModifier ||
        this.partials.singleLineGeometricModifier;
    
    this.mustRenderDecorativeModifiersSection =
        this.partials.bordersDisguisingDecorativeModifier ||
        this.partials.noBackgroundDecorativeModifier;

  }

}