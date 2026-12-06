import { Capacitor } from '@capacitor/core';

export type PurchasePlan = 'monthly' | 'yearly';
export type PurchaseOption = { plan: PurchasePlan; packageIdentifier: string; productIdentifier: string; title: string; price: string };
export type PurchasesAvailability = { available: boolean; platform: string; reason?: string; options?: PurchaseOption[] };

type RevenueCatModule = typeof import('@revenuecat/purchases-capacitor');
let revenueCat: RevenueCatModule | null = null;
let configuredUserId: string | null = null;

const apiKey = import.meta.env.VITE_REVENUECAT_IOS_API_KEY || '';
const productIds: Record<PurchasePlan, string> = {
  monthly: import.meta.env.VITE_REVENUECAT_MONTHLY_PRODUCT_ID || '',
  yearly: import.meta.env.VITE_REVENUECAT_YEARLY_PRODUCT_ID || '',
};
const entitlementId = import.meta.env.VITE_REVENUECAT_ENTITLEMENT_ID || 'pro';

function nativeIOS(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'ios';
}

async function getSDK(): Promise<RevenueCatModule> {
  if (!nativeIOS()) throw new Error('Purchases are available only in the iOS app.');
  if (!apiKey) throw new Error('RevenueCat iOS public API key is not configured.');
  if (!revenueCat) revenueCat = await import('@revenuecat/purchases-capacitor');
  return revenueCat;
}

export async function configurePurchases(userId: string): Promise<PurchasesAvailability> {
  const platform = Capacitor.getPlatform();
  if (!nativeIOS()) return { available: false, platform, reason: 'native_ios_required' };
  if (!apiKey) return { available: false, platform, reason: 'missing_api_key' };
  if (!userId) return { available: false, platform, reason: 'authentication_required' };
  const sdk = await getSDK();
  if (!configuredUserId) {
    await sdk.Purchases.configure({ apiKey, appUserID: userId });
    configuredUserId = userId;
  } else if (configuredUserId !== userId) {
    await sdk.Purchases.logIn({ appUserID: userId });
    configuredUserId = userId;
  }
  return { available: true, platform };
}

export async function loadPurchaseOptions(userId: string): Promise<PurchasesAvailability> {
  const configured = await configurePurchases(userId);
  if (!configured.available) return configured;
  const sdk = await getSDK();
  const offerings = await sdk.Purchases.getOfferings();
  const availablePackages = offerings.current?.availablePackages || [];
  const options = (['monthly', 'yearly'] as PurchasePlan[]).flatMap(plan => {
    const expectedId = productIds[plan];
    if (!expectedId) return [];
    const match = availablePackages.find(item => item.product.identifier === expectedId || item.identifier === expectedId);
    if (!match) return [];
    return [{
      plan,
      packageIdentifier: match.identifier,
      productIdentifier: match.product.identifier,
      title: match.product.title || (plan === 'monthly' ? 'Monthly Pro' : 'Yearly Pro'),
      price: match.product.priceString || '',
    }];
  });
  return { available: options.length > 0, platform: configured.platform, reason: options.length ? undefined : 'products_not_configured', options };
}

export async function purchasePlan(userId: string, plan: PurchasePlan): Promise<{ customerInfo: unknown; productIdentifier: string }> {
  const configured = await configurePurchases(userId);
  if (!configured.available) throw new Error(configured.reason || 'Purchases are not available.');
  const sdk = await getSDK();
  const offerings = await sdk.Purchases.getOfferings();
  const expectedId = productIds[plan];
  if (!expectedId) throw new Error(`The ${plan} RevenueCat product ID is not configured.`);
  const match = (offerings.current?.availablePackages || []).find(item => item.product.identifier === expectedId || item.identifier === expectedId);
  if (!match) throw new Error(`The ${plan} product is not available in the current RevenueCat offering.`);
  const result = await sdk.Purchases.purchasePackage({ aPackage: match });
  return { customerInfo: result.customerInfo, productIdentifier: result.productIdentifier };
}

export async function restorePurchases(userId: string): Promise<{ customerInfo: unknown }> {
  const configured = await configurePurchases(userId);
  if (!configured.available) throw new Error(configured.reason || 'Restore Purchases is available in the iOS app only.');
  const sdk = await getSDK();
  const result = await sdk.Purchases.restorePurchases();
  return { customerInfo: result.customerInfo };
}

export function hasActiveProEntitlement(customerInfo: any): boolean {
  return Boolean(customerInfo?.entitlements?.active?.[entitlementId]);
}

export function getConfiguredProductIds(): Record<PurchasePlan, string> {
  return { ...productIds };
}
