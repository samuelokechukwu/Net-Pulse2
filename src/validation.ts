import type {ServiceKind} from "./catalog";
export function validatePurchase(kind:ServiceKind,recipient:string,provider:string):string|null {
 if(!provider.trim())return "Select your service provider.";
 if(!recipient.trim())return "Enter an account or phone number.";
 if(kind==="data"||kind==="airtime"){
  if(!/^0[789][01]\d{8}$/.test(recipient.trim()))return "Enter a valid 11-digit Nigerian mobile number.";
 }else if(!/^[A-Za-z0-9-]{5,24}$/.test(recipient.trim())){
  return "Enter a valid customer, decoder, or meter number (5–24 characters).";
 }
 return null;
}
