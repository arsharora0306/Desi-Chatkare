export interface BrandLinks {
  readonly zomato: string;
  readonly swiggy: string;
  readonly instagram: string;
  readonly whatsapp: string;
  readonly maps: string;
}

export interface BrandAssets {
  readonly circularLogo: "/brand/logo-circular.png";
  readonly wordmark: "/brand/logo-wordmark.png";
  readonly chefMascot: "/brand/chef-mascot.png";
}

export interface BrandData {
  readonly name: string;
  readonly showMascot: boolean;
  readonly taglines: readonly string[];
  readonly address: string;
  readonly phone: string;
  readonly phoneHref: string;
  readonly openingHours: string;
  readonly owners: readonly string[];
  readonly links: BrandLinks;
  readonly assets: BrandAssets;
}

/**
 * Verified asset paths inside `public/brand/`.
 */
export const brandAssets: BrandAssets = {
  circularLogo: "/brand/logo-circular.png",
  wordmark: "/brand/logo-wordmark.png",
  chefMascot: "/brand/chef-mascot.png",
} as const;

export const brandData: BrandData = {
  name: "DESI CHATKARE",
  showMascot: false,
  taglines: [
    "FULL DESI.",
    "FULL CHATKARA.",
    "OYE HOYE!",
    "SWAAD AA GAYA!",
    "CHAKH LO JI!",
    "KI GAL AA?",
    "JITHE SWAAD, OTHE CHATKARE!",
  ],
  address: "Shop No. 13, Jhungian Rd, Janta Nagar, Kharar, Punjab 140301, India",
  phone: "+91 70092 81249",
  phoneHref: "tel:+917009281249",
  openingHours: "11:00 AM – 10:00 PM",
  owners: ["Dikshant Walia", "Himanshu Puri"],
  links: {
    zomato:
      "https://www.zomato.com/chandigarh/desi-chatkare-sunny-enclave-mohali/order?v=o2",
    swiggy:
      "https://www.swiggy.com/city/chandigarh/desi-chatkare-jandpur-road-sector33-45-rest452774?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder",
    instagram: "https://www.instagram.com/desi.chatkare/?hl=en",
    whatsapp:
      "https://wa.me/917009281249?text=Oye%20Hoye!%20I%20would%20like%20to%20order%20from%20Desi%20Chatkare.",
    maps: "https://www.google.com/maps/search/?api=1&query=Shop+No.+13%2C+Jhungian+Rd%2C+Janta+Nagar%2C+Kharar%2C+Punjab+140301%2C+India",
  },
  assets: brandAssets,
} as const;
