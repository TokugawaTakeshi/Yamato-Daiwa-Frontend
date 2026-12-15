using Microsoft.AspNetCore.Components;
using Microsoft.AspNetCore.Components.Rendering;


namespace YamatoDaiwa.Frontend.Helpers;


public class DynamicTag : ComponentBase
{
 
  [Microsoft.AspNetCore.Components.Parameter]
  [Microsoft.AspNetCore.Components.EditorRequired]
  public required string standardName { get; set; }

  [Microsoft.AspNetCore.Components.Parameter(CaptureUnmatchedValues = true)]
  public Dictionary<string, object>? attributes { get; set; }

  [Microsoft.AspNetCore.Components.Parameter]
  public RenderFragment? childContent { get; set; }

  
  protected override void BuildRenderTree(RenderTreeBuilder builder)
  {

    if (string.IsNullOrWhiteSpace(this.standardName))
    {
      throw new ArgumentNullException(nameof(this.standardName));
    }

    
    builder.OpenElement(0, this.standardName);

    if (this.attributes?.Any() == true)
    {
      builder.AddMultipleAttributes(1, this.attributes);
    }

    if (this.childContent != null)
    {
      builder.AddContent(2, this.childContent);
    }
      
    
    builder.CloseElement();
    
  }
  
}
