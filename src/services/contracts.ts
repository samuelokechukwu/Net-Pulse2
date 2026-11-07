/** Server contracts for future provider-backed purchases. Not connected in v0.1. */
import type {ServiceKind} from "../catalog";
export type PurchaseStatus="created"|"awaiting_payment"|"payment_confirmed"|"fulfilling"|"succeeded"|"failed"|"refund_pending"|"refunded";
export type CatalogItem={id:string;kind:ServiceKind;providerId:string;providerName:string;name:string;priceMinor:number;currency:"NGN";expiresAt:string};
export type CheckoutRequest={catalogItemId:string;recipient:string;idempotencyKey:string};
export type CheckoutResponse={orderId:string;checkoutUrl:string;expiresAt:string};
export type PurchaseReceipt={orderId:string;status:PurchaseStatus;providerReference?:string;updatedAt:string;message?:string};
export interface ServicesBackend {
 listCatalog(kind:ServiceKind):Promise<CatalogItem[]>;
 initiateCheckout(request:CheckoutRequest):Promise<CheckoutResponse>;
 fetchOrder(orderId:string):Promise<PurchaseReceipt>;
}
/** The mobile client MUST NOT finalize orders or report fulfillment independently. */
export const integrationStatus={catalog:"not_connected",checkout:"not_connected",fulfillment:"not_connected"} as const;
