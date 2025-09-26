import '@shopify/ui-extensions/preact';
import {render} from "preact";

export default function() {
  render(<Extension />, document.body)
}

function Extension() {
  // [START custom-banner.settings]
  // Use the merchant-defined settings to retrieve the extension's content
  const {heading: merchantHeading, description, collapsible, tone: merchantTone} = shopify.settings.value;

  // Set defaults for the banner if a merchant didn't configure the banner in the checkout editor
  const tone = merchantTone ?? 'info';
  const heading = merchantHeading ?? 'Custom Banner';
  // [END custom-banner.settings]

  // [START custom-banner.render]
  return (
    <s-banner heading={heading} tone={tone} collapsible={collapsible}>
      {description}
    </s-banner>
  );
  // [END custom-banner.render]
}