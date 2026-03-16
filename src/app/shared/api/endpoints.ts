export const STATE_API_BASE_URL = "https://api.countrystatecity.in/v1/";
export const STATE_API_KEY =
  "QzFMYlZtSmRMMVBRcGx4Mm12V2VqSTBXTEVKZFFpbkpTamdocndHaQ==";

export const getStatesByCountry = (countryId: string) =>
  STATE_API_BASE_URL + `countries/${countryId}/states`;

export const DEV_DOMAIN = "http://13.234.149.108";
export const BASE_URL_LOCAL = "http://localhost:9092";
export const BASE_URL_DEV = DEV_DOMAIN + "/ismsapi";
