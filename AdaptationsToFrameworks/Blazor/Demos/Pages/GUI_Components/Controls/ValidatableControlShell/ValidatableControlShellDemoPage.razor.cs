using Microsoft.JSInterop;


namespace Demos.Pages.GUI_Components.Controls.ValidatableControlShell;


public partial class ValidatableControlShellDemoPage : Microsoft.AspNetCore.Components.ComponentBase
{
  
  private record Partials(
    bool minimal,
    bool labels,
    bool guidances,
    bool labelsAndGuidances,
    bool requirementBadges,
    bool validationErrorsMessages,
    bool asynchronousValidationsStatuses,
    bool loadingPlaceholder
  );

  private Partials partials = null!;
  
  
  private const string THEME_KEY_LABEL_PREFIX = "ValidatableControlShell__YDF.Themes.";
  private const string GEOMETRIC_VARIATION_KEY_LABEL_PREFIX = "ValidatableControlShell__YDF.GeometricVariations.";
  private const string DECORATIVE_VARIATION_KEY_LABEL_PREFIX = "ValidatableControlShell__YDF.DecorativeVariations.";
  
  
  [Microsoft.AspNetCore.Components.Inject]
  private Microsoft.AspNetCore.Components.NavigationManager navigationManager { get; set; } = null!;

  [Microsoft.AspNetCore.Components.SupplyParameterFromQuery(Name = "invisible_headings")]
  private bool mustVisuallyHideAllHeadings { get; set; }
  

  private static readonly YamatoDaiwa.Frontend.GUI_Components.Controls.Validation.InputtedValueValidation.AsynchronousChecks.Status
    asynchronousChecksCheckStatus = new YamatoDaiwa.Frontend.GUI_Components.Controls.Validation.InputtedValueValidation.AsynchronousChecks.Status(
      new Dictionary<string, YamatoDaiwa.Frontend.GUI_Components.Controls.Validation.InputtedValueValidation.AsynchronousCheck.Status>
      {
        {
          "Check 1",
          new YamatoDaiwa.Frontend.GUI_Components.Controls.Validation.InputtedValueValidation.AsynchronousCheck.Status
          {
            IsPending = true,
            HasValidValueBeenConfirmed = false,
            HasInvalidValueBeenConfirmed = false,
            HasErrorOccurred = false,
            Message = "Checking of the inputted user name for the availability ..."
          }
        },
        {
          "Check 2",
          new YamatoDaiwa.Frontend.GUI_Components.Controls.Validation.InputtedValueValidation.AsynchronousCheck.Status
          {
            IsPending = false,
            HasValidValueBeenConfirmed = true,
            HasInvalidValueBeenConfirmed = false,
            HasErrorOccurred = false,
            Message = "The user name is available"
          }
        },
        {
          "Check 3",
          new YamatoDaiwa.Frontend.GUI_Components.Controls.Validation.InputtedValueValidation.AsynchronousCheck.Status
          {
            IsPending = false,
            HasValidValueBeenConfirmed = false,
            HasInvalidValueBeenConfirmed = true,
            HasErrorOccurred = false,
            Message = 
                "Sorry, but inputted user name including profanity. " +
                "Please select another user name without swearing."
          }
        },
        {
          "Check 4",
          new YamatoDaiwa.Frontend.GUI_Components.Controls.Validation.InputtedValueValidation.AsynchronousCheck.Status
          {
            IsPending = false,
            HasValidValueBeenConfirmed = false,
            HasInvalidValueBeenConfirmed = false,
            HasErrorOccurred = true,
            Message = 
                "The malfunction has occurred during the checking of the user name for the availability. " +
                "If the internet connection has been lost, would you please to input the user name once again when the " +
                  "internet connection will recover?" +
                "If the internet connection is fine, we are sorry, but it is the system failure. " +
                "Could you please to notify the customers support?"
          }
        }
      }
    );
  

  protected override void OnInitialized()
  {
    
    base.OnInitialized();

    Uri URI = this.navigationManager.ToAbsoluteUri(this.navigationManager.Uri);
    System.Collections.Specialized.NameValueCollection queryParameters = System.Web.HttpUtility.ParseQueryString(URI.Query);
    
    this.partials =
        new Partials(
          minimal: queryParameters.Get("minimal") == "true",
          labels: queryParameters.Get("labels") == "true",
          guidances: queryParameters.Get("guidances") == "true",
          labelsAndGuidances: queryParameters.Get("labels_and_guidances") == "true",
          requirementBadges: queryParameters.Get("requirement_badges") == "true",
          validationErrorsMessages: queryParameters.Get("validation_errors_messages") == "true",
          asynchronousValidationsStatuses: queryParameters.Get("asynchronous_validations_statuses") == "true",
          loadingPlaceholder: queryParameters.Get("loading_placeholder") == "true"
        );
    
  }

}