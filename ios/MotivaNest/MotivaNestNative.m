#import <React/RCTBridgeModule.h>
#import <UIKit/UIKit.h>

@interface MotivaNestNative : NSObject <RCTBridgeModule>
@end

@implementation MotivaNestNative

RCT_EXPORT_MODULE(MotivaNestNative)

RCT_REMAP_METHOD(
  copyText,
  copyText:(NSString *)text
  resolver:(RCTPromiseResolveBlock)resolve
  rejecter:(RCTPromiseRejectBlock)reject
)
{
  [UIPasteboard generalPasteboard].string = text;
  resolve(@YES);
}

RCT_REMAP_METHOD(
  loadAppearance,
  loadAppearanceWithResolver:(RCTPromiseResolveBlock)resolve
  rejecter:(RCTPromiseRejectBlock)reject
)
{
  NSUserDefaults *preferences = [NSUserDefaults standardUserDefaults];
  NSString *theme = [preferences stringForKey:@"motivanest.theme"];
  NSString *fontSize = [preferences stringForKey:@"motivanest.fontSize"];
  NSDictionary *legacyFontSizes = @{ @"small": @"90", @"default": @"100", @"large": @"120" };
  NSString *legacyFontSize = fontSize ? legacyFontSizes[fontSize] : nil;
  fontSize = legacyFontSize ?: fontSize;
  if (![theme isEqualToString:@"dark"]) {
    theme = @"light";
  }
  NSInteger parsedFontSize = [fontSize integerValue];
  if (parsedFontSize < 80 || parsedFontSize > 160 || parsedFontSize % 5 != 0) {
    fontSize = @"100";
  }
  id compactCardsValue = [preferences objectForKey:@"motivanest.compactCards"];
  id showDailyTipValue = [preferences objectForKey:@"motivanest.showDailyTip"];
  BOOL compactCards = compactCardsValue ? [compactCardsValue boolValue] : NO;
  BOOL showDailyTip = showDailyTipValue ? [showDailyTipValue boolValue] : YES;
  resolve(@{
    @"theme": theme,
    @"fontSize": fontSize,
    @"compactCards": @(compactCards),
    @"showDailyTip": @(showDailyTip)
  });
}

RCT_REMAP_METHOD(
  saveAppearance,
  saveAppearance:(NSString *)theme
  fontSize:(NSString *)fontSize
  compactCards:(BOOL)compactCards
  showDailyTip:(BOOL)showDailyTip
  resolver:(RCTPromiseResolveBlock)resolve
  rejecter:(RCTPromiseRejectBlock)reject
)
{
  NSInteger parsedFontSize = [fontSize integerValue];
  if (![@[@"light", @"dark"] containsObject:theme] ||
      parsedFontSize < 80 || parsedFontSize > 160 || parsedFontSize % 5 != 0 ||
      ![fontSize isEqualToString:[NSString stringWithFormat:@"%ld", (long)parsedFontSize]]) {
    reject(@"INVALID_APPEARANCE", @"The selected appearance setting is invalid.", nil);
    return;
  }
  NSUserDefaults *preferences = [NSUserDefaults standardUserDefaults];
  [preferences setObject:theme forKey:@"motivanest.theme"];
  [preferences setObject:[NSString stringWithFormat:@"%ld", (long)parsedFontSize]
                  forKey:@"motivanest.fontSize"];
  [preferences setBool:compactCards forKey:@"motivanest.compactCards"];
  [preferences setBool:showDailyTip forKey:@"motivanest.showDailyTip"];
  resolve(@YES);
}

@end
