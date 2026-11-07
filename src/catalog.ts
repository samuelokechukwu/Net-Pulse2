export type ServiceKind = "data" | "airtime" | "cable" | "electricity" | "water";
export type Offer = {id:string;kind:ServiceKind;provider:string;name:string;price:number;description:string};
export const categories:{kind:ServiceKind;label:string;symbol:string;description:string}[]=[
 {kind:"data",label:"Buy Data",symbol:"◈",description:"Mobile internet bundles"},
 {kind:"airtime",label:"Airtime",symbol:"☎",description:"Top up phone credit"},
 {kind:"cable",label:"Cable TV",symbol:"▣",description:"TV subscriptions"},
 {kind:"electricity",label:"Electricity",symbol:"ϟ",description:"Electricity token payments"},
 {kind:"water",label:"Water Bills",symbol:"◉",description:"Utility bill payments"},
];
/**
 * Listing requires live catalog sync from a contracted supplier.
 * No unverified price or plan is offered for sale.
 */
export const offers:Offer[]=[];
export const supportedNetworks=["MTN","Airtel","Glo","9mobile"];
export const supportedCableProviders=["DStv","GOtv","StarTimes"];
export const paymentsEnabled=false;
