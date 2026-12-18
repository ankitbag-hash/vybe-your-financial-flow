const CATS = [ {
 id: "flights",
 name: "Flights",
 g: "Travel",
 hint: "Tickets you could book on a bank portal"
}, {
 id: "hotels",
 name: "Hotels",
 g: "Travel",
 hint: "Stays you could book on a bank portal"
}, {
 id: "rail",
 name: "Train tickets and rail",
 g: "Travel",
 fallback: "offline",
 hint: "IRCTC and other rail sites"
}, {
 id: "intl",
 name: "Spends abroad",
 g: "Travel",
 hint: "Foreign-currency card spends"
}, {
 id: "amazon",
 name: "Amazon",
 g: "Shopping"
}, {
 id: "flipkart",
 name: "Flipkart and Myntra",
 g: "Shopping"
}, {
 id: "online",
 name: "Other online brands",
 g: "Shopping",
 hint: "Tata CLiQ, Nykaa, brand sites"
}, {
 id: "electronics",
 name: "Electronics, big-ticket",
 g: "Shopping",
 hint: "Croma, Apple, appliances. One big buy a year: enter a twelfth of it"
}, {
 id: "samsung",
 name: "Samsung eStore / Shop App",
 g: "Shopping",
 hint: "Samsung direct online purchase only; not Amazon/Flipkart"
}, {
 id: "samsungStore",
 name: "Samsung eligible physical store",
 g: "Shopping",
 hint: "Participating terminal only; keep the POS slip/invoice for cashback follow-up"
}, {
 id: "jewel",
 name: "Jewellery and gold",
 g: "Shopping",
 hint: "Tanishq, Kalyan and other jewellers"
}, {
 id: "swiggy",
 name: "Swiggy, Instamart, Dineout",
 g: "Food"
}, {
 id: "zomato",
 name: "Zomato, Blinkit, Zepto",
 g: "Food"
}, {
 id: "dining",
 name: "Restaurants, dine-in",
 g: "Food"
}, {
 id: "grocery",
 name: "Supermarkets, BigBasket",
 g: "Food"
}, {
 id: "utilities",
 name: "Electricity, water, gas",
 g: "Bills"
}, {
 id: "telecom",
 name: "Mobile, broadband, DTH",
 g: "Bills"
}, {
 id: "insurance",
 name: "Insurance premiums",
 g: "Bills",
 hint: "Premiums for the year"
}, {
 id: "ppInsurance",
 name: "Insurance paid in PhonePe app",
 g: "Bills",
 hint: "Only if the statement shows PhonePe app as the payment route"
}, {
 id: "ppUtilities",
 name: "Utilities paid in PhonePe app",
 g: "Bills",
 hint: "Only eligible bill payments made inside PhonePe"
}, {
 id: "education",
 name: "Education fees",
 g: "Bills",
 hint: "Fees for the year"
}, {
 id: "rent",
 name: "Rent",
 g: "Bills",
 hint: "Paid through a rent platform"
}, {
 id: "fuel",
 name: "Fuel",
 g: "Everyday"
}, {
 id: "upi",
 name: "UPI scan and pay",
 g: "Everyday",
 hint: "Merchant QR payments"
}, {
 id: "phonepe",
 name: "Other eligible PhonePe app spends",
 g: "Everyday",
 hint: "PhonePe app payment route only; do not put generic RuPay UPI or non-app spends here"
}, {
 id: "offline",
 name: "Other shops and services",
 g: "Everyday",
 hint: "Shops, services, card machines"
}, {
 id: "govt",
 name: "GST and tax",
 g: "Everyday",
 hint: "Matters only with a business card"
}, {
 id: "medical",
 name: "Medical and pharmacy",
 g: "Everyday",
 fallback: "offline",
 hint: "Estimate only; issuer rules and medical merchant classification can differ"
}, {
 id: "transport",
 name: "Local rides and public transport",
 g: "Everyday",
 fallback: "offline",
 hint: "Taxi and transit are separate from flights and fuel; merchant coding can differ"
}, {
 id: "subscriptions",
 name: "Subscriptions and digital services",
 g: "Shopping",
 fallback: "online",
 hint: "Some recurring, app-store and foreign-processed charges may be excluded"
}, {
 id: "business",
 name: "Business purchases and supplies",
 g: "Business",
 fallback: "offline",
 hint: "Generic eligible-retail estimate; GST/tax, advertising and platform payments are separate"
}, {
 id: "car",
 name: "Car purchase",
 g: "Shopping",
 fallback: "offline",
 hint: "Dealers often take cards only for part of the price or add a 1–2% fee; some cards cap or exclude auto dealers"
}, {
 id: "otherbig",
 name: "Large offline purchase",
 g: "Shopping",
 fallback: "offline",
 hint: "Electronics, furniture or other high-ticket POS; EMI and merchant category matter"
} ], GROUPS = [ "Travel", "Shopping", "Food", "Bills", "Everyday", "Business" ], PRESETS = {
 genz: {
  short: "Gen-Z · ₹28k",
  label: "Gen-Z first job, about ₹28k a month",
  s: {
   flights: 400,
   hotels: 400,
   intl: 0,
   amazon: 4200,
   flipkart: 0,
   online: 2200,
   electronics: 0,
   samsung: 0,
   samsungStore: 0,
   swiggy: 3e3,
   zomato: 2e3,
   dining: 2800,
   grocery: 1500,
   utilities: 500,
   telecom: 300,
   insurance: 0,
   ppInsurance: 0,
   ppUtilities: 0,
   education: 0,
   fuel: 800,
   upi: 8500,
   phonepe: 0,
   offline: 1400,
   govt: 0,
   medical: 0
  }
 },
 young: {
  short: "Young pro · ₹85k",
  label: "Young professional, about ₹85k a month",
  // audit 13 Dec (#9): travel was 26% of this profile; now about 8%, closer to a young earner. Total stays ₹85k.
  s: {
   flights: 4e3,
   hotels: 2500,
   intl: 0,
   amazon: 9e3,
   flipkart: 4e3,
   online: 4e3,
   electronics: 2e3,
   samsung: 0,
   samsungStore: 0,
   swiggy: 5e3,
   zomato: 4e3,
   dining: 8e3,
   grocery: 9e3,
   utilities: 4e3,
   telecom: 1e3,
   insurance: 2500,
   ppInsurance: 0,
   ppUtilities: 0,
   education: 0,
   fuel: 4500,
   upi: 6e3,
   phonepe: 0,
   offline: 15500,
   govt: 0,
   medical: 0
  }
 },
 senior: {
  short: "Retired · ₹75k",
  label: "Retired couple, about ₹75k a month",
  s: {
   flights: 7500,
   hotels: 4500,
   intl: 0,
   amazon: 4e3,
   flipkart: 2e3,
   online: 0,
   electronics: 0,
   samsung: 0,
   samsungStore: 0,
   swiggy: 0,
   zomato: 0,
   dining: 0,
   grocery: 15e3,
   utilities: 9e3,
   telecom: 2e3,
   insurance: 12e3,
   ppInsurance: 0,
   ppUtilities: 0,
   education: 0,
   fuel: 0,
   upi: 6e3,
   phonepe: 0,
   offline: 7e3,
   govt: 0,
   medical: 6e3
  }
 },
 pro: {
  short: "Senior pro · ₹1.9L",
  label: "Senior professional, about ₹1.9L a month",
  s: {
   flights: 2e4,
   hotels: 25e3,
   intl: 15e3,
   amazon: 12e3,
   flipkart: 6e3,
   online: 6e3,
   electronics: 8e3,
   samsung: 0,
   samsungStore: 0,
   swiggy: 8e3,
   zomato: 4e3,
   dining: 1e4,
   grocery: 12e3,
   utilities: 7e3,
   telecom: 2500,
   insurance: 12e3,
   ppInsurance: 0,
   ppUtilities: 0,
   education: 0,
   fuel: 8e3,
   upi: 12e3,
   phonepe: 0,
   offline: 25e3,
   govt: 0
  }
 },
 trav: {
  short: "Traveller · ₹3L",
  label: "Frequent traveller, about ₹3L a month",
  s: {
   flights: 6e4,
   hotels: 7e4,
   intl: 45e3,
   amazon: 1e4,
   flipkart: 5e3,
   online: 8e3,
   electronics: 6e3,
   samsung: 0,
   samsungStore: 0,
   swiggy: 6e3,
   zomato: 3e3,
   dining: 18e3,
   grocery: 8e3,
   utilities: 6e3,
   telecom: 2500,
   insurance: 1e4,
   ppInsurance: 0,
   ppUtilities: 0,
   education: 0,
   fuel: 6e3,
   upi: 8e3,
   phonepe: 0,
   offline: 3e4,
   govt: 0
  }
 },
 fam: {
  short: "Family · ₹2.3L",
  label: "Family household, about ₹2.3L a month",
  s: {
   flights: 15e3,
   hotels: 12e3,
   intl: 5e3,
   amazon: 18e3,
   flipkart: 1e4,
   online: 8e3,
   electronics: 1e4,
   samsung: 0,
   samsungStore: 0,
   swiggy: 1e4,
   zomato: 6e3,
   dining: 8e3,
   grocery: 25e3,
   utilities: 12e3,
   telecom: 3500,
   insurance: 2e4,
   ppInsurance: 0,
   ppUtilities: 0,
   education: 25e3,
   fuel: 12e3,
   upi: 15e3,
   phonepe: 0,
   offline: 2e4,
   govt: 0
  }
 },
 biz: {
  short: "Business · ₹2.8L",
  label: "Business owner, about ₹2.8L a month",
  s: {
   flights: 3e4,
   hotels: 3e4,
   intl: 15e3,
   amazon: 1e4,
   flipkart: 5e3,
   online: 5e3,
   electronics: 15e3,
   samsung: 0,
   samsungStore: 0,
   swiggy: 6e3,
   zomato: 3e3,
   dining: 15e3,
   grocery: 1e4,
   utilities: 1e4,
   telecom: 5e3,
   insurance: 15e3,
   ppInsurance: 0,
   ppUtilities: 0,
   education: 0,
   fuel: 1e4,
   upi: 1e4,
   phonepe: 0,
   offline: 3e4,
   govt: 6e4
  }
 }
};

for (const e of Object.values(PRESETS)) for (const a of CATS) null == e.s[a.id] && (e.s[a.id] = 0);

const CUR = {
 kfMiles: {
  label: "KrisFlyer miles",
  who: "KrisFlyer SBI Card",
  simple: 1,
  savvy: 1.6,
  max: 1.8,
  how: "Estimate: Singapore Airlines and Star Alliance award flights. Miles land directly in KrisFlyer and expire 3 years after they are credited"
 },
 amexPR: {
  label: "Amex Platinum Reserve points",
  who: "Amex Platinum Reserve",
  simple: .58,
  savvy: .8,
  max: .8,
  how: "₹0.58 on the 24 Karat Gold Collection Taj voucher, as for MRCC. From 15 Nov 2026 these points stay on this card. 2:1 to airlines for business class (potential)"
 },

 rblFuel: {
  label: "IndianOil Fuel Points",
  who: "RBL IndianOil XTRA",
  simple: .5,
  savvy: .5,
  max: .5,
  how: "1 point = ₹0.50 when redeemed for fuel at an eligible IndianOil station; restricted value, not cash."
 },
 bpcl: {
  label: "BPCL Reward Points",
  who: "SBI BPCL Octane, BPCL SBI",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "4 points = ₹1 of eligible BPCL fuel redemption. The surcharge waiver is a separate benefit."
 },
 axisFuel: {
  label: "IndianOil EDGE Miles",
  who: "Axis IndianOil Premium",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "1 EDGE Mile = ₹1; accelerated earning depends on a registered IndianOil terminal."
 },
 idfcFuel: {
  label: "IDFC FIRST Reward Points",
  who: "IDFC FIRST Power+",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "1 Reward Point = ₹0.25; Happy Coins are separate restricted value and are not counted here."
 },
 titanVoucher: {
  label: "Titan brand voucher value",
  who: "Titan SBI Card",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "Shown at face value only when you can use the restricted Titan/Tanishq voucher; it is not cash."
 },
 phonepeRP: {
  label: "PhonePe SBI Reward Points",
  who: "PhonePe SBI SELECT BLACK, PURPLE",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "The issuer states 1 Reward Point = ₹1; actual channel and monthly reward caps apply."
 },
 hdfc: {
  label: "HDFC points",
  who: "Infinia, Diners Black",
  simple: 1,
  savvy: 1.6,
  max: 3,
  how: "₹1 on SmartBuy flights and hotels; 2:1 to Accor (about ₹1.05); 1:1 to KrisFlyer or Avios for business class, about ₹1.6 (potential)"
 },
 hdfcBB: {
  label: "HDFC Biz Black points",
  who: "Biz Black",
  simple: 1,
  savvy: 1.6,
  max: 2,
  how: "₹1 on SmartBuy flights and hotels (HDFC); reported to move only to KrisFlyer 1:1 (check your SmartBuy account), about ₹1.6 on business class (potential)"
 },
 hdfcRG: {
  label: "HDFC points",
  who: "Regalia Gold, BizPower",
  simple: .65,
  savvy: 1,
  max: 2,
  how: "Up to ₹0.65 on the catalogue (BizPower: business catalogue); ₹0.50 on SmartBuy; both move 2:1 to Accor, about ₹1.05 (BizPower's Accor route is reported, not yet in Accor's own terms)"
 },
 icici: {
  label: "ICICI points",
  who: "Emeralde Private Metal, Times Black",
  simple: 1,
  savvy: 1.2,
  max: 2.5,
  how: "₹1 on iShop; 1:1 to Air India"
 },
 hsbc: {
  label: "HSBC points",
  who: "Premier, TravelOne",
  simple: 1,
  savvy: 2,
  max: 3,
  how: "About ₹2 at Accor (1:1); 1:1 to Qatar, KrisFlyer, JAL"
 },
 axisRP: {
  label: "Axis EDGE points at 5:4",
  who: "Magnus for Burgundy",
  simple: .8,
  savvy: 1.28,
  max: 3,
  how: "5:4 to KrisFlyer, Air India and most airlines; 5:2 to Avios, Qatar, Accor and Cathay",
  xa: {
   cap: 2e5,
   b: .8
  }
 },
 axisBP: {
  label: "Axis Burgundy Private points",
  who: "Burgundy Private",
  simple: .2,
  savvy: 1.6,
  max: 1.6,
  how: "₹0.20 on Travel EDGE; 5:4 to Accor (about ₹1.68, Accor's Axis page) and 5:4 to Group A airlines; caps 3 lakh points a year in Group A"
 },
 axisM: {
  label: "Axis EDGE points at 5:2",
  who: "Magnus, Reserve",
  simple: .2,
  savvy: .64,
  max: 1.5,
  how: "5:2 to KrisFlyer, Air India and most airlines; 5:1 to Avios, Qatar, Accor and Cathay",
  xa: {
   cap: 1e5,
   b: .4
  }
 },
 axisOL: {
  label: "Axis EDGE Miles at 1:4",
  who: "Olympus",
  simple: 4,
  savvy: 6.4,
  max: 10,
  how: "1:4 to KrisFlyer, Air India and most airlines; 1:2 to Avios and Accor",
  xa: {
   cap: 15e4,
   b: 4
  }
 },
 axisHZ: {
  label: "Axis EDGE Miles at 1:1",
  who: "Horizon",
  simple: 1,
  savvy: 1.6,
  max: 3,
  how: "1:1 to most airlines, or ₹1 a Mile on Travel EDGE",
  xa: {
   cap: 1e5,
   b: 1
  }
 },
 axisEM: {
  label: "Axis EDGE Miles at 1:2",
  who: "Atlas",
  simple: 1,
  savvy: 3.2,
  max: 5,
  how: "1:2 to Group A airlines within the caps",
  xa: {
   cap: 3e4,
   b: 1
  }
 },
 amexPT: {
  label: "Amex Platinum Travel points",
  who: "Amex Platinum Travel",
  simple: .5,
  savvy: .8,
  max: .8,
  how: "₹0.50 on Postcard Hotels vouchers (20,000 for ₹10,000; book ahead, subject to availability); ₹0.40 on Taj (12,500 for ₹5,000); ₹0.30 on Air India (20,000 for ₹6,000), as Amex lists. From 15 Nov 2026 these points stay on this card. 2:1 to airlines for business class (potential)"
 },
 amexPC: {
  label: "Amex Platinum Charge points",
  who: "Amex Platinum Charge",
  simple: .5,
  savvy: .8,
  max: .8,
  how: "Estimate: about ₹0.50 a point; Amex's Platinum Charge page does not list the Gold Collection. Charge Card points keep pooling after 15 Nov 2026 (Amex's change covers Credit Cards only). Marriott 1:1, or 2:1 to airlines for business class (potential)"
 },
 amexMRCC: {
  label: "Amex MRCC points",
  who: "Amex MRCC",
  simple: .58,
  savvy: .8,
  max: .8,
  how: "₹0.58 on the 24 Karat Gold Collection Taj voucher (24,000 for ₹14,000), ₹0.50 on 18 Karat (18,000 for ₹9,000), as Amex lists. From 15 Nov 2026 these points stay on this card. 2:1 to airlines for business class (potential)"
 },
 amex: {
  label: "Amex Gold points",
  who: "Amex Gold Charge",
  simple: .58,
  savvy: .8,
  max: .8,
  how: "₹0.58 on the 24 Karat Gold Collection Taj voucher (24,000 for ₹14,000), ₹0.50 on 18 Karat (18,000 for ₹9,000), as Amex lists; 1:1 to Marriott; 2:1 to airlines for business class (potential). Charge Card points keep pooling after 15 Nov 2026"
 },
 avios: {
  label: "Avios",
  who: "IndusInd Avios",
  simple: 1,
  savvy: 1.6,
  max: 3,
  how: "Qatar or British Airways awards, credited directly"
 },
 marriott: {
  label: "Marriott Bonvoy points",
  who: "HDFC Marriott Bonvoy",
  simple: .6,
  savvy: .8,
  max: 1.5,
  how: "Free nights and awards; roughly ₹0.60–0.80 a point"
 },
 neu: {
  label: "NeuCoins",
  who: "Tata Neu Infinity",
  simple: 1,
  savvy: 1,
  max: 1.5,
  how: "₹1, spendable only on Tata brands; from 25 Nov 2026 coins from the HDFC Tata Neu cards must be claimed in the Tata Neu app within 12 months"
 },
 yes: {
  label: "YES Rewardz points",
  who: "YES Marquee",
  simple: .25,
  savvy: .25,
  max: .5,
  how: "₹0.25 on YES travel bookings"
 },
 idfc: {
  label: "IDFC FIRST points",
  who: "Mayura",
  simple: .5,
  savvy: .5,
  max: 1,
  how: "₹0.50 on flights and hotels booked in the IDFC app (Mayura); ₹0.25 otherwise; ₹99 + GST per redemption"
 },
 idfcStd: {
  label: "IDFC FIRST points",
  who: "FIRST Select, FIRST WOW!",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "₹0.25 a point on the IDFC catalogue or travel; ₹99 + GST per redemption"
 },
 au1: {
  label: "AU Zenith+ points",
  who: "AU Zenith+",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "₹1 a point, as AU's credit card FAQ states for Zenith+; vouchers pay ₹0.20 a point (AU terms), so avoid them; ₹99 + GST a redemption"
 },
 bobRP: {
  label: "BOBCARD Reward Points",
  who: "BOB Eterna",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "About ₹0.25 a point on vouchers in the BOBCARD catalogue; statement credit is worth less. Points expire after two years."
 },
 auPts: {
  label: "AU reward points",
  who: "ixigo AU",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "About ₹0.25 a point (estimate; AU does not publish it)"
 },
 rbl: {
  label: "RBL Rewards points",
  who: "World Safari, Safari Lite",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "₹0.25 on flights and hotels via RBL Rewards, ₹0.05 otherwise; ₹99 + GST per redemption day"
 },
 scapia: {
  label: "Scapia coins",
  who: "Scapia",
  simple: .2,
  savvy: .2,
  max: .5,
  how: "₹0.20 on Scapia bookings"
 },
 phonepeHdfcRP: {
  label: "PhonePe HDFC Reward Points",
  who: "PhonePe HDFC Uno, Ultimo",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "1 point = ₹1 as statement credit"
 },
 hdfcFreedomCP: {
  label: "HDFC Freedom CashPoints",
  who: "HDFC Freedom",
  simple: .15,
  savvy: .15,
  max: .15,
  how: "₹0.15 a CashPoint as statement credit (minimum 3,334, ₹50 fee)"
 },
 hdfcBizCP: {
  label: "HDFC BizGrow CashPoints",
  who: "HDFC BizGrow",
  simple: .2,
  savvy: .25,
  max: .3,
  how: "₹0.20 against the statement; up to ₹0.25 on SmartBuy flights and hotels, ₹0.30 on the business catalogue"
 },
 sbiRP: {
  label: "SBI Card Reward Points",
  who: "SimplyCLICK, SimplySAVE, PRIME, ELITE, Reliance PRIME, AURUM",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "4 points = ₹1 as statement credit or vouchers"
 },
 axisEdge: {
  label: "Axis EDGE Reward Points",
  who: "My Zone, Neo, IndianOil Axis",
  simple: .2,
  savvy: .2,
  max: .2,
  how: "1 point = ₹0.20 on the EDGE Rewards catalogue, as stated in Axis card terms; ₹99 redemption fee"
 },
 iciciStd: {
  label: "ICICI Reward Points (standard cards)",
  who: "Coral, Rubyx, Sapphiro, Emeralde",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "Estimate: about ₹0.25 a point on the ICICI Rewards catalogue or statement credit. ICICI does not publish a value; ₹99 + GST fee per redemption"
 },
 mmtCash: {
  label: "MakeMyTrip myCash",
  who: "MakeMyTrip ICICI",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "1 myCash = ₹1 off MakeMyTrip bookings only; cannot be cashed out"
 },
 bobRP: {
  label: "BOBCARD Reward Points",
  who: "HPCL ENERGIE BOBCARD",
  simple: .25,
  savvy: .25,
  max: .25,
  how: "1 point = ₹0.25, as BOBCARD states"
 },
 scRP: {
  label: "Standard Chartered reward points",
  who: "SC Ultimate",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "1 point = ₹1, as Standard Chartered states"
 },
 axisPR: {
  label: "Axis Primus EDGE Miles",
  who: "Axis Primus",
  simple: 1,
  savvy: 10,
  max: 10,
  how: "₹1 a Mile on Travel EDGE; Accor lists 1 Primus Mile = 5 ALL points (about ₹10 a Mile at €40 for 2,000). Yearly transfer caps for Primus are not published, so confirm with your relationship manager"
 },
 indusRP: {
  label: "IndusInd Reward Points",
  who: "IndusInd Pioneer Heritage",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "1 point = ₹1 as cash credit (up to 30,000 points a month); KrisFlyer at 2 points a mile is worth less"
 },
 kotakAM: {
  label: "Kotak Solitaire Air Miles",
  who: "Kotak Solitaire",
  simple: 1,
  savvy: 1.2,
  max: 2,
  how: "₹1 on Kotak Unbox travel; 1:1 to Air India, 2:1 to Etihad, Qatar, BA, Flying Blue and Accor, 3:1 to Marriott; ₹0.50 on vouchers"
 },
 etihad: {
  label: "Etihad Guest miles",
  who: "BOBCARD Etihad Guest Premium",
  simple: .8,
  savvy: 1,
  max: 1.6,
  how: "Estimate: Etihad and partner award flights; Etihad does not publish a rupee value"
 },
 iocFP: {
  label: "IndianOil HDFC Fuel Points",
  who: "IndianOil HDFC",
  simple: .96,
  savvy: .96,
  max: .96,
  how: "₹0.96 a point as free IndianOil fuel via XtraRewards; only ₹0.20 as statement credit or catalogue"
 },
 hsbcPL: {
  label: "HSBC points (Visa Platinum)",
  who: "HSBC Visa Platinum",
  simple: .5,
  savvy: 1,
  max: 1.5,
  how: "Most partners at 2:1: about ₹1 a point at Accor, or half a mile at Qatar, KrisFlyer or Air India"
 },
 kotakAP: {
  label: "Kotak Air+ Air Miles",
  who: "Kotak Air+",
  simple: 1,
  savvy: 1,
  max: 1.5,
  how: "₹1 a mile on Kotak Unbox flights and hotels (up to 80% of the booking); 2:1 to Qatar, BA, Etihad and Accor"
 },
 equitas: {
  label: "Equitas PowerMiles points",
  who: "Equitas PowerMiles",
  simple: .5,
  savvy: 1,
  max: 1,
  how: "₹0.50 on travel, vouchers and products at every tier since Nov 2026 (Diamond used to get ₹1); ₹1 only on Apple (Imagine), Tanishq, Taj, M&S and The Body Shop e-vouchers or 1:1 to Air India; ₹99 a redemption"
 },
 jewel: {
  label: "Jupiter Jewels",
  who: "Jupiter Edge+",
  simple: .14,
  savvy: .2,
  max: .2,
  how: "₹0.20 on Jupiter Flights, vouchers or gold; ₹0.14 as statement credit"
 },
 sbiTC: {
  label: "SBI Travel Credits",
  who: "SBI Card MILES, MILES PRIME, MILES ELITE",
  simple: .5,
  savvy: 1,
  max: 1.6,
  how: "₹0.50 on flights and hotels in the SBI Card app; 1:1 to Air India, BA Avios, Aeroplan, Asia Miles, Qantas, IHG and Wyndham"
 },
 irctcSbiRP: {
  label: "IRCTC SBI Reward Points",
  who: "IRCTC SBI Card",
  simple: 1,
  savvy: 1,
  max: 1,
  how: "₹1 a point only against IRCTC train tickets; ₹0.25 as statement credit"
 }
}, ELIG = {
 magnus: "Net income ₹24L+ a year (salary or ITR), age 18–70, Indian residents (Axis calls these indicative).",
 horizon: "Age 18–70, Indian residents. Axis publishes no minimum income but asks for income proof.",
 marquee: "About ₹3L a month in income (reported, not on the YES page we could reach). YES issues one credit card per customer, so existing YES cardholders upgrade instead.",
 aviosind: "IndusInd publishes no minimum income on the card page; Visa only.",
 sbicb: "SBI Card publishes no minimum income or age for this card.",
 amexmrcc: "Closed to new applicants in India.",
 millennia: "Salaried: ₹35,000+ net a month. Self-employed: ITR above ₹6L a year. Age 21–40, Indian nationals.",
 tataneu: "Salaried: ₹1L+ gross a month, age 21–60. Self-employed: ITR above ₹12L a year, age 21–65.",
 marriott: "Salaried: ₹1L+ net a month, age 21–60. Self-employed: ITR above ₹15L a year, age 21–65.",
 swiggyblck: "Salaried: ₹1L+ net a month, age 21–60. Self-employed: ITR above ₹12L a year, age 21–65.",
 amazonpay: "Indian citizens aged 21+, with ₹30,000+ income a month. Usually offered as a pre-approved invite in the Amazon app.",
 travelone: "Salaried: ₹6L+ a year, age 18–65. Self-employed: ₹12L+ a year, age 25–65. Resident in one of HSBC's listed cities.",
 liveplus: "Salaried: ₹6L+ a year, age 18–65. Self-employed: ₹12L+ a year, age 25–65. Resident in one of HSBC's listed cities.",
 atlas: "Salaried: ₹12L+ net a year. Self-employed: ₹15L+ a year. Age 18–70, Indian residents (Axis calls these indicative).",
 amexpt: "Income ₹6L+ a year, age 18+, an Indian bank account and good credit history. Amex has paused new applications in India.",
 amexplat: "Salaried: ₹25L+ a year. Self-employed: ₹15L+ a year. Amex has paused new applications in India.",
 flipkartaxis: "Age 18–70, Indian residents; Axis publishes no minimum income and asks for income proof.",
 scapia: "Salaried: age 21–65; self-employed: 25–65; resident Indian citizens. Federal Bank publishes no minimum income.",
 regalia: "Salaried: ₹1.5L+ net a month (₹1L+ for government employees), age 21–60. Self-employed: ITR above ₹18L a year, age 21–65. Indian nationals."
}, GATES = {
 hdfc: {
  label: "HDFC Infinia or Diners Black",
  need: "an HDFC invite or income test",
  d: "Usually ₹21–24 lakh+ income or an invite; holding one counts"
 },
 icici: {
  label: "ICICI private banking",
  need: "ICICI private banking",
  d: "Emeralde Private Metal and Times Black are invite-only; Emeralde Private is reported for take-home around ₹5 lakh a month or ICICI Wealth clients"
 },
 hsbcPremier: {
  label: "HSBC Premier",
  need: "HSBC Premier banking",
  d: "₹50 lakh with HSBC (₹40 lakh for accounts opened before 2026) or ₹3 lakh net monthly salary credited there"
 },
 axisBurgPvt: {
  label: "Axis Burgundy Private",
  need: "Axis Burgundy Private banking",
  d: "₹5 crore total relationship value with Axis, or ₹10 lakh average monthly salary credited there"
 },
 axisBurgundy: {
  label: "Axis Burgundy",
  need: "Axis Burgundy banking",
  d: "₹10 lakh average balance, ₹30 lakh relationship value, or over ₹3 lakh monthly salary credited to Axis"
 },
 axisInvite: {
  label: "Axis Reserve, Olympus or Primus invite",
  need: "an Axis invite",
  d: "Invite-only Axis cards; Olympus mostly for former Citi Prestige holders, Primus for Burgundy Private clients"
 },
 indusPioneer: {
  label: "IndusInd Pioneer banking",
  need: "IndusInd Pioneer banking",
  d: "₹10 lakh average quarterly balance, or ₹30 lakh relationship value with ₹1 lakh in savings or current"
 },
 kotakSolitaire: {
  label: "Kotak Solitaire banking",
  need: "a Kotak Solitaire invite",
  d: "Invite-only for Kotak Solitaire banking customers; the fee is nil while you stay in the programme"
 },
 business: {
  label: "GST-registered business",
  need: "a GST-registered business",
  d: "Needed for HDFC Biz Black and BizGrow"
 }
};

function base(e, a, n) {
 const t = {};
 return n.forEach((n => {
  t[n] = [ {
   r: e,
   via: a
  } ];
 })), t;
}

const SHOP = [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ], AXIS_TIER_CATS = [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline" ];

function axisTier(e) {
 const a = {};
 return e.forEach((e => {
  a[e] = [ {
   r: 6,
   tier: 1,
   via: "12 points per ₹200; 35 above ₹1.5L of spend in a month"
  } ];
 })), a;
}

const CARDS = [ {
 id: "infinia",
 name: "HDFC Infinia Metal",
 short: "Infinia",
 bank: "HDFC",
 cur: "hdfc",
 fee: 12500,
 waiver: 1e6,
 cycleCap: 2e5,
 renewPts: 12500,
 status: "gated",
 gate: "hdfc",
 a: "#26324f",
 b: "#0a0f1d",
 fx: 2.36,
 pools: {
  SB: {
   cap: 15e3,
   label: "SmartBuy bonus pool, 15,000 points a month"
  },
  GV: {
   cap: 3e3,
   label: "SmartBuy voucher bonus, 3,000 points a month"
  }
 },
 r: Object.assign(base(10 / 3, "Base 5 points per ₹150", [ "dining", "offline" ]), {
  flights: [ {
   r: 50 / 3,
   via: "SmartBuy flights 5X",
   p: {
    SB: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Airline site, base"
  } ],
  hotels: [ {
   r: 100 / 3,
   via: "SmartBuy hotels 10X",
   p: {
    SB: 30
   }
  }, {
   r: 10 / 3,
   via: "Direct, base"
  } ],
  intl: [ {
   r: 10 / 3,
   via: "Card abroad with the Global Value Programme: 1% back up to ₹1,000 a cycle (₹199 + GST a year; enrol first)",
   fx: 1,
   fxr: 1.36,
   cap: 1e5
  }, {
   r: 10 / 3,
   via: "Card abroad, 2% + GST markup",
   fx: 1
  } ],
  amazon: [ {
   r: 50 / 3,
   via: "Amazon Shopping voucher on SmartBuy, 5X (₹10,000 a month)",
   cap: 1e4,
   p: {
    SB: 40 / 3,
    GV: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct on Amazon"
  } ],
  flipkart: [ {
   r: 50 / 3,
   via: "Flipkart and Myntra vouchers on SmartBuy, 5X (₹10,000 a month each)",
   cap: 2e4,
   p: {
    SB: 40 / 3,
    GV: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  online: [ {
   r: 50 / 3,
   via: "Brand vouchers on SmartBuy, 5X",
   p: {
    SB: 40 / 3,
    GV: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  electronics: [ {
   r: 50 / 3,
   via: "SmartBuy Apple store, 5X",
   p: {
    SB: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  swiggy: [ {
   r: 50 / 3,
   via: "Swiggy Money voucher on SmartBuy, 5X (₹10,000 a month)",
   cap: 1e4,
   p: {
    SB: 40 / 3,
    GV: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  zomato: [ {
   r: 50 / 3,
   via: "Zepto voucher on SmartBuy, 5X (₹10,000 a month)",
   cap: 1e4,
   p: {
    SB: 40 / 3,
    GV: 40 / 3
   }
  }, {
   r: 50 / 3,
   via: "Zomato voucher on SmartBuy, 5X (₹2,000 a month)",
   cap: 2e3,
   p: {
    SB: 40 / 3,
    GV: 40 / 3
   }
  }, {
   r: 50 / 3,
   via: "Blinkit voucher on SmartBuy, 5X (₹2,000 a month)",
   cap: 2e3,
   p: {
    SB: 40 / 3,
    GV: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  grocery: [ {
   r: 50 / 3,
   via: "BigBasket voucher on SmartBuy, 5X (₹2,000 a month)",
   cap: 2e3,
   p: {
    SB: 40 / 3,
    GV: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct; grocery points stop at ₹60k a month",
   cap: 6e4
  } ],
  utilities: [ {
   r: 10 / 3,
   via: "Direct bill payment; monthly reward cap modeled up to ₹60,000",
   cap: 6e4
  } ],
  telecom: [ {
   r: 10 / 3,
   via: "Direct; capped at ₹60k a month",
   cap: 6e4
  } ],
  insurance: [ {
   r: 10 / 3,
   via: "Direct with insurer; ₹3L a month cap",
   cap: 3e5
  } ],
  education: [ {
   r: 10 / 3,
   via: "Institution's own site or card machine"
  } ]
 }),
 perks: "Unlimited lounges for primary and add-on cards, golf, 2% + GST forex markup",
 notes: [ "A Myntra order with any gold or silver item loses the SmartBuy bonus for the whole order; Weekly Deals give only the instant discount and normal points.", "Amazon Pay vouchers lost the SmartBuy accelerator; with the voucher fee (about 4.13%, reported by cardholders; HDFC does not publish it) they now lose money.", "Retention test for FY 2026-27: ₹18 lakh of spend including add-ons, or ₹50 lakh relationship value with HDFC. This is separate from the ₹10 lakh fee waiver.", "Utilities are shown before any bill-level surcharge. HDFC’s fee depends on an individual bill crossing the threshold; a monthly total cannot establish the fee.", "Redemption limits: 1.5 lakh points a month to flights, hotels and miles; 12,500 points come back when the fee is paid." ],
 source: "https://www.hdfc.bank.in/credit-cards/infinia-credit-card"
}, {
 id: "dcb",
 name: "HDFC Diners Club Black Metal",
 short: "Diners Black",
 bank: "HDFC",
 cur: "hdfc",
 fee: 1e4,
 waiver: 8e5,
 cycleCap: 75e3,
 checked: "2026-11-22",
 status: "gated",
 gate: "hdfc",
 a: "#2c2c31",
 b: "#0c0c0e",
 fx: 2.36,
 pools: {
  SB: {
   cap: 1e4,
   label: "SmartBuy bonus pool, 10,000 points a month"
  },
  GV: {
   cap: 3e3,
   label: "Voucher bonus, 3,000 points a month"
  }
 },
 r: Object.assign(base(10 / 3, "Base 5 points per ₹150", [ "electronics", "swiggy", "zomato", "offline", "education" ]), {
  dining: [ {
   r: 20 / 3,
   opt: "weekend",
   sh: .5,
   via: "2X at standalone restaurants on weekends, 10 points per ₹150; the plan assumes half your restaurant spend is on weekends"
  }, {
   r: 10 / 3,
   via: "Base on weekdays"
  } ],
  grocery: [ {
   r: 10 / 3,
   via: "Base; 2,000 points a month cap",
   cap: 6e4
  } ],
  utilities: [ {
   r: 10 / 3,
   via: "Base; 2,000 points a month cap",
   cap: 6e4
  } ],
  telecom: [ {
   r: 10 / 3,
   via: "Base; 2,000 points a month cap",
   cap: 6e4
  } ],
  flights: [ {
   r: 50 / 3,
   via: "SmartBuy flights 5X",
   p: {
    SB: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  hotels: [ {
   r: 100 / 3,
   via: "SmartBuy hotels 10X",
   p: {
    SB: 30
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  intl: [ {
   r: 10 / 3,
   via: "Card abroad with the Global Value Programme: 1% back up to ₹1,000 a cycle (₹199 + GST a year; enrol first)",
   fx: 1,
   fxr: 1.36,
   cap: 1e5
  }, {
   r: 10 / 3,
   via: "Card abroad, 2% + GST markup",
   fx: 1
  } ],
  amazon: [ {
   r: 10,
   via: "Vouchers on SmartBuy, 3X",
   p: {
    SB: 20 / 3,
    GV: 20 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 10,
   via: "Vouchers on SmartBuy, 3X",
   p: {
    SB: 20 / 3,
    GV: 20 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  online: [ {
   r: 10,
   via: "Vouchers on SmartBuy, 3X",
   p: {
    SB: 20 / 3,
    GV: 20 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  insurance: [ {
   r: 10 / 3,
   via: "Direct; about ₹1.5L a month cap",
   cap: 151500
  } ]
 }),
 ms: [ {
  at: 16e5,
  pts: 4e4,
  label: "10,000 bonus points for each calendar quarter with ₹4L spend (all four quarters, ₹16L a year)"
 } ],
 perks: "Unlimited lounges; 10,000 bonus points for each calendar quarter with ₹4L spend; Diners acceptance is patchier than Visa or Mastercard",
 notes: [ "The quarterly bonus needs ₹4L inside one calendar quarter. With your usual month repeated, that means ₹16L a year; below that no quarter reaches ₹4L, so no bonus is counted. A lumpy quarter can still earn one, which the plan does not count.", "Weekend dining 2X is Saturday and Sunday only at participating restaurants; the planner cannot split your dining by day, so put only weekend bills on that route.", "Grocery, utility and telecom each stop earning at 2,000 points a month (₹60,000 of spend); insurance stops at 5,000 points.", "Utility reward figures are before any transaction-based surcharge. HDFC may charge 1% + GST when an individual consumer-card bill exceeds ₹50,000; this monthly estimate cannot calculate that fee." ],
 source: "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/diners-club-black-metal-edition-credit-card/diners-club-metal-tandc.pdf"
}, {
 id: "bizblack",
 name: "HDFC Diners Biz Black Metal",
 short: "Biz Black",
 bank: "HDFC",
 cur: "hdfcBB",
 fee: 1e4,
 waiver: 75e4,
 cycleCap: 15e4,
 checked: "2026-12-12",
 status: "gated",
 gate: "business",
 poolMin: {
  BZ: 5e4
 },
 a: "#212427",
 b: "#070809",
 fx: 2.36,
 pools: {
  SB: {
   cap: 1e4,
   label: "SmartBuy bonus pool, 10,000 points a month (and a day)"
  },
  GV: {
   cap: 3e3,
   label: "Voucher bonus, 3,000 points a month"
  },
  BZ: {
   cap: 7500,
   label: "5X business bucket (tax, GST, SmartPay/PayZapp bills, MMT MyBiz), 7,500 points a cycle"
  }
 },
 r: Object.assign(base(10 / 3, "Base 5 points per ₹150", [ "electronics", "swiggy", "zomato", "dining", "offline" ]), {
  grocery: [ {
   r: 10 / 3,
   via: "Base; 2,000 points a month cap",
   cap: 6e4
  } ],
  flights: [ {
   r: 50 / 3,
   via: "SmartBuy flights 5X",
   p: {
    SB: 40 / 3
   }
  }, {
   r: 50 / 3,
   via: "MMT MyBiz via SmartBuy BizDeals, 5X",
   p: {
    BZ: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  hotels: [ {
   r: 100 / 3,
   via: "SmartBuy hotels 10X",
   p: {
    SB: 30
   }
  }, {
   r: 50 / 3,
   via: "MMT MyBiz via SmartBuy BizDeals, 5X",
   p: {
    BZ: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  intl: [ {
   r: 10 / 3,
   via: "Card abroad with the Global Value Programme: 1% back up to ₹1,000 a cycle (₹199 + GST a year; enrol first)",
   fx: 1,
   fxr: 1.36,
   cap: 1e5
  }, {
   r: 10 / 3,
   via: "Card abroad, 2% + GST markup",
   fx: 1
  } ],
  amazon: [ {
   r: 10,
   via: "Vouchers on SmartBuy, 3X",
   p: {
    SB: 20 / 3,
    GV: 20 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 10,
   via: "Vouchers on SmartBuy, 3X",
   p: {
    SB: 20 / 3,
    GV: 20 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  online: [ {
   r: 10,
   via: "Vouchers on SmartBuy, 3X",
   p: {
    SB: 20 / 3,
    GV: 20 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct"
  } ],
  govt: [ {
   r: 10,
   fee: 1,
   noMin: 1,
   nm: 1,
   via: "GST and tax at 5X: 4 points per ₹200 base from 21 Dec 2026 (was 5 per ₹150); needs ₹50,000 of other spend in the cycle; ~1% portal fee",
   p: {
    BZ: 8
   }
  }, {
   r: 2,
   fee: 1,
   noMin: 1,
   nm: 1,
   via: "After the 5X bucket: 4 points per ₹200"
  } ],
  insurance: [ {
   r: 50 / 3,
   via: "Premium paid through SmartPay or PayZapp bill pay, 5X",
   p: {
    BZ: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct to the insurer; ₹1.5L a month cap",
   cap: 151500
  } ],
  utilities: [ {
   r: 50 / 3,
   via: "Bill pay through SmartPay or PayZapp, 5X",
   p: {
    BZ: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct; 2,000 points a month cap",
   cap: 6e4
  } ],
  telecom: [ {
   r: 50 / 3,
   via: "Bill pay through SmartPay or PayZapp, 5X",
   p: {
    BZ: 40 / 3
   }
  }, {
   r: 10 / 3,
   via: "Direct; 2,000 points a month cap",
   cap: 6e4
  } ]
 }),
 ms: [ {
  at: 16e5,
  cash: 16e3,
  label: "₹5,000 voucher for each calendar quarter with ₹4L spend from January 2027 (all four quarters, ₹16L a year; valued at ₹4,000 each). Tax, GST, fuel, rent and EMI don't count"
 } ],
 perks: "Unlimited lounges; from January 2027 a ₹5,000 voucher for each calendar quarter with ₹4L of spend, up to ₹20,000 a year (tax, GST, fuel, rent and EMI excluded)",
 notes: [ "Needs a business or GST registration.", "From 21 Dec 2026: the 5X bucket needs ₹50,000 of other spend in the statement cycle (tax and GST don't count towards it), and tax and GST earn 4 points per ₹200 (2%; 10% at 5X) instead of 5 per ₹150. Bills and insurance earn 5X only when paid through SmartPay or PayZapp.", "Utility reward figures are before any transaction-based surcharge. HDFC may charge 1% + GST when an individual Biz Black utility payment exceeds ₹75,000; this monthly estimate cannot calculate that fee." ],
 source: "https://www.hdfcbank.com/content/bbp/repositories/723fb80a-2dde-42a3-9793-7ae1be57c87f/?path=%2FPersonal%2FPay%2FCards%2FCredit+Card%2FCredit+Card+Landing+Page%2FManage+Your+Credit+Cards+PDFs%2FMITC+1.64.pdf"
}, {
 id: "regalia",
 name: "HDFC Regalia Gold",
 short: "Regalia Gold",
 bank: "HDFC",
 cur: "hdfcRG",
 fee: 2500,
 waiver: 4e5,
 cycleCap: 5e4,
 status: "open",
 a: "#4a3b1f",
 b: "#16110a",
 fx: 2.36,
 pools: {
  SB: {
   cap: 4e3,
   label: "SmartBuy bonus pool, 4,000 points a month"
  },
  GV: {
   cap: 3e3,
   label: "Voucher bonus, 3,000 points a month"
  },
  RB: {
   cap: 5e3,
   label: "Partner-brand 5X bonus, 5,000 points a month"
  }
 },
 r: Object.assign(base(2.5, "Base 5 points per ₹200", [ "swiggy", "zomato", "dining", "offline", "education" ]), {
  grocery: [ {
   r: 2.5,
   via: "Base; 2,000 points a month cap",
   cap: 8e4
  } ],
  electronics: [ {
   r: 12.5,
   via: "5X at Reliance Digital",
   p: {
    RB: 10
   }
  }, {
   r: 2.5,
   via: "Base"
  } ],
  utilities: [ {
   r: 2.5,
   via: "Base; 2,000 points a month cap",
   cap: 8e4
  } ],
  telecom: [ {
   r: 2.5,
   via: "Base; 2,000 points a month cap",
   cap: 8e4
  } ],
  flights: [ {
   r: 12.5,
   via: "SmartBuy flights 5X",
   p: {
    SB: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  hotels: [ {
   r: 25,
   via: "SmartBuy hotels 10X",
   p: {
    SB: 22.5
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  intl: [ {
   r: 2.5,
   via: "Card abroad with the Global Value Programme: 1% back up to ₹1,000 a cycle (₹199 + GST a year; enrol first)",
   fx: 1,
   fxr: 1.36,
   cap: 1e5
  }, {
   r: 2.5,
   via: "Card abroad, 2% + GST markup",
   fx: 1
  } ],
  amazon: [ {
   r: 12.5,
   via: "Vouchers on SmartBuy, 5X",
   p: {
    SB: 10,
    GV: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 12.5,
   via: "Vouchers on SmartBuy, 5X",
   p: {
    SB: 10,
    GV: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  online: [ {
   r: 12.5,
   via: "5X at Myntra, Nykaa or Marks & Spencer, paid direct",
   p: {
    RB: 10
   }
  }, {
   r: 12.5,
   via: "Vouchers on SmartBuy, 5X",
   p: {
    SB: 10,
    GV: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  insurance: [ {
   r: 2.5,
   via: "Direct; ₹80k a month cap",
   cap: 8e4
  } ]
 }),
 ms: [ {
  at: 5e5,
  cash: 4e3,
  label: "₹5,000 flight voucher at ₹5L (valued at ₹4,000)"
 }, {
  at: 6e5,
  cash: 6e3,
  label: "₹1,500 Myntra or Nykaa voucher for each quarter with ₹1.5L spend (all four quarters)"
 }, {
  at: 75e4,
  cash: 4e3,
  label: "Another ₹5,000 flight voucher at ₹7.5L"
 } ],
 perks: "3 domestic lounge visits a quarter after ₹60,000 of spend in the previous quarter; 6 international Priority Pass visits a year; ₹5,000 flight vouchers at ₹5L and ₹7.5L; ₹1,500 voucher each quarter with ₹1.5L spend; Swiggy One and MMT Black Gold after ₹1L in the first 90 days",
 notes: [ "Base earn cut to 5 points per ₹200 from 15 May 2026. The entry route to Infinia.", "SmartBuy bonus stops at 4,000 points a month and 2,000 a day, so split a big hotel booking across days.", "A Myntra order with any gold or silver item loses the SmartBuy bonus for the whole order; Weekly Deals give only the instant discount and normal points.", "The 5X at Myntra, Nykaa, Marks & Spencer and Reliance Digital stops at 5,000 bonus points a month across the four brands. Utility and telecom stop earning at 2,000 points a month each.", "The quarterly voucher is shown as one yearly step; it needs ₹1.5L inside each calendar quarter. HDFC's older T&C PDF lists only the ₹7.5L flight voucher; the product page lists two.", "Abroad: with the Global Value Programme (₹199 + GST a year) you also get 500 bonus points on the first international spend and a ₹2,000 travel voucher once you spend ₹1.5L abroad in a year. Paying in rupees abroad or to a foreign merchant adds a 1.75% currency-conversion markup (from 15 May 2026), so always pay in the local currency.", "Welcome: spend ₹1 lakh in the first 90 days for Swiggy One and MMT Black Gold memberships. Claim every milestone on SmartBuy within 60 days of unlocking it.", "Boarding Edge: upload a boarding pass on SmartBuy for any 2 of spa, buffet, hotel room upgrade or airport transfer each calendar quarter, where available.", "Redeeming: points pay for up to 70% of a SmartBuy flight or hotel booking, with at most 50,000 points a month. Grocery stops earning at 2,000 points a month (reported; not on HDFC's product page)." ],
 source: "https://www.hdfc.bank.in/credit-cards/regalia-gold-credit-card"
}, {
 source: "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/swiggy-hdfc-bank-credit-card/pdf/terms-and-conditions-swiggy-hdfc-bank-credit-card-18092026.pdf",
 id: "swiggy",
 name: "Swiggy HDFC Bank",
 short: "Swiggy HDFC",
 bank: "HDFC",
 cur: "cash",
 fee: 500,
 waiver: 2e5,
 status: "paused",
 retired: 1,
 a: "#6d3616",
 b: "#25110a",
 fx: 4.13,
 pools: {
  SW: {
   cap: 1500,
   label: "10% on Swiggy, ₹1,500 a cycle"
  },
  ON: {
   cap: 1500,
   label: "5% online, ₹1,500 a cycle"
  },
  OT: {
   cap: 500,
   label: "1% elsewhere, ₹500 a cycle"
  }
 },
 r: {
  swiggy: [ {
   r: 10,
   via: "10% on Swiggy, Instamart and Dineout (₹249 minimum order)",
   p: {
    SW: 10
   }
  }, {
   r: 1,
   via: "1% after the cap",
   p: {
    OT: 1
   }
  } ],
  amazon: [ {
   r: 5,
   via: "5% online categories",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  flipkart: [ {
   r: 5,
   via: "5% online categories",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  online: [ {
   r: 5,
   via: "5% online categories",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  electronics: [ {
   r: 5,
   via: "5% online categories",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  flights: [ {
   r: 5,
   via: "5% on Cleartrip (inside the 5% online cap)",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  hotels: [ {
   r: 5,
   via: "5% on Cleartrip (inside the 5% online cap)",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  zomato: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  dining: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  grocery: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  offline: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ]
 },
 perks: "Swiggy BLCK (₹1,000 fee) pays the same 10% with extra Swiggy perks",
 notes: [ "Orders under ₹249 earn only 1% since April 2026. Genie is no longer in the 10% (September 2026 terms).", "The 5% online rate is for a list of shop types (clothes, electronics, department and discount stores, pharmacies, local cabs, entertainment) and Cleartrip, not every online site.", "HDFC began phasing this card out in September 2026; holders are being moved to Swiggy ORNGE or BLCK by March 2027, so it is no longer listed in the planner. If you still hold it, it keeps counting until HDFC moves you." ]
}, {
 id: "swiggyblck",
 name: "Swiggy BLCK HDFC Bank",
 short: "Swiggy BLCK",
 bank: "HDFC",
 cur: "cash",
 fee: 1e3,
 waiver: 2e5,
 status: "open",
 a: "#1a1a1a",
 b: "#050505",
 fx: 4.13,
 pools: {
  SW: {
   cap: 1500,
   label: "10% on Swiggy, ₹1,500 a month"
  },
  ON: {
   cap: 1500,
   label: "5% online, ₹1,500 a month"
  },
  OT: {
   cap: 1e3,
   label: "1% elsewhere, ₹1,000 a month"
  }
 },
 r: {
  swiggy: [ {
   r: 10,
   via: "10% on Swiggy food, Instamart and Dineout (₹249 minimum order)",
   p: {
    SW: 10
   }
  }, {
   r: 1,
   via: "1% after the cap",
   p: {
    OT: 1
   }
  } ],
  amazon: [ {
   r: 5,
   via: "5% online",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  flipkart: [ {
   r: 5,
   via: "5% online",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  online: [ {
   r: 5,
   via: "5% online",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  electronics: [ {
   r: 5,
   via: "5% online",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  zomato: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  dining: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  grocery: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  offline: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  telecom: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ]
 },
 perks: "10% on Swiggy, Instamart and Dineout up to ₹1,500 a month; 3 months of Swiggy BLCK membership",
 notes: [ "Orders under ₹249 earn 1%, not 10%.", "Renewal fee waived at ₹2L of spend a year, and the joining fee at ₹75,000 in the first 90 days (HDFC product page). Foreign-currency purchases and their fees earn nothing; an ordinary overseas shop may still earn the 1% other-spend rate if its merchant code qualifies under HDFC rules (D3, 12 Dec 2026).", "Replaces the old Swiggy HDFC card, whose holders are being moved to BLCK or ORNGE." ],
 source: "https://www.swiggy.com/swiggy-hdfc-bank-credit-card"
}, {
 id: "swiggyornge",
 name: "Swiggy ORNGE HDFC Bank",
 short: "Swiggy ORNGE",
 bank: "HDFC",
 cur: "cash",
 fee: 500,
 status: "open",
 a: "#fc8019",
 b: "#4a2105",
 fx: 4.13,
 pools: {
  ON: {
   cap: 1500,
   label: "5% on Swiggy and online, ₹1,500 a month shared"
  },
  OT: {
   cap: 1e3,
   label: "1% elsewhere, ₹1,000 a month"
  }
 },
 r: {
  swiggy: [ {
   r: 5,
   via: "5% on Swiggy food, Instamart and Dineout (₹249 minimum order)",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1% after the cap",
   p: {
    OT: 1
   }
  } ],
  amazon: [ {
   r: 5,
   via: "5% online, shared cap with Swiggy",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  flipkart: [ {
   r: 5,
   via: "5% online, shared cap",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  online: [ {
   r: 5,
   via: "5% online, shared cap",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  electronics: [ {
   r: 5,
   via: "5% online, shared cap",
   p: {
    ON: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  zomato: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  dining: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  grocery: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  offline: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  telecom: [ {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ]
 },
 perks: "5% on Swiggy and online up to ₹1,500 a month; 12 months of Swiggy One",
 notes: [ "Swiggy and online share one ₹1,500 monthly cap.", "No fee waiver is stated, so the ₹500 + GST fee is charged every year here." ],
 source: "https://www.swiggy.com/swiggy-hdfc-bank-credit-card"
}, {
 id: "eternalsbi",
 name: "Eternal SBI Card (Zomato)",
 short: "Eternal SBI",
 bank: "SBI",
 cur: "cash",
 fee: 499,
 waiver: 2e5,
 status: "open",
 a: "#cb202d",
 b: "#3d070b",
 fx: 4.13,
 pools: {
  ET: {
   cap: 2e3,
   label: "10% Zomato, District, Bistro and 5% Blinkit discounts, ₹2,000 a month combined"
  },
  EP: {
   cap: 1e3,
   label: "5% on Uber, Apollo 24/7, ixigo and Urban Company, ₹1,000 a month"
  },
  EB: {
   cap: 500,
   label: "1% elsewhere, ₹500 a month"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "amazon", "flipkart", "online", "electronics", "swiggy", "telecom", "offline" ].forEach((a => {
   e[a] = [ {
    r: 1,
    via: "1% on other spends; ₹500 a month",
    p: {
     EB: 1
    }
   } ];
  })), e;
 })(), {
  zomato: [ {
   r: 10,
   via: "10% instant discount on Zomato (and Blinkit electronics or beauty); ₹2,000 a month shared with District and Bistro",
   p: {
    ET: 10
   }
  }, {
   r: 5,
   sh: .4,
   via: "5% instant discount on other Blinkit orders; shares the ₹2,000 monthly cap with Zomato, District and Bistro; the plan assumes about 40% of this spend is on Blinkit",
   p: {
    ET: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    EB: 1
   }
  } ],
  dining: [ {
   r: 10,
   opt: "district",
   via: "10% on dine-out bills paid in District; inside the shared ₹2,000 cap",
   p: {
    ET: 10
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    EB: 1
   }
  } ],
  transport: [ {
   r: 5,
   via: "5% on Uber; ₹1,000 a month shared with Apollo 24/7, ixigo and Urban Company",
   p: {
    EP: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    EB: 1
   }
  } ],
  medical: [ {
   r: 5,
   via: "5% on Apollo 24/7; shared ₹1,000 cap",
   p: {
    EP: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    EB: 1
   }
  } ],
  flights: [ {
   r: 5,
   via: "5% on ixigo; shared ₹1,000 cap",
   p: {
    EP: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    EB: 1
   }
  } ],
  hotels: [ {
   r: 5,
   via: "5% on ixigo; shared ₹1,000 cap",
   p: {
    EP: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    EB: 1
   }
  } ]
 }),
 perks: "Launched 22 Oct 2026; 10% off Zomato, District and Bistro up to ₹2,000 a month; 6 months of Zomato Gold; buy-one-get-one movie ticket on District each month",
 notes: [ "The 10% and 5% are instant discounts at checkout, not cashback later.", "Zepto is not a partner: only Zomato, Blinkit, District and Bistro get the discounts.", "Fuel, wallets, rent, tax, insurance, jewellery, education, utilities, gaming and EMI earn nothing. Mastercard or RuPay." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://nsearchives.nseindia.com/corporate/SBICARDS_15102026150353_SEfilingpressreleaseoct2026.pdf"
}, {
 id: "flipkartsbi",
 name: "Flipkart SBI Card",
 short: "Flipkart SBI",
 bank: "SBI",
 cur: "cash",
 fee: 500,
 waiver: 35e4,
 status: "open",
 a: "#2874f0",
 b: "#0b2552",
 fx: 4.13,
 pools: {
  FM: {
   cap: 1333,
   label: "7.5% on Myntra, ₹4,000 a quarter"
  },
  FK: {
   cap: 1333,
   label: "5% on Flipkart and Shopsy, ₹4,000 a quarter"
  },
  FC: {
   cap: 1333,
   label: "5% on Cleartrip, ₹4,000 a quarter"
  },
  FP: {
   cap: 1333,
   label: "4% on Uber, Zomato, Netmeds and PVR, ₹4,000 a quarter"
  }
 },
 r: Object.assign(base(1, "1% elsewhere, uncapped", [ "amazon", "online", "electronics", "swiggy", "dining", "offline", "telecom" ]), {
  flipkart: [ {
   r: 7.5,
   sh: .3,
   via: "7.5% on Myntra (₹4,000 a quarter); the plan assumes about 30% of this spend is on Myntra",
   p: {
    FM: 7.5
   }
  }, {
   r: 5,
   via: "5% on Flipkart and Shopsy (₹4,000 a quarter)",
   p: {
    FK: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  grocery: [ {
   r: 5,
   via: "5% on Flipkart Minutes and Flipkart groceries (inside the Flipkart cap)",
   p: {
    FK: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  flights: [ {
   r: 5,
   via: "5% on Cleartrip",
   p: {
    FC: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  hotels: [ {
   r: 5,
   via: "5% on Cleartrip",
   p: {
    FC: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  zomato: [ {
   r: 4,
   via: "4% on Zomato, a partner merchant",
   p: {
    FP: 4
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  transport: [ {
   r: 4,
   via: "4% on Uber, a partner merchant",
   p: {
    FP: 4
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  medical: [ {
   r: 4,
   via: "4% on Netmeds, a partner merchant",
   p: {
    FP: 4
   }
  }, {
   r: 1,
   via: "1%"
  } ]
 }),
 perks: "7.5% Myntra, 5% Flipkart and Cleartrip, 4% partners; each with ₹4,000 a quarter; fee waived at ₹3.5L",
 notes: [ "Caps are per quarter; the planner spreads each one evenly over the months.", "Fuel, wallets, vouchers, rent, government, education, jewellery, insurance, gaming and EMI earn nothing.", "The partner list can change; check the SBI Card offer page." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/rewards/flipkart-sbi-card.page"
}, {
 id: "eazydiner",
 name: "EazyDiner IndusInd Bank",
 short: "EazyDiner IndusInd",
 bank: "IndusInd",
 cur: "cash",
 fee: 2999,
 status: "open",
 a: "#d62e4b",
 b: "#3d0a14",
 fx: 4.13,
 pools: {
  ED: {
   cap: 2e3,
   label: "25% off via PayEazy, ₹2,000 a month (₹5,000 after ₹30,000 non-dining spend the month before)"
  }
 },
 r: {
  dining: [ {
   r: 25,
   opt: "payeazy",
   via: "25% off the bill via PayEazy in the EazyDiner app, up to ₹1,000 a bill; only at PayEazy restaurants. Upper estimate: assumes your dining is split into bills of ₹4,000 or less",
   p: {
    ED: 25
   }
  } ],
  flights: [ {
   r: 1,
   via: "10 points per ₹100 on travel at ₹0.10 a point"
  } ],
  hotels: [ {
   r: 1,
   via: "10 points per ₹100 on travel at ₹0.10 a point"
  } ]
 },
 perks: "25% off at PayEazy restaurants (₹2,000 a month, ₹5,000 with ₹30,000 other spend the month before); EazyDiner Prime",
 notes: [ "The discount works only when you pay through PayEazy at participating restaurants; elsewhere dining earns nothing.", "Since July 2025 dining earns no points and the card has no lounge visits. Renewal fee ₹2,999 + GST, partly offset by a Postcard Hotels voucher (not counted)." ]
}, {
 id: "tataneu",
 name: "Tata Neu Infinity HDFC",
 short: "Tata Neu Infinity",
 bank: "HDFC",
 cur: "neu",
 fee: 1499,
 waiver: 3e5,
 status: "open",
 upi: 1,
 optSwitch: {
  k: "neupass",
  t: "NeuPass / Tata Neu Rewards membership active",
  d: "Adds HDFC's extra 5% NeuCoins only on eligible Tata brand purchases paid with this card in the Tata Neu app (BigBasket, Croma, IHCL hotels). Not on Tata Pay bills, Tanishq, Cult.fit, Air India or Tata Play. Your Tata Neu and partner accounts must use the card's registered mobile number; some partners need activation in Tata Neu first, and enrolment can take up to 45 working days after the card is issued."
 },
 a: "#3d2659",
 b: "#140b22",
 fx: 2.36,
 pools: {
  NU: {
   cap: 500,
   label: "UPI NeuCoins, 500 a month"
  },
  NI: {
   cap: 2e3,
   label: "Insurance NeuCoins, 2,000 a month"
  },
  NL: {
   cap: 2e3,
   label: "Utility NeuCoins, 2,000 a month"
  },
  NT: {
   cap: 2e3,
   label: "Telecom NeuCoins, 2,000 a month"
  },
  TN: {
   cap: 7500,
   oneOffCap: 3e4,
   label: "Tanishq eligible-spend cap: annual limit averaged monthly; one-off view assumes fresh period"
  }
 },
 r: Object.assign(base(1.5, "1.5% on non-Tata spends", [ "amazon", "flipkart", "online", "swiggy", "zomato", "dining", "offline" ]), {
  flights: [ {
   r: 5,
   via: "5% on Air India or Air India Express booked in Tata Neu"
  }, {
   r: 1.5,
   via: "1.5%"
  } ],
  hotels: [ {
   r: 5,
   optR: {
    k: "neupass",
    r: 10
   },
   via: "5% on Taj, Vivanta, SeleQtions or Ginger (IHCL) booked in Tata Neu; 10% with NeuPass switched on"
  }, {
   r: 1.5,
   via: "1.5% on other hotels"
  } ],
  grocery: [ {
   r: 5,
   optR: {
    k: "neupass",
    r: 10
   },
   via: "5% on BigBasket in Tata Neu, paid with this card; 10% with NeuPass switched on"
  }, {
   r: 1.5,
   via: "1.5%; grocery stops at 2,000 NeuCoins a month",
   cap: 133e3
  } ],
  electronics: [ {
   r: 5,
   optR: {
    k: "neupass",
    r: 10
   },
   via: "5% at Croma via Tata Neu; 10% with NeuPass switched on"
  }, {
   r: 1.5,
   via: "1.5%"
  } ],
  samsung: [ {
   r: 1.5,
   via: "1.5% on non-Tata brand spend; Croma-only 5% does not apply"
  } ],
  samsungStore: [ {
   r: 1.5,
   via: "1.5% base on a Samsung physical-store purchase; Croma-only 5% does not apply"
  } ],
  upi: [ {
   r: 1.5,
   via: "1.5% through the Tata Neu UPI ID",
   p: {
    NU: 1.5
   }
  }, {
   r: .5,
   via: "0.5% through other UPI apps; all UPI NeuCoins share the 500 a month cap",
   p: {
    NU: .5
   }
  } ],
  insurance: [ {
   r: 1.5,
   via: "1.5% through Tata Neu bill pay; 2,000 NeuCoins a month",
   p: {
    NI: 1.5
   }
  } ],
  utilities: [ {
   r: 1.5,
   via: "1.5% through Tata Neu bill pay; 2,000 NeuCoins a month",
   p: {
    NL: 1.5
   }
  } ],
  telecom: [ {
   r: 1.5,
   via: "1.5% through Tata Neu bill pay; 2,000 NeuCoins a month",
   p: {
    NT: 1.5
   }
  } ]
 }),
 perks: "Domestic lounges need ₹50,000 of spend a quarter",
 notes: [ "From 25 Nov 2026 NeuCoins earned on this card are not credited automatically: claim them in the Tata Neu app (NeuCard, Claim NeuCoins) about 7 working days after each statement, at least 100 at a time, up to 3 claims a day. Unclaimed coins expire 12 months after the statement.", "Since 1 May 2026 the 5% applies only when this card itself pays.", "Tanishq is excluded from the separate NeuPass additional 5%; the modeled route is 5% NeuCoins at face value only for eligible non-EMI spend. Quarterly/yearly eligibility limits, Merchant IDs and channel can change the actual award.", "Some sources show 5% on insurance via Tata Neu; the ledger uses the HDFC FAQ figure of 1.5%.", "NeuPass adds 5% more NeuCoins on eligible Tata brand purchases paid with this card. The planner adds it only when you switch on NeuPass / Tata Neu Rewards membership, and only on BigBasket, Croma and IHCL hotels. Air India Express in Tata Neu also qualifies, but Air India does not, so flights stay at 5%. HDFC excludes Tata Pay bills, Tanishq, Cult.fit, Air India and Tata Play (HDFC product page, checked 12 Dec 2026)." ],
 source: "https://www.hdfc.bank.in/credit-cards/tata-neu-infinity-hdfc-bank-credit-card/value-chart"
}, {
 source: "https://www.hdfc.bank.in/credit-cards",
 id: "marriott",
 name: "HDFC Marriott Bonvoy",
 short: "Marriott Bonvoy",
 bank: "HDFC",
 cur: "marriott",
 fee: 3e3,
 renewPts: 15e3,
 stayChain: "marriott",
 status: "open",
 a: "#5a2a2a",
 b: "#1f0d0d",
 fx: 4.13,
 r: Object.assign(base(4 / 3, "2 Bonvoy points per ₹150", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "telecom", "offline", "utilities", "insurance" ]), {
  hotels: [ {
   r: 16 / 3,
   via: "8 points per ₹150 at Marriott Bonvoy hotels; up to ₹10L a month",
   cap: 1e6
  }, {
   r: 8 / 3,
   via: "4 points per ₹150 on other travel; up to ₹5L a month",
   cap: 5e5
  } ],
  flights: [ {
   r: 8 / 3,
   via: "4 points per ₹150 on travel"
  } ],
  dining: [ {
   r: 8 / 3,
   via: "4 points per ₹150 on dining"
  } ],
  grocery: [ {
   r: 4 / 3,
   via: "2 points per ₹150; up to ₹1.5L a month",
   cap: 15e4
  } ],
  intl: [ {
   r: 4 / 3,
   via: "Card abroad with the Global Value Programme: 1% back up to ₹1,000 a cycle (₹199 + GST a year; enrol first)",
   fx: 1,
   fxr: 3.13,
   cap: 1e5
  }, {
   r: 4 / 3,
   fx: 1,
   via: "2 points per ₹150 abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 6e5,
  pts: 15e3,
  stay: 1,
  label: "Free night award (up to 15,000 points) at ₹6L"
 }, {
  at: 9e5,
  pts: 15e3,
  stay: 1,
  label: "Another free night at ₹9L"
 }, {
  at: 15e5,
  pts: 15e3,
  stay: 1,
  label: "Another free night at ₹15L"
 } ],
 perks: "Silver Elite and 10 elite night credits; a free night award on each renewal (from 1 Oct 2026 the welcome night arrives only once the fee is paid)",
 notes: [ "The free nights are the card: earn rates are low, so route only the spend that reaches the next free night.", "A free night is valued here at 15,000 Bonvoy points; Marriott allows top-ups to 25,000, but HDFC's terms still say 15,000." ]
}, {
 id: "epm",
 name: "ICICI Emeralde Private Metal",
 short: "EPM",
 bank: "ICICI",
 cur: "icici",
 fee: 12499,
 waiver: 1e6,
 renewPts: 12500,
 checked: "2026-11-22",
 status: "gated",
 gate: "icici",
 a: "#1e3c35",
 b: "#08130f",
 fx: 2.36,
 pools: {
  IS: {
   cap: 18e3,
   label: "iShop bonus pool, 18,000 points a month (10,000 a day)"
  },
  UG: {
   cap: 1e3,
   label: "Utilities and government payments, 1,000 points a cycle"
  }
 },
 r: Object.assign(base(3, "Base 6 points per ₹200", [ "zomato", "dining", "telecom", "offline" ]), {
  flights: [ {
   r: 18,
   via: "iShop flights 6X",
   p: {
    IS: 15
   }
  }, {
   r: 3,
   via: "Direct, base"
  } ],
  hotels: [ {
   r: 36,
   via: "iShop hotels 12X",
   p: {
    IS: 33
   }
  }, {
   r: 3,
   via: "Direct, base"
  } ],
  intl: [ {
   r: 3,
   via: "Card abroad, 2% + GST markup",
   fx: 1
  } ],
  amazon: [ {
   r: 18,
   fee: 2.5,
   via: "Amazon e-Pay voucher on iShop, 6X, less the 2.5% card processing fee",
   cap: 12e3,
   p: {
    IS: 15
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 18,
   fee: 2.5,
   via: "Flipkart voucher on iShop, 6X, less the 2.5% card processing fee",
   cap: 12e3,
   p: {
    IS: 15
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  online: [ {
   r: 18,
   via: "Tata CLiQ and other no-fee vouchers on iShop, 6X",
   cap: 3e4,
   p: {
    IS: 15
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  electronics: [ {
   r: 18,
   via: "Croma voucher on iShop, 6X, no fee",
   cap: 1e5,
   p: {
    IS: 15
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  swiggy: [ {
   r: 3,
   via: "Pay direct: Swiggy vouchers on iShop are 1X plus a fee"
  } ],
  zomato: [ {
   r: 18,
   via: "Blinkit voucher on iShop, 6X (monthly limit not confirmed by ICICI)",
   cap: 2e3,
   p: {
    IS: 15
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  grocery: [ {
   r: 18,
   via: "BigBasket voucher on iShop, 6X (monthly limit not confirmed by ICICI)",
   cap: 2e3,
   p: {
    IS: 15
   }
  }, {
   r: 3,
   via: "Direct; 1,000 points a cycle cap",
   cap: 33333
  } ],
  utilities: [ {
   r: 3,
   via: "Direct; 1,000 points a cycle cap, shared with government payments",
   p: {
    UG: 3
   }
  } ],
  insurance: [ {
   r: 3,
   via: "Direct; 5,000 points a cycle cap",
   cap: 166667
  } ],
  education: [ {
   r: 3,
   via: "Direct; 1,000 points a cycle cap",
   cap: 33333
  } ],
  govt: [ {
   r: 3,
   via: "Counted as a utility payment since Feb 2024; shares the utilities cap of 1,000 points a cycle",
   p: {
    UG: 3
   }
  } ]
 }),
 ms: [ {
  at: 8e5,
  cash: 6e3,
  label: "Two EaseMyTrip vouchers at ₹8L a year (valued at ₹3,000 each)"
 } ],
 perks: "Unlimited lounges for primary and add-on cards; BookMyShow offer needs ₹25,000 of spend the previous quarter",
 notes: [ "Complimentary air accident and related insurance (including cancellation cover) ends on 15 Dec 2026. Card replacement costs ₹300 + GST from 11 Dec 2026.", "Amazon Pay, Swiggy, Tanishq and Kalyan vouchers on iShop dropped from 6X to 1X. Current iShop FAQ lists a 2.5% processing fee on select card-paid Amazon e-Pay, Flipkart and Swiggy Money vouchers; NetBanking has no such fee.", "The model subtracts 2.5% only on the selected accelerated Amazon/Flipkart route. A ₹99 + GST fee applies when reward points are redeemed in a transaction and is not modeled.", "Fee waived at ₹10 lakh; otherwise 12,500 points come back on payment.", "Earns nothing on fuel, rent and wallet loads. ICICI has counted government payments as utilities since 5 Feb 2024, so they earn inside the utilities cap." ],
 source: "https://www.icici.bank.in/personal-banking/cards/credit-card/emeralde-private-metal-credit-card"
}, {
 id: "timesblack",
 name: "ICICI Times Black",
 short: "Times Black",
 bank: "ICICI",
 cur: "icici",
 fee: 2e4,
 waiver: 25e5,
 status: "gated",
 gate: "icici",
 a: "#2a2a2e",
 b: "#0b0b0d",
 fx: 1.76,
 pools: {
  IS: {
   cap: 15e3,
   label: "iShop bonus pool, 15,000 points a month (8,000 a day)"
  },
  CC: {
   cap: 5e3,
   label: "Insurance, utilities, education and government share 5,000 points a month"
  }
 },
 r: Object.assign(base(2, "2 points per ₹100", [ "zomato", "dining", "telecom", "offline" ]), {
  flights: [ {
   r: 12,
   via: "iShop flights 6X",
   p: {
    IS: 10
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  hotels: [ {
   r: 24,
   via: "iShop hotels 12X",
   p: {
    IS: 22
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  intl: [ {
   r: 2.5,
   fx: 1,
   via: "2.5 points per ₹100 abroad; 1.49% + GST markup"
  } ],
  amazon: [ {
   r: 12,
   fee: 2.5,
   via: "Amazon e-Pay voucher on iShop, 6X, less the 2.5% card processing fee",
   cap: 12e3,
   p: {
    IS: 10
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 12,
   fee: 2.5,
   via: "Flipkart voucher on iShop, 6X, less the 2.5% card processing fee",
   cap: 12e3,
   p: {
    IS: 10
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  online: [ {
   r: 12,
   via: "Tata CLiQ and other no-fee vouchers on iShop, 6X",
   cap: 3e4,
   p: {
    IS: 10
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  electronics: [ {
   r: 12,
   via: "Croma voucher on iShop, 6X, no fee",
   cap: 1e5,
   p: {
    IS: 10
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  swiggy: [ {
   r: 2,
   via: "Pay direct: Swiggy vouchers on iShop are 1X plus a fee"
  } ],
  zomato: [ {
   r: 12,
   via: "Blinkit voucher on iShop, 6X (monthly limit not confirmed by ICICI)",
   cap: 2e3,
   p: {
    IS: 10
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  grocery: [ {
   r: 12,
   via: "BigBasket voucher on iShop, 6X (monthly limit not confirmed by ICICI)",
   cap: 2e3,
   p: {
    IS: 10
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  utilities: [ {
   r: 2,
   via: "Inside the shared 5,000-point monthly cap",
   p: {
    CC: 2
   }
  } ],
  insurance: [ {
   r: 2,
   via: "Inside the shared 5,000-point monthly cap",
   p: {
    CC: 2
   }
  } ],
  education: [ {
   r: 2,
   nm: 1,
   via: "Shared cap; nothing via CRED or other apps; does not count toward the fee waiver",
   p: {
    CC: 2
   }
  } ],
  govt: [ {
   r: 2,
   fee: 1,
   nm: 1,
   via: "Shared cap; about 1% portal fee; does not count toward the fee waiver",
   p: {
    CC: 2
   }
  } ]
 }),
 ms: [ {
  at: 2e5,
  cash: 6e3,
  label: "₹10,000 Klook voucher at ₹2L (valued at ₹6,000)"
 }, {
  at: 5e5,
  cash: 6e3,
  label: "₹10,000 mobility or WeWork voucher at ₹5L (valued at ₹6,000)"
 }, {
  at: 1e6,
  cash: 6e3,
  label: "₹10,000 Tata CLiQ Luxury voucher at ₹10L (valued at ₹6,000)"
 }, {
  at: 2e6,
  cash: 12e3,
  label: "₹20,000 Lohono or Ayatana stay at ₹20L (valued at ₹12,000)"
 } ],
 perks: "Invite-only for ICICI wealth clients; the ₹20,000 + GST joining fee is never waived",
 notes: [ "Complimentary air accident and related insurance (including cancellation cover) ends on 15 Dec 2026. Card replacement costs ₹300 + GST from 11 Dec 2026.", "Points are worth up to ₹1 on iShop vouchers or move 1:1 to Air India Maharaja Club; ₹0.40 as cashback.", "Amazon Pay, Swiggy, Kalyan, Tanishq and Reliance Jewels vouchers earn base only since about 1 Feb 2026. Current iShop FAQ lists a 2.5% processing fee for select card-paid Amazon e-Pay, Flipkart and Swiggy Money vouchers; NetBanking has no such fee.", "A ₹99 + GST fee applies when reward points are redeemed in a transaction and is not modeled. Fuel, rent, wallet loads and EMIs earn nothing; points lapse after 365 days without card use." ],
 source: "https://www.icici.bank.in/ishop/faqs"
}, {
 id: "amazonpay",
 name: "Amazon Pay ICICI",
 short: "Amazon Pay ICICI",
 bank: "ICICI",
 cur: "cash",
 fee: 0,
 status: "open",
 a: "#30353f",
 b: "#11141a",
 fx: 2.35,
 r: Object.assign(base(1, "1% elsewhere", [ "flights", "hotels", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline" ]), {
  amazon: [ {
   r: 5,
   prime: 1,
   via: "5% on Amazon for Prime members (3% without)"
  } ],
  utilities: [ {
   r: 2,
   via: "2% on bills through Amazon Pay"
  } ],
  telecom: [ {
   r: 2,
   via: "2% on recharges through Amazon Pay"
  } ],
  insurance: [ {
   r: 2,
   via: "2% on premiums through Amazon Pay"
  } ],
  intl: [ {
   r: 0,
   fx: 1,
   via: "No cashback abroad since 11 Oct 2025; 1.99% + GST markup"
  } ],
  jewel: []
 }),
 perks: "Lifetime free",
 notes: [ "Flights and hotels booked through Amazon no longer earn 5%.", "No rewards on gold, silver and other precious metals, tax payments, EMI purchases on Amazon, rent or fuel." ],
 source: "https://www.icici.bank.in/content/dam/icicibank/india/managed-assets/revamp-page-images/docs/pdf/tc-for-amazon-pay-credit-card.pdf",
 checked: "2026-11-22"
}, {
 id: "travelone",
 name: "HSBC TravelOne",
 short: "TravelOne",
 bank: "HSBC",
 cur: "hsbc",
 fee: 4999,
 waiver: 8e5,
 status: "open",
 a: "#34343a",
 b: "#101012",
 fx: 4.13,
 pools: {
  TW: {
   cap: 18e3,
   label: "Travel with Points bonus, 18,000 accelerated points a month on this card (about ₹90,000 of hotels)"
  }
 },
 r: Object.assign(base(2, "Base 2 points per ₹100", SHOP), {
  flights: [ {
   r: 16,
   via: "Travel with Points 4X; ₹300 domestic or ₹700 international fee per passenger-leg, similar to the convenience fee airline and travel sites charge, so not deducted",
   p: {
    TW: 12
   }
  }, {
   r: 4,
   via: "Airline site or travel site, 4 points per ₹100"
  } ],
  hotels: [ {
   r: 24,
   via: "Travel with Points 6X",
   p: {
    TW: 20
   }
  }, {
   r: 4,
   via: "Travel site such as MakeMyTrip, 4 points per ₹100 (booking direct with the hotel earns 2)"
  } ],
  intl: [ {
   r: 4,
   via: "Card abroad, 4 points; 3.5% + GST markup",
   fx: 1
  } ]
 }),
 ms: [ {
  at: 12e5,
  pts: 1e4,
  label: "10,000 points at ₹12L a year"
 } ],
 perks: "Fee waived at ₹8L across primary and add-on cards over the card year (from 31 Jul 2026)",
 notes: [ "HSBC's card page confirms 4 points per ₹100 on airlines, travel sites and foreign currency, and 2 on everything else. Travel with Points bookings count as travel-site spend, so 4X flights = 16 and 6X hotels = 24 points per ₹100. Confirmed by a real booking (Oct 2026): ₹60,000 of hotels credited about 12,000 accelerated points, i.e. 20 bonus per ₹100 on top of base.", "The 18,000-point monthly cap applies to the accelerated (bonus) points only: about ₹90,000 of hotels or ₹1.5L of flights a month.", "Earns nothing on utilities, fuel, insurance, education, government, rent, wallets and jewellery.", "Accelerated travel and forex points are capped at 50,000 a month.", "Travel with Points charges ₹300 per passenger-leg domestic and ₹700 international. Airline and travel sites usually charge a similar convenience fee, so it is not deducted. Compare the portal fare with the airline's own fare before booking; a higher portal fare costs more than the fee.", "Points convert to airline miles 1:1 instantly in the HSBC app." ],
 source: "https://www.hsbc.bank.in/credit-cards/rewards/travel-rewards/"
}, {
 id: "premier",
 name: "HSBC Premier",
 short: "HSBC Premier",
 bank: "HSBC",
 cur: "hsbc",
 fee: 2e4,
 relWaived: 1,
 status: "gated",
 gate: "hsbcPremier",
 a: "#5c1324",
 b: "#1a050b",
 fx: 1.17,
 pools: {
  TW: {
   cap: 18e3,
   label: "Travel with Points bonus, 18,000 accelerated points a month on this card"
  },
  SC: {
   cap: 3e3,
   label: "Special categories, ₹1L a month shared"
  }
 },
 r: Object.assign(base(3, "Base 3 points per ₹100", SHOP), {
  flights: [ {
   r: 18,
   via: "Travel with Points 6X; ₹300 domestic or ₹700 international fee per passenger-leg, similar to the convenience fee airline and travel sites charge, so not deducted",
   p: {
    TW: 15
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  hotels: [ {
   r: 36,
   via: "Travel with Points 12X",
   p: {
    TW: 33
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  intl: [ {
   r: 3,
   via: "Card abroad, 0.99% + GST markup",
   fx: 1
  } ],
  insurance: [ {
   r: 3,
   via: "Special-category bucket, ₹1L a month shared",
   p: {
    SC: 3
   }
  } ],
  utilities: [ {
   r: 3,
   via: "Special-category bucket",
   p: {
    SC: 3
   }
  } ],
  education: [ {
   r: 3,
   via: "Special-category bucket",
   p: {
    SC: 3
   }
  } ],
  govt: [ {
   r: 3,
   fee: 1,
   via: "Special-category bucket; ~1% portal fee",
   p: {
    SC: 3
   }
  } ],
  jewel: [ {
   r: 3,
   via: "Special-category bucket (jewellery shares the ₹1L a month cap)",
   p: {
    SC: 3
   }
  } ]
 }),
 perks: "₹12,000 joining fee after activation; ₹20,000 renewal fee waived for Premier customers; unlimited lounges; 20,000 welcome points",
 notes: [ "Insurance, utilities, tax, education, rent, jewellery, wallet loads and similar share one ₹1 lakh monthly bucket at 3 points per ₹100 (HSBC's own terms PDF could not be read; this follows two trackers).", "Travel with Points charges ₹300 per passenger-leg domestic and ₹700 international. Airline and travel sites usually charge a similar convenience fee, so it is not deducted. Compare the portal fare with the airline's own fare before booking; a higher portal fare costs more than the fee.", "Travel with Points 12X hotels and 6X flights are listed to 31 Dec 2026; the 18,000-point monthly cap on accelerated (bonus) points counts on each card separately.", "Fuel earns nothing." ],
 source: "https://www.hsbc.bank.in/credit-cards/rewards/travel-rewards/"
}, {
 id: "liveplus",
 name: "HSBC Live+",
 short: "Live+",
 bank: "HSBC",
 cur: "cash",
 fee: 999,
 waiver: 2e5,
 waiverGt: 1,
 checked: "2026-12-04",
 status: "open",
 a: "#17594f",
 b: "#062521",
 fx: 2.35,
 pools: {
  LV: {
   cap: 1200,
   label: "10% cashback, ₹1,200 a month shared"
  }
 },
 r: Object.assign(base(1.5, "1.5% everywhere else", [ "flights", "hotels", "amazon", "flipkart", "telecom", "offline" ]), {
  electronics: [ {
   r: 10,
   p: {
    LV: 10
   },
   via: "10% when the shop is coded as an electronics store (MCC 5732), inside the shared ₹1,200 cap; Amazon, Flipkart and Myntra stay at 1.5%"
  }, {
   r: 1.5,
   via: "1.5% if the shop uses another code"
  } ],
  swiggy: [ {
   r: 10,
   via: "10% food delivery",
   p: {
    LV: 10
   }
  } ],
  zomato: [ {
   r: 10,
   via: "10% food delivery and quick commerce",
   p: {
    LV: 10
   }
  } ],
  dining: [ {
   r: 10,
   via: "10% dining",
   p: {
    LV: 10
   }
  } ],
  grocery: [ {
   r: 10,
   via: "10% groceries",
   p: {
    LV: 10
   }
  } ],
  utilities: [ {
   r: 10,
   via: "10% utilities (since 26 Jul 2026)",
   p: {
    LV: 10
   }
  } ],
  online: [ {
   r: 10,
   via: "10% non-marketplace shopping",
   p: {
    LV: 10
   }
  } ],
  jewel: []
 }),
 perks: "Live+ dining programme adds up to 15% off at partner restaurants",
 notes: [ "Fuel earns ₹250 once a quarter after ₹10,000 of contactless fuel spend (not modelled). Hospitals and local transit earn nothing from 26 Jul 2026.", "One ₹1,200 monthly cap covers every 10% category, about ₹12,000 of spend. Spend in those categories beyond the cap earns nothing more; the 1.5% is only for other categories (HSBC's own worked example, checked 4 Dec 2026).", "Since 26 Jul 2026: no cashback on hospitals or local transit, and no 1.5% on spends abroad. HSBC has not said the 10% shopping rate applies abroad, so the planner does not assume it.", "Electronics earns 10% only when the shop's merchant code is 5732 (electronics stores); the planner counts your electronics spend that way and keeps Amazon, Flipkart and Myntra at 1.5%.", "Fuel earns ₹250 once a quarter after ₹10,000 of contactless fuel spend in that quarter. The planner cannot model a quarterly rule, so fuel shows nothing." ],
 source: "https://www.hsbc.bank.in/credit-cards/products/live-plus/"
}, {
 id: "rupaycb",
 name: "HSBC RuPay Cashback",
 short: "RuPay Cashback",
 bank: "HSBC",
 cur: "cash",
 fee: 499,
 waiver: 2e5,
 waiverGt: 1,
 checked: "2026-12-04",
 status: "open",
 upi: 1,
 a: "#4d2c6d",
 b: "#1a0f2a",
 fx: 0,
 // E3 (Ankit, 12 Dec: "RuPay Cashback you can restrict"): the 0% offer ends on its stated date
 dated: [ {
  from: "2027-02-01",
  set: {
   fx: 4.13
  },
  why: "HSBC's 0% forex markup offer ends on 31 Jan 2027 (HSBC page, checked 4 Dec 2026); the usual 3.5% + GST is assumed after that."
 } ],
 pools: {
  RC: {
   cap: 400,
   label: "Cashback cap, ₹400 a month"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "amazon", "flipkart", "online", "electronics", "telecom", "offline" ].forEach((a => {
   e[a] = [ {
    r: 1,
    via: "1%",
    p: {
     RC: 1
    }
   } ];
  })), e;
 })(), {
  swiggy: [ {
   r: 10,
   via: "10% food (card or UPI)",
   p: {
    RC: 10
   }
  } ],
  zomato: [ {
   r: 10,
   via: "10% food and grocery (card or UPI)",
   p: {
    RC: 10
   }
  } ],
  dining: [ {
   r: 10,
   via: "10% dining (card or UPI)",
   p: {
    RC: 10
   }
  } ],
  grocery: [ {
   r: 10,
   via: "10% groceries (card or UPI)",
   p: {
    RC: 10
   }
  } ],
  upi: [ {
   r: 1,
   via: "1% on other UPI",
   p: {
    RC: 1
   }
  } ]
 }),
 perks: "8 domestic and 2 international lounge visits a year on a ₹499 card",
 notes: [ "All cashback shares one ₹400 monthly cap.", "0% forex markup is itself an offer that runs until 31 January 2027 (HSBC page, checked 4 Dec 2026); expect the usual 3.5% + GST markup after that unless HSBC extends it. The same offer adds 5% cashback (up to ₹15,000 a calendar month) on international card-machine (POS) spends, outside the ₹400 cap; not modelled, because it covers shop payments abroad only and ends with the offer.", "Fuel, wallet loads, rent, insurance, education, government, jewellery and EMI earn nothing." ],
 source: "https://www.hsbc.bank.in/credit-cards/products/rupay-cashback-credit-card/"
}, {
 id: "flipkartaxis",
 name: "Flipkart Axis Bank",
 short: "Flipkart Axis",
 bank: "Axis",
 cur: "cash",
 fee: 500,
 waiver: 35e4,
 checked: "2026-11-22",
 status: "open",
 a: "#1e3762",
 b: "#0a1428",
 fx: 4.13,
 pools: {
  FK: {
   cap: 1333,
   label: "5% on Flipkart, ₹4,000 a quarter"
  },
  FC: {
   cap: 1333,
   label: "5% on Cleartrip, its own ₹4,000 a quarter"
  },
  FM: {
   cap: 1333,
   label: "7.5% on Myntra, its own ₹4,000 a quarter"
  }
 },
 r: Object.assign(base(1, "1% elsewhere", [ "amazon", "online", "electronics", "zomato", "dining", "grocery", "offline" ]), {
  flipkart: [ {
   r: 7.5,
   sh: .3,
   via: "7.5% on Myntra (₹4,000 a quarter); the plan assumes about 30% of this spend is on Myntra",
   p: {
    FM: 7.5
   }
  }, {
   r: 5,
   via: "5% on Flipkart",
   p: {
    FK: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  flights: [ {
   r: 5,
   via: "5% on Cleartrip",
   p: {
    FC: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  hotels: [ {
   r: 5,
   via: "5% on Cleartrip",
   p: {
    FC: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  swiggy: [ {
   r: 4,
   via: "4% on Swiggy, a preferred merchant, no cap"
  } ],
  transport: [ {
   r: 4,
   via: "4% on Uber, a preferred merchant, no cap"
  }, {
   r: 1,
   via: "1% on other rides"
  } ]
 }),
 perks: "4% uncapped on Swiggy, Uber, PVR and FITPASS; fee waived at ₹3.5 lakh",
 notes: [ "Flipkart, Cleartrip and Myntra each have their own cashback cap of ₹4,000 a statement quarter.", "Fuel, utilities, telecom, jewellery, insurance, rent, wallet loads, education, government, gift cards and tolls earn nothing.", "The preferred-merchant list comes from Flipkart's card FAQ and can change." ],
 source: "https://www.axis.bank.in/cards/credit-card/flipkart-axisbank-credit-card"
}, {
 source: "https://www.sbicard.com/en/personal/credit-cards.html",
 id: "sbicb",
 name: "SBI Cashback",
 short: "SBI Cashback",
 bank: "SBI",
 cur: "cash",
 fee: 999,
 waiver: 2e5,
 checked: "2026-11-22",
 status: "open",
 a: "#174b6b",
 b: "#071c2a",
 fx: 4.13,
 pools: {
  SO: {
   cap: 2e3,
   label: "5% online, ₹2,000 a cycle"
  },
  SF: {
   cap: 2e3,
   label: "1% offline, ₹2,000 a cycle"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "flights", "hotels" ].forEach((a => {
   e[a] = [ {
    r: 5,
    via: "5% online",
    p: {
     SO: 5
    }
   } ];
  })), [ "dining", "grocery", "offline" ].forEach((a => {
   e[a] = [ {
    r: 1,
    via: "1% offline",
    p: {
     SF: 1
    }
   } ];
  })), e;
 })(), {
  rail: [],
  jewel: []
 }),
 perks: "Simple online cashback",
 notes: [ "Since 1 April 2026 the 5% stops at ₹2,000 a cycle (₹40,000 of online spend) and the 1% offline has its own ₹2,000 cap, so ₹4,000 a cycle at most; rent, utilities, insurance, fuel, wallet loads, education, railways, jewellery, gaming, tolls, government payments and EMI conversions earn nothing; the exclusions follow the merchant code, not how you pay.", "Abroad: the planner counts only 1% on foreign spends, the card-machine rate. Online foreign merchants can earn the 5% online rate, so a trip with mostly online bookings in foreign currency may earn more than shown." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ]
,
 source: "https://www.sbicard.com/sbi-card-en/assets/docs/pdf/ekit-tncs/cashback-tnc-ekit.pdf"
}, {
 id: "kiwi",
 name: "Kiwi RuPay (YES, AU or PNB)",
 short: "Kiwi",
 bank: "Kiwi",
 cur: "cash",
 fee: 0,
 status: "open",
 upi: 1,
 a: "#2f5b2b",
 b: "#0f200d",
 r: {
  upi: [ {
   r: 1.5,
   via: "1.5% on Scan & Pay in the Kiwi app, per full ₹100",
   cap: 66e3
  } ],
  online: [ {
   r: .5,
   via: "0.5% online"
  } ]
 },
 perks: "Lifetime free; the paid Kiwi Neon upgrade (listed separately) pays 2% rising to 5% with yearly spend",
 source: "https://gokiwi.in/rewards-policy",
 notes: [ "Monthly cap is 1% of your credit limit; the ledger assumes a ₹1 lakh limit." ]
}, {
 id: "kiwineon",
 name: "Kiwi RuPay with Neon",
 short: "Kiwi Neon",
 bank: "Kiwi",
 cur: "cash",
 fee: 999,
 status: "open",
 upi: 1,
 a: "#1f6b3a",
 b: "#0a2414",
 r: {
  upi: [ {
   r: 2,
   via: "2% on Scan & Pay with Neon, per full ₹100; regular cashback capped at 1% of your limit",
   cap: 5e4
  } ],
  online: [ {
   r: .5,
   via: "0.5% online"
  } ]
 },
 ms: [ {
  at: 5e4,
  cash: 500,
  label: "Tops up to 3% at ₹50,000 a year"
 }, {
  at: 1e5,
  cash: 1500,
  label: "Tops up to 4% at ₹1L a year"
 }, {
  at: 15e4,
  cash: 2500,
  label: "Tops up to 5% at ₹1.5L a year"
 } ],
 perks: "₹999 + GST a year; 2% Scan & Pay rising to 5% with yearly spend; one lounge visit at each milestone",
 source: "https://gokiwi.in/neon/neon2/",
 notes: [ "Milestone cashback is the tier rate on all eligible spend that year, less what you already earned, and is not limited by the 1%-of-limit cap. Spend above ₹1.5L also earns 5%, which the steps here do not add.", "The ledger assumes a ₹1 lakh limit (₹1,000 a month regular cap)." ]
}, {
 id: "supermoney",
 name: "Axis SuperMoney RuPay",
 short: "SuperMoney",
 bank: "Axis",
 cur: "cash",
 fee: 0,
 status: "open",
 upi: 1,
 a: "#3e3e70",
 b: "#14142a",
 fx: 4.13,
 pools: {
  SQ: {
   cap: 100,
   label: "3% on super.money app QR payments: ₹100 a cycle guaranteed"
  }
 },
 r: Object.assign(base(1, "1% uncapped", [ "offline", "online", "dining", "grocery", "flights", "hotels", "amazon", "flipkart", "electronics", "swiggy", "zomato", "medical", "transport", "subscriptions" ]), {
  upi: [ {
   r: 3,
   via: "3% on QR Scan & Pay in the super.money app; counted up to the guaranteed ₹100 a cycle",
   p: {
    SQ: 3
   }
  }, {
   r: 1,
   via: "1% on other UPI"
  } ],
  intl: [ {
   r: 1,
   fx: 1,
   via: "1% abroad; 3.5% + GST markup"
  } ]
 }),
 perks: "Lifetime free",
 notes: [ "The 3% on QR payments in the super.money app is capped at the cashback you earn on your other spends that cycle, with a ₹100 floor (since 1 Jan 2026). The model counts only the guaranteed ₹100; with more spend elsewhere the 3% can pay more.", "Transactions under ₹100 earn nothing.", "Utilities, telecom, fuel, jewellery, insurance, education, government, rent, wallet loads, gift cards, tolls and EMI earn nothing." ],
 source: "https://www.axis.bank.in/docs/default-source/default-document-library/credit-cards/axis-bank-supermoney-rupay-credit-card.pdf"
}, {
 source: "https://www.federal.bank.in/credit-cards",
 id: "scapia",
 name: "Scapia",
 short: "Scapia",
 bank: "Federal",
 issuers: "Federal Bank, BOBCARD or Axis Bank", // 13 Dec issue audit: shown as the issuer on card pages and /credit-cards
 cur: "scapia",
 fee: 0,
 checked: "2026-12-12",
 status: "open",
 upi: 1,
 a: "#2a4e5f",
 b: "#0c1b22",
 fx: 0,
 r: Object.assign(base(10, "10% in coins (₹0.20 each)", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ]), {
  flights: [ {
   r: 20,
   via: "20% in coins on Scapia app bookings"
  } ],
  hotels: [ {
   r: 20,
   via: "20% in coins on Scapia app bookings"
  } ],
  upi: [ {
   r: 5,
   via: "5% in coins on UPI of ₹500 or more"
  } ],
  intl: [ {
   r: 0,
   fx: 1,
   via: "No forex markup, but forex transactions earn no Scapia Coins"
  } ]
 }),
 perks: "No forex markup; unlimited domestic lounges once you spend about ₹20,000 in the previous billing cycle (cardholder only, no international lounges)",
 notes: [ '"Up to 20%" is in coins worth ₹0.20: 4% on Scapia travel, 2% everyday, 1% on UPI.', "Utilities and insurance stopped earning in February 2026; fuel, rent, wallet loads, education, government payments, EMIs and gift cards earn nothing either.", "Coins pay only for flights, hotels and buses booked in the Scapia app, and expire after 36 months.", "Issued by Federal Bank, BOBCARD and, since September 2026, Axis Bank. Apply opens Scapia's own application, where you pick the issuer. Scapia describes the same coin rules for all three; spends abroad earn no coins on any of them (Scapia's coin rules, checked 4 Dec 2026)." ]
}, {
 id: "rblxtra",
 name: "RBL IndianOil XTRA",
 short: "IndianOil XTRA",
 bank: "RBL",
 cur: "rblFuel",
 fee: 1500,
 waiver: 275e3,
 status: "open",
 a: "#6b4b14",
 b: "#241805",
 pools: {
  RF: {
   cap: 2e3,
   label: "Fuel Points cap, 2,000 a month"
  }
 },
 r: Object.assign(base(2, "2 Fuel Points per ₹100 on other spends", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline", "medical", "transport", "subscriptions" ]), {
  rail: [],
  fuel: [ {
   r: 15,
   pump: "iocl",
   via: "15 Fuel Points per ₹100 at eligible IndianOil stations; 1 point = ₹0.50",
   p: {
    RF: 15
   }
  } ]
 }),
 ms: [ {
  at: 3e5,
  pts: 4e3,
  label: "1,000 points for each quarter with ₹75,000 spend (all four quarters, ₹3L a year)"
 } ],
 perks: "3,000 welcome points; annual fee waived at ₹2.75L eligible spend",
 notes: [ "The model values fuel points only: 7.5% at the stated ₹0.50 eligible IndianOil fuel redemption value, capped at 2,000 points/month.", "Separate 1% surcharge waiver is capped at ₹200/month. Actual waiver depends on the surcharge charged; surcharge GST may remain payable and is not included. Check station MID/TID." ],
 source: "https://www.rbl.bank.in/personal-banking/cards/credit-cards/indianoil-rbl-bank-xtra-credit-card"
}, {
 id: "octane",
 name: "SBI BPCL Octane",
 short: "BPCL Octane",
 bank: "SBI",
 cur: "bpcl",
 fee: 1499,
 waiver: 2e5,
 status: "open",
 a: "#25445f",
 b: "#0b1722",
 pools: {
  BP: {
   cap: 2500,
   label: "BPCL bonus cap, 2,500 points per statement cycle"
  },
  OC: {
   cap: 7500,
   label: "Dining, grocery, departmental stores and movies, 7,500 points a month"
  }
 },
 r: Object.assign(base(1, "1 point per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "telecom", "offline" ]), {
  fuel: [ {
   r: 25,
   pump: "bpcl",
   via: "25 points per ₹100 at BPCL; 4 points = ₹1 fuel value",
   p: {
    BP: 25
   }
  } ],
  dining: [ {
   r: 10,
   via: "10 points per ₹100 on dining and movies",
   p: {
    OC: 10
   }
  }, {
   r: 1,
   via: "1 point per ₹100 after the cap"
  } ],
  grocery: [ {
   r: 10,
   via: "10 points per ₹100 on grocery and departmental stores",
   p: {
    OC: 10
   }
  }, {
   r: 1,
   via: "1 point per ₹100 after the cap"
  } ]
 }),
 ms: [ {
  at: 3e5,
  cash: 2e3,
  label: "₹2,000 e-gift voucher (Aditya Birla Fashion, Yatra or Hush Puppies) at ₹3L"
 } ],
 perks: "₹2,000 voucher at ₹3L a year; annual fee reversal at ₹2L",
 notes: [ "Reward points alone model to 6.25% at eligible BPCL fuel redemption, capped at 2,500 points (about ₹10,000 fuel). The separate 1% surcharge waiver applies only to eligible transactions up to ₹4,000 and is capped at ₹100 per statement cycle; surcharge taxes are not waived.", "Dining, grocery, departmental stores and movies earn 10 points per ₹100 up to 7,500 points a month; other spends earn 1 point per ₹100. Wallet, rent and EMI earn nothing." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/bpcl-sbi-card-octane.html"
}, {
 id: "powerplus",
 name: "IDFC FIRST Power+",
 short: "Power+",
 bank: "IDFC FIRST",
 cur: "idfcFuel",
 fee: 499,
 waiver: 15e4,
 checked: "2026-11-22",
 status: "open",
 fx: 0,
 upi: 1,
 a: "#5d2030",
 b: "#1f0910",
 pools: {
  PF: {
   cap: 2400,
   label: "HPCL fuel Reward Points cap, 2,400/month"
  },
  PG: {
   cap: 400,
   label: "Grocery and utility points, 400 a month"
  }
 },
 r: Object.assign(base(2, "3X: 3 points per ₹150, uncapped", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "telecom", "offline", "upi", "medical", "transport", "subscriptions" ]), {
  fuel: [ {
   r: 20,
   pump: "hpcl",
   via: "30 Reward Points per ₹150 at eligible HPCL stations; ₹0.25 per point",
   p: {
    PF: 20
   }
  } ],
  grocery: [ {
   r: 20,
   via: "30X on grocery, capped at 400 points a month",
   p: {
    PG: 20
   }
  }, {
   r: 2,
   via: "3X after the cap"
  } ],
  utilities: [ {
   r: 20,
   via: "30X on utilities, capped at 400 points a month",
   p: {
    PG: 20
   }
  } ],
  intl: [ {
   r: 2,
   fx: 1,
   via: "3 points per ₹150 abroad; 0% forex markup"
  } ]
 }),
 perks: "RuPay; separate Happy Coins are available for qualifying HP Pay fuel payments",
 notes: [ "This model shows up to 5% in bank Reward Points, capped at 2,400 points (₹600/month, about ₹12,000 fuel). The bank's \"up to 6.5%\" adds about 1.5% in HP Pay Happy Coins for paying through the HP Pay app; those are a separate currency and are not counted here.", "A 1% fuel fee applies if statement-cycle fuel spend exceeds ₹30,000. Monthly category totals cannot test that threshold or compute transaction-level fees, so the shown reward is before this possible fee. Minimum ₹150 transaction and authorized HPCL MID required." ],
 source: "https://www.idfcfirst.bank.in/credit-card/hpcl-power-fuel-credit-card"
}, {
 id: "iochdfc",
 name: "IndianOil HDFC Bank",
 short: "IndianOil HDFC",
 bank: "HDFC",
 cur: "iocFP",
 fee: 500,
 waiver: 5e4,
 cycleCap: 25e3,
 status: "open",
 a: "#e2582b",
 b: "#3a1508",
 pools: {
  IF: {
   cap: 150,
   label: "IndianOil Fuel Points, 150 a month (250 in the first 6 months)"
  },
  IG: {
   cap: 100,
   label: "Grocery Fuel Points, 100 a month"
  },
  IB: {
   cap: 100,
   label: "Bill payment Fuel Points, 100 a month"
  }
 },
 r: Object.assign(base(.67, "1 Fuel Point per ₹150", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "telecom", "offline", "upi" ]), {
  fuel: [ {
   r: 5,
   pump: "iocl",
   via: "5% back in Fuel Points at IndianOil; 150 points a month after the first 6 months",
   p: {
    IF: 5
   }
  } ],
  grocery: [ {
   r: 5,
   via: "5% back in Fuel Points on groceries; 100 points a month",
   p: {
    IG: 5
   }
  }, {
   r: .67,
   via: "1 Fuel Point per ₹150"
  } ],
  utilities: [ {
   r: 5,
   via: "5% back in Fuel Points on bill payments; 100 points a month",
   p: {
    IB: 5
   }
  }, {
   r: .67,
   via: "1 Fuel Point per ₹150"
  } ]
 }),
 perks: "Free IndianOil fuel from points (₹0.96 a point via XtraRewards); 1% surcharge waiver up to ₹250 a cycle",
 notes: [ "The 5% stops at 150 Fuel Points a month (about ₹3,000 of fuel) after the first 6 months; 250 points before that.", "Points are worth ₹0.96 only as IndianOil fuel; as statement credit they are worth ₹0.20.", "Fee of ₹500 is from comparison sites; HDFC's page lists the ₹50,000 first-year renewal waiver but leaves the fee blank." ],
 source: "https://hdfcbank.com/personal/credit_card/indianOil-hdfc-bank-credit-card"
}, {
 id: "axisioilprem",
 name: "Axis IndianOil Premium",
 short: "IOCL Premium",
 bank: "Axis",
 cur: "axisFuel",
 fee: 1e3,
 waiver: 3e4,
 status: "open",
 a: "#4b1a36",
 b: "#170714",
 fx: 4.13,
 pools: {
  IO: {
   cap: 600,
   label: "IOCL accelerated EDGE Miles, 600/month"
  }
 },
 r: Object.assign(base(.667, "1 EDGE Mile per ₹150", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "offline", "medical", "subscriptions" ]), {
  fuel: [ {
   r: 4,
   pump: "iocl",
   via: "6 EDGE Miles per ₹150 at registered IndianOil pumps; 1 mile = ₹1",
   p: {
    IO: 4
   }
  }, {
   r: .667,
   pump: "iocl",
   via: "Base 1 EDGE Mile per ₹150 above ₹15,000 eligible fuel spend"
  } ],
  grocery: [ {
   r: 1.333,
   cap: 5e3,
   via: "2 EDGE Miles per ₹150 at grocery and supermarkets, up to ₹5,000 a month"
  }, {
   r: .667,
   via: "1 EDGE Mile per ₹150"
  } ],
  intl: [ {
   r: .667,
   fx: 1,
   via: "1 EDGE Mile per ₹150 abroad; 3.5% + GST markup"
  } ]
 }),
 perks: "Annual fee ₹1,000 + GST; waived at ₹30,000 eligible annual spend (rent and wallet loads excluded)",
 notes: [ "Accelerated earning is capped at 600 total miles/month including base miles, over eligible fuel spend up to ₹15,000. The model does not include the separate surcharge waiver or verify the station terminal.", "Transport and tolls, utilities and telecom, insurance, education, government, wallet loads, rent and gold/jewellery earn nothing.", "The card terms say ₹1 lakh for the fee waiver, but the current product page and MITC say ₹30,000. Confirm with Axis.", "The terms value 1 EDGE Mile at ₹1, but only ₹0.20 when used on Travel EDGE bookings." ],
 source: "https://www.axisbank.com/docs/default-source/ld/terms-and-conditions-for-indianoil-axis-bank-premium-credit-card.pdf"
}, {
 id: "icicihpcl",
 name: "ICICI HPCL Super Saver",
 short: "HPCL Super Saver",
 bank: "ICICI",
 cur: "cash",
 fee: 500,
 waiver: 15e4,
 status: "open",
 a: "#78302c",
 b: "#210e0c",
 pools: {
  HC: {
   cap: 200,
   label: "HPCL cashback cap, ₹200/month"
  },
  HE: {
   cap: 100,
   label: "Daily essentials points, 400 a month (about ₹100)"
  }
 },
 r: Object.assign(base(.5, "2 Reward Points per ₹100 (about 0.5%)", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "offline", "medical", "transport", "subscriptions" ]), {
  fuel: [ {
   r: 4,
   pump: "hpcl",
   via: "4% cashback at HPCL; ₹200 monthly cap",
   p: {
    HC: 4
   }
  } ],
  grocery: [ {
   r: 5,
   via: "20 points per ₹100 on groceries and department stores (about 5%); 400 points a month",
   p: {
    HE: 5
   }
  }, {
   r: .5,
   via: "2 points per ₹100"
  } ],
  utilities: [ {
   r: 5,
   via: "20 points per ₹100 on utilities (about 5%); 400 points a month shared",
   p: {
    HE: 5
   }
  } ],
  intl: [ {
   r: .5,
   fx: 1,
   via: "2 points per ₹100 abroad; 3.5% + GST markup"
  } ]
 }),
 fx: 4.13,
 perks: "₹500 + GST annual fee; fee waiver at ₹1.5L eligible annual spend",
 notes: [ "The complimentary INOX benefit ends on 15 Dec 2026. Card replacement costs ₹300 + GST from 11 Dec 2026.", "Reward points are converted at ₹0.25 each, which matches ICICI's own description of the 20-points-per-₹100 essentials rate as 5%. The essentials bonus (utilities, groceries, department stores) is capped at 400 points a month.", "This models the 4% cashback only. The issuer separately describes a 1% surcharge waiver on eligible ₹400–₹4,000 transactions and 1.5% Happy Coins for HP Pay app fuel; those are not added to the cash figure. Check current transaction and redemption terms." ],
 source: "https://www.icici.bank.in/personal-banking/cards/credit-card/hpcl-super-saver"
}, {
 id: "titansbi",
 name: "Titan SBI Card",
 short: "Titan SBI",
 bank: "SBI",
 cur: "titanVoucher",
 fee: 2999,
 waiver: 3e5,
 status: "open",
 a: "#594328",
 b: "#1b130c",
 pools: {
  TQ: {
   cap: 8e3,
   oneOffCap: 24e3,
   label: "Conservative Tanishq voucher cap; SBI terms also show ₹25,000/qtr"
  },
  MQ: {
   cap: 1e4 / 3,
   oneOffCap: 1e4,
   label: "Mia/Caratlane/Zoya benefit averaged across quarters"
  },
  TO: {
   cap: 1500,
   label: "Points outside Titan stores, 6,000 points (₹1,500) a month"
  }
 },
 r: {
  ...(() => {
   const e = {};
   return [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ].forEach((a => {
    e[a] = [ {
     r: 1.5,
     via: "6 points per ₹100 outside Titan stores (4 points = ₹1); 6,000 points a month",
     p: {
      TO: 1.5
     }
    } ];
   })), e;
  })(),
  jewel: [ {
   r: 3,
   jBrand: "tanishq",
   via: "3% Tanishq voucher; SBI terms conflict (₹24k–₹25k/quarter); conservative ₹24k used",
   p: {
    TQ: 3
   }
  }, {
   r: 5,
   jBrand: "mia",
   via: "5% eligible Mia/Caratlane/Zoya value; max ₹10,000 per quarter",
   p: {
    MQ: 5
   }
  } ]
 },
 ms: [ {
  at: 5e5,
  pts: 5e3,
  label: "₹5,000 Titan voucher at ₹5L card-year spend"
 }, {
  at: 1e6,
  pts: 1e4,
  label: "₹10,000 Titan voucher at ₹10L card-year spend"
 } ],
 perks: "Titan-brand vouchers; annual fee ₹2,999 + GST, reversible at ₹3L eligible annual spend",
 notes: [ "Quarterly brand caps are divided by 3 for this planner’s recurring monthly view; one-off purchases and quarter boundaries can produce different results. Tanishq cap examples conflict in SBI-hosted terms (₹24,000 versus ₹25,000 per quarter); the model uses the lower ₹24,000 example conservatively. Recheck the cardmember document before a large purchase. These vouchers are restricted value, not cash.", "Tanishq Golden Harvest and other ongoing schemes do not earn the Tanishq benefit. Merchant IDs and eligible stores matter.", "Outside Titan stores the card earns 6 points per ₹100, capped at 6,000 points a month. These are ordinary points worth ₹0.25 each, so they are shown here in rupees (1.5%). Fuel, utilities, wallet, rent and government earn nothing." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/titan-sbi-card.html"
}, {
 id: "millennia",
 name: "HDFC Millennia",
 short: "Millennia",
 bank: "HDFC",
 cur: "cash",
 fee: 1e3,
 waiver: 1e5,
 status: "open",
 checked: "2026-12-04",
 fx: 4.13,
 a: "#2d426c",
 b: "#10192c",
 pools: {
  M5: {
   cap: 1e3,
   label: "5% named-merchant CashPoints cap, ₹1,000/month"
  },
  M1: {
   cap: 1e3,
   label: "Other-spend CashPoints cap, ₹1,000/month"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "flights", "hotels", "electronics", "dining", "grocery", "utilities", "telecom", "insurance", "education", "upi", "offline" ].forEach((a => {
   e[a] = [ {
    r: 1,
    via: "1% other eligible spend; ₹1,000 monthly cap",
    p: {
     M1: 1
    }
   } ];
  })), e;
 })(), {
  intl: [ {
   r: 1,
   via: "1% cashback on international spends, up to ₹1,000 a statement cycle; 3.5% + GST markup (markup reported, not on HDFC's product page)",
   fx: 1,
   cap: 1e5
  } ],
  amazon: [ {
   r: 5,
   via: "5% on eligible Amazon transactions; ₹1,000 monthly CashPoints cap",
   p: {
    M5: 5
   }
  } ],
  flipkart: [ {
   r: 5,
   via: "5% on eligible Flipkart/Myntra transactions; ₹1,000 monthly CashPoints cap",
   p: {
    M5: 5
   }
  } ],
  swiggy: [ {
   r: 5,
   via: "5% on eligible Swiggy transactions; ₹1,000 monthly CashPoints cap",
   p: {
    M5: 5
   }
  } ],
  zomato: [ {
   r: 5,
   via: "5% on eligible Zomato transactions; ₹1,000 monthly CashPoints cap",
   p: {
    M5: 5
   }
  } ],
  online: [ {
   r: 1,
   via: "1% other eligible spend; named 5% merchants need a matching merchant ID",
   p: {
    M1: 1
   }
  } ],
  jewel: [ {
   r: 1,
   jBrand: [ "tanishq", "mia", "other", "unknown" ],
   via: "1% other eligible spend; merchant classification matters",
   p: {
    M1: 1
   }
  } ]
 }),
 perks: "CashPoints can be redeemed as cashback against card outstanding; annual fee ₹1,000 + GST, waived at ₹1L in 12 months",
 ms: [ {
  at: 4e5,
  cash: 4e3,
  label: "₹1,000 gift voucher, or a domestic lounge visit instead, for each quarter with ₹1L spend (all four quarters)"
 } ],
 notes: [ "5% on 10 brands: Amazon, Flipkart, Myntra, Swiggy, Zomato, BookMyShow, Cult.fit, Sony LIV, Tata CLiQ and Uber, sharing one cap of 1,000 CashPoints a month (about ₹20,000 of spend). Spend on these brands beyond the cap earns nothing more: HDFC says no points are given beyond the monthly cap (Millennia FAQ, checked 4 Dec 2026). The planner has inputs for the first five; merchant-ID eligibility matters.", "Fuel, EMI, wallet, rent and government transactions do not earn. Other spends are modeled at 1%, capped separately at ₹1,000 per calendar month.", "Pay the 5% brands directly. Paying them through SmartBuy or PayZapp drops them to 1%." ],
 source: "https://www.hdfcbank.com/content/bbp/repositories/723fb80a-2dde-42a3-9793-7ae1be57c87f/?path=%2FPersonal%2FPay%2FCards%2FMillennia+Cards%2FCashBack+Credit+Card%2FTerms-and-Conditions-Millennia-Credit-Card.pdf"
}, {
 id: "axiscash",
 name: "Axis Bank Cashback",
 short: "Axis Cashback",
 bank: "Axis",
 cur: "cash",
 fee: 1e3,
 waiver: 4e5,
 status: "open",
 a: "#4b1a36",
 b: "#170714",
 progressiveCashback: {
  cats: [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato" ],
  tiers: [ {
   upto: 5e3,
   rate: .02
  }, {
   upto: 4e4,
   rate: .05
  }, {
   upto: Infinity,
   rate: .07
  } ],
  cap: 4e3
 },
 pools: {
  AU: {
   cap: 100,
   label: "0.5% utility bonus cap, ₹100 per statement"
  }
 },
 r: Object.assign(base(.75, "0.75% on eligible offline and travel spend", [ "flights", "hotels", "dining", "grocery", "telecom", "offline" ]), {
  amazon: [ {
   r: 7,
   prog: "online",
   via: "Axis online tiers: 2% on first ₹5k, 5% to ₹40k, then 7%; ₹4k statement cap"
  } ],
  flipkart: [ {
   r: 7,
   prog: "online",
   via: "Axis online tiers: 2% on first ₹5k, 5% to ₹40k, then 7%; ₹4k statement cap"
  } ],
  online: [ {
   r: 7,
   prog: "online",
   via: "Axis online tiers: 2% on first ₹5k, 5% to ₹40k, then 7%; ₹4k statement cap"
  } ],
  electronics: [ {
   r: 7,
   prog: "online",
   via: "Axis online tiers: 2% on first ₹5k, 5% to ₹40k, then 7%; ₹4k statement cap"
  } ],
  swiggy: [ {
   r: 7,
   prog: "online",
   via: "Axis online tiers: 2% on first ₹5k, 5% to ₹40k, then 7%; ₹4k statement cap"
  } ],
  zomato: [ {
   r: 7,
   prog: "online",
   via: "Axis online tiers: 2% on first ₹5k, 5% to ₹40k, then 7%; ₹4k statement cap"
  } ],
  grocery: [ {
   r: 7,
   prog: "online",
   sh: 0.5,
   via: "Online grocery orders count in the online tiers (2% to ₹5k, 5% to ₹40k, then 7%); assumes about half is online"
  }, {
   r: .75,
   via: "0.75% in shops"
  } ],
  telecom: [ {
   r: 7,
   prog: "online",
   sh: 0.5,
   via: "Online recharges count in the online tiers (2% to ₹5k, 5% to ₹40k, then 7%); assumes about half is online"
  }, {
   r: .75,
   via: "0.75% in shops"
  } ],
  utilities: [ {
   r: .5,
   via: "0.5% utility bonus; ₹100 monthly cap",
   p: {
    AU: .5
   }
  } ]
 }),
 perks: "Up to 7% online cashback, 0.75% offline/travel and 0.5% utility bonus; ₹4,000 accelerated cashback statement cap",
 notes: [ "Online cashback is calculated across the eligible online categories together: 2% on the first ₹5,000, 5% on the next ₹35,000, then 7%, capped at ₹4,000 per statement. The planner uses monthly totals and cannot reproduce transaction-level rounding, refunds, EMI conversion or statement dates.", "Jewellery, fuel, insurance, education, government, rent, wallet and gift-card spends are excluded. Online grocery and telecom payments join the online tiers; in-shop ones earn 0.75%. The planner assumes about half of each is online.", "Annual fee ₹1,000 + GST; waived at ₹4 lakh eligible anniversary-year spend. Cash back on utilities is separate and capped at ₹100 per statement. August 2026 issuer notice also excludes gift cards, toll/road/bridge fees from rewards." ],
 source: "https://www.axis.bank.in/cards/credit-card/cashback-credit-card"
}, {
 id: "phonepeblack",
 name: "PhonePe SBI Card SELECT BLACK",
 short: "PhonePe SBI Black",
 bank: "SBI",
 cur: "phonepeRP",
 fee: 1499,
 waiver: 3e5,
 checked: "2026-11-22",
 status: "open",
 fx: 4.13,
 a: "#543c8a",
 b: "#170f2a",
 pools: {
  PP: {
   cap: 1500,
   label: "Eligible PhonePe app points, 1,500/month"
  },
  PO: {
   cap: 1e3,
   label: "Eligible online points, 1,000/month"
  },
  PI: {
   cap: 500,
   label: "PhonePe app insurance points, 500/month"
  },
  PX: {
   cap: 1500,
   label: "Other-spend points, 1,500/month"
  }
 },
 r: {
  phonepe: [ {
   r: 10,
   via: "10 Reward Points per ₹100 on eligible PhonePe app spends; 1,500-point monthly cap",
   p: {
    PP: 10
   }
  } ],
  ppUtilities: [ {
   r: 10,
   via: "PhonePe app bill payments; shared eligible-PhonePe cap, 1,500 points/month",
   p: {
    PP: 10
   }
  } ],
  ppInsurance: [ {
   r: 10,
   via: "Insurance paid in PhonePe app, 10 points per ₹100; 500-point monthly cap",
   p: {
    PI: 10
   }
  } ],
  amazon: [ {
   r: 5,
   via: "5 Reward Points per ₹100 on eligible online spend; 1,000-point monthly cap",
   p: {
    PO: 5
   }
  } ],
  flipkart: [ {
   r: 5,
   via: "5 Reward Points per ₹100 on eligible online spend; 1,000-point monthly cap",
   p: {
    PO: 5
   }
  } ],
  online: [ {
   r: 5,
   via: "5 Reward Points per ₹100 on eligible online spend; 1,000-point monthly cap",
   p: {
    PO: 5
   }
  } ],
  electronics: [ {
   r: 5,
   via: "5 Reward Points per ₹100 on eligible online spend; 1,000-point monthly cap",
   p: {
    PO: 5
   }
  } ],
  swiggy: [ {
   r: 5,
   via: "5 Reward Points per ₹100 on eligible online spend; 1,000-point monthly cap",
   p: {
    PO: 5
   }
  } ],
  zomato: [ {
   r: 5,
   via: "5 Reward Points per ₹100 on eligible online spend; 1,000-point monthly cap",
   p: {
    PO: 5
   }
  } ],
  flights: [ {
   r: 1,
   via: "1 Reward Point per ₹100 on other eligible spend; 1,500-point monthly cap",
   p: {
    PX: 1
   }
  } ],
  hotels: [ {
   r: 1,
   via: "1 Reward Point per ₹100 on other eligible spend; 1,500-point monthly cap",
   p: {
    PX: 1
   }
  } ],
  intl: [ {
   r: 1,
   fx: 1,
   via: "1 Reward Point per ₹100 abroad; 3.5% + GST markup; 1,500-point monthly cap",
   p: {
    PX: 1
   }
  } ],
  dining: [ {
   r: 1,
   via: "1 Reward Point per ₹100 on other eligible spend; 1,500-point monthly cap",
   p: {
    PX: 1
   }
  } ],
  grocery: [ {
   r: 1,
   via: "1 Reward Point per ₹100 on other eligible spend; 1,500-point monthly cap",
   p: {
    PX: 1
   }
  } ],
  telecom: [ {
   r: 1,
   via: "1 Reward Point per ₹100 on other eligible spend; 1,500-point monthly cap",
   p: {
    PX: 1
   }
  } ],
  offline: [ {
   r: 1,
   via: "1 Reward Point per ₹100 on other eligible spend; 1,500-point monthly cap",
   p: {
    PX: 1
   }
  } ]
 },
 ms: [ {
  at: 5e5,
  pts: 5e3,
  label: "₹5,000 Yatra e-voucher at ₹5L annual spend"
 } ],
 perks: "1 point = ₹1; ₹5,000 Yatra voucher at ₹5 lakh yearly spend; annual fee reversal at ₹3 lakh previous membership-year spend",
 notes: [ "The model keeps PhonePe app payments, online spend, PhonePe app insurance and other spends in separate caps. Put an eligible app payment in exactly one row. Generic UPI, fuel, rent, jewellery, education and non-PhonePe utility/insurance/UPI are not rewarded.", "From 1 July 2026 the SBI notice caps PhonePe app spends at 1,500 points plus 500 for PhonePe app insurance, and online spends at 1,000 points a month; the 1,500 cap on other spends is kept as before. Points are shown at issuer-stated ₹1 value; voucher use and cash redemption conditions still apply.", "₹5 lakh Yatra milestone is modeled as a yearly voucher; it is not recurring monthly cash. Fees and annual-spend conditions are separate. This monthly model cannot verify PhonePe merchant/MCC eligibility or statement-date boundaries." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/phonepe-sbi-card-select-black.html"
}, {
 id: "samsungaxissig",
 name: "Samsung Axis Bank Signature",
 short: "Samsung Axis Signature",
 bank: "Axis",
 cur: "cash",
 fee: 500,
 waiver: 2e5,
 checked: "2026-12-12",
 status: "open",
 a: "#27488a",
 b: "#0b1424",
 pools: {
  SM: {
   cap: 1e4 / 12,
   label: "Samsung cashback annual cap averaged across 12 months"
  }
 },
 fx: 4.13,
 r: Object.assign(base(1, "5 EDGE points per ₹100 at ₹0.20 each (about 1%)", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "medical", "transport", "subscriptions" ]), {
  samsung: [ {
   r: 10,
   via: "10% at Samsung eStore/Shop App; ₹2,500 statement cap and ₹10,000 card-year cap",
   p: {
    SM: 10
   }
  } ],
  samsungStore: [ {
   r: 10,
   via: "10% at eligible Samsung participating POS; ₹2,500 statement cap and ₹10,000 card-year cap",
   p: {
    SM: 10
   }
  } ],
  intl: [ {
   r: 1,
   fx: 1,
   via: "5 EDGE points per ₹100 abroad (about 1%); 3.5% + GST markup"
  } ]
 }),
 perks: "10% on eligible Samsung purchases; ₹500 annual fee waived above ₹2 lakh eligible annual spend",
 notes: [ "Eligible routes include Samsung eStore/Shop App and specified participating physical-store terminals/payment slips. Use the separate web and store input rows. Amazon and Flipkart purchases are excluded from this cashback.", "The planner spreads the ₹10,000 card-anniversary-year cashback cap over 12 typical months; a one-off purchase and the actual card anniversary year can differ. Monthly cap is ₹2,500. Samsung EMI qualifies under the issuer terms, but its interest/processing cost is not modeled.", "Other spends earn 5 EDGE Reward Points per ₹100 (10 at preferred merchants, not modeled). Points are counted at ₹0.20 each, as stated in Axis's REWARDS card terms. Fuel, wallet loads, jewellery, government, education, telecom and utilities, rent, insurance, gift cards and tolls earn nothing." ],
 source: "https://www.axis.bank.in/docs/default-source/default-document-library/credit-cards/tnc-for-samsung-signature.pdf?sfvrsn=c7d860d1_7"
}, {
 id: "atlas",
 name: "Axis Atlas",
 short: "Atlas",
 bank: "Axis",
 cur: "axisEM",
 fee: 5e3,
 waiver: null,
 status: "paused",
 a: "#4e1939",
 b: "#1a0712",
 fx: 4.13,
 pools: {
  AT: {
   cap: 2e5,
   label: "5 miles per ₹100 on travel, up to ₹2L a month"
  }
 },
 r: Object.assign(base(2, "2 EDGE Miles per ₹100", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline" ]), {
  flights: [ {
   r: 5,
   via: "5 miles per ₹100 on airlines",
   p: {
    AT: 100
   }
  }, {
   r: 2,
   via: "2 miles"
  } ],
  hotels: [ {
   r: 5,
   via: "5 miles per ₹100 on hotels",
   p: {
    AT: 100
   }
  }, {
   r: 2,
   via: "2 miles"
  } ],
  intl: [ {
   r: 2,
   via: "Card abroad, 3.5% + GST markup",
   fx: 1
  } ],
  education: [ {
   r: 2,
   via: "2 EDGE Miles per ₹100 paid on the institution's own site or card machine; a 1% + GST fee applies only through third-party apps"
  } ]
 }),
 ms: [ {
  at: 3e5,
  pts: 2500,
  label: "2,500 miles at ₹3L"
 }, {
  at: 75e4,
  pts: 2500,
  label: "2,500 more at ₹7.5L"
 }, {
  at: 15e5,
  pts: 5e3,
  label: "5,000 more at ₹15L"
 } ],
 perks: "Closed to new applicants since September 2025",
 notes: [ "Gift cards and tolls earn nothing and no longer count toward milestones (28 Aug 2026).", "Gold/jewellery, rent, insurance, wallet loads, government, utilities, telecom and fuel earn nothing. Education earns 2 miles per ₹100; Axis adds a 1% + GST fee only when it is paid through a third-party app.", "On paying the ₹5,000 renewal fee, Gold tier (₹7.5L spend) gets 2,500 EDGE Miles and Platinum tier (₹15L) gets 5,000. This is not modeled.", "Since about 23 Sep 2026 (seen on the Travel EDGE portal, not announced by Axis): Avios, Accor and Cathay transfers are 2 EDGE Miles to 1, and Air India, Flying Blue and Qantas moved to Group A, capped at 30,000 EDGE Miles a year." ],
 source: "https://www.axis.bank.in/cards/credit-card/axis-bank-atlas-credit-card"
}, {
 id: "m4b",
 name: "Axis Magnus for Burgundy",
 short: "Magnus Burgundy",
 bank: "Axis",
 cur: "axisRP",
 fee: 3e4,
 waiver: 3e6,
 status: "gated",
 gate: "axisBurgundy",
 a: "#50152a",
 b: "#19060d",
 fx: 2.36,
 tier: {
  at: 15e4,
  lo: 6,
  hi: 17.5
 },
 pools: {
  TE: {
   cap: 2e5,
   label: "Travel EDGE 5X on ₹2L of bookings a month"
  }
 },
 r: Object.assign(axisTier(AXIS_TIER_CATS), {
  flights: [ {
   r: 30,
   via: "Travel EDGE 5X (60 points per ₹200)",
   p: {
    TE: 100
   }
  }, {
   r: 6,
   tier: 1,
   via: "Direct with the airline, tiered"
  } ],
  hotels: [ {
   r: 30,
   via: "Travel EDGE 5X; some guides say flights only",
   p: {
    TE: 100
   }
  }, {
   r: 6,
   tier: 1,
   via: "Direct, tiered"
  } ],
  intl: [ {
   r: 6,
   tier: 1,
   fx: 1,
   via: "Card abroad, tiered; 2% + GST markup"
  } ],
  rent: [ {
   r: 6,
   tier: 1,
   cap: 5e4,
   fee: 1.18,
   nm: 1,
   via: "Rent up to ₹50,000 a month earns and counts toward ₹1.5L, less the 1% + GST rent fee; not counted for the fee waiver"
  } ]
 }),
 perks: "Unlimited lounges and 4 meet-and-assists a year; ₹5,000 welcome voucher; fee waived at ₹30L",
 notes: [ "Same earn as Magnus, but points move at 5:4 (5:2 to Avios, Qatar, Accor and Cathay). Group A is capped at 2 lakh points a year, Group B at 8 lakh.", "Above ₹1.5 lakh of eligible spend in a calendar month, the higher earn rate applies. Issuer terms permit EDGE points on cumulative rent spend only up to ₹50,000/month; a 1% + GST rent fee applies per transaction and rent does not count toward the annual fee waiver. The planner counts rent up to ₹50,000 a month at the normal rate, less the 1% + GST fee, and leaves it out of the fee waiver.", "Utilities and telecom, insurance, fuel, wallet loads, gold and jewellery, government payments, gift cards and tolls (from 28 Aug 2026) earn nothing. Education is not excluded: it earns the normal rate and counts toward the ₹1.5 lakh. Axis adds a 1% + GST fee only when education is paid through a third-party app; paying on the institution's own site or card machine has no fee.", "The 35 points per ₹200 apply only to spend between ₹1.5 lakh and your credit limit plus ₹1.5 lakh in a month; above that the rate drops back to 12. The planner does not apply this ceiling.", "Since about 23 Sep 2026 Air India, Flying Blue and Qantas sit in the smaller Group A transfer cap; ITC is gone (seen on the Travel EDGE portal, not announced by Axis)." ],
 source: "https://www.axis.bank.in/docs/default-source/default-document-library/credit-card-tnc/terms-and-conditions-for-magnus-burgundy-credit-card.pdf"
}, {
 id: "magnus",
 name: "Axis Magnus",
 short: "Magnus",
 bank: "Axis",
 cur: "axisM",
 fee: 12500,
 waiver: 25e5,
 status: "open",
 a: "#3a3f4a",
 b: "#121419",
 fx: 2.36,
 tier: {
  at: 15e4,
  lo: 6,
  hi: 17.5
 },
 pools: {
  TE: {
   cap: 2e5,
   label: "Travel EDGE 5X on ₹2L of bookings a month"
  }
 },
 r: Object.assign(axisTier(AXIS_TIER_CATS), {
  flights: [ {
   r: 30,
   via: "Travel EDGE 5X (60 points per ₹200)",
   p: {
    TE: 100
   }
  }, {
   r: 6,
   tier: 1,
   via: "Direct with the airline, tiered"
  } ],
  hotels: [ {
   r: 30,
   via: "Travel EDGE 5X; some guides say flights only",
   p: {
    TE: 100
   }
  }, {
   r: 6,
   tier: 1,
   via: "Direct, tiered"
  } ],
  intl: [ {
   r: 6,
   tier: 1,
   fx: 1,
   via: "Card abroad, tiered; 2% + GST markup"
  } ],
  rent: [ {
   r: 6,
   tier: 1,
   cap: 5e4,
   fee: 1.18,
   nm: 1,
   via: "Rent up to ₹50,000 a month earns and counts toward ₹1.5L, less the 1% + GST rent fee; not counted for the fee waiver"
  } ]
 }),
 perks: "Unlimited international lounges with 4 guest visits a year; domestic after ₹50,000 of spend in the previous 3 months (from 28 Aug 2026 show the card and boarding pass, not Priority Pass, in India); ₹12,500 welcome voucher; lifetime free for new Burgundy salary accounts from 1 Jul 2026",
 notes: [ "Points move at 5:2 (5:1 to Avios, Qatar, Accor and Cathay). Group A is capped at 1 lakh points a year, Group B at 4 lakh.", "Above ₹1.5 lakh of spend in a calendar month everything earns 35 points per ₹200; Travel EDGE and vouchers do not count toward the ₹1.5 lakh. Rent earns on up to ₹50,000 a month, less a 1% + GST rent fee, and does not count toward the fee waiver.", "Utilities and telecom, insurance, fuel, wallet loads, gold and jewellery, government payments, gift cards and tolls (from 28 Aug 2026) earn nothing. Education is not excluded: it earns the normal rate and counts toward the ₹1.5 lakh. Axis adds a 1% + GST fee only when education is paid through a third-party app; paying on the institution's own site or card machine has no fee.", "The 35 points per ₹200 apply only to spend between ₹1.5 lakh and your credit limit plus ₹1.5 lakh in a month; above that the rate drops back to 12. The planner does not apply this ceiling.", "Since about 23 Sep 2026 Air India, Flying Blue and Qantas sit in the smaller Group A transfer cap; ITC is gone (seen on the Travel EDGE portal, not announced by Axis)." ],
 source: "https://www.axis.bank.in/docs/default-source/default-document-library/credit-card-tnc/terms-and-conditions-for-magnus-credit-card.pdf"
}, {
 id: "reserve",
 name: "Axis Reserve",
 short: "Reserve",
 bank: "Axis",
 cur: "axisM",
 fee: 5e4,
 waiver: 35e5,
 status: "gated",
 gate: "axisInvite",
 a: "#3a3328",
 b: "#110f0b",
 fx: 1.77,
 r: Object.assign(base(7.5, "15 points per ₹200", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline" ]), {
  intl: [ {
   r: 15,
   fx: 1,
   via: "30 points per ₹200 abroad; 1.5% + GST markup"
  } ],
  education: [ {
   r: 7.5,
   via: "15 points per ₹200 paid on the institution's own site or card machine; 1% + GST fee only through third-party apps"
  } ],
  rent: [ {
   r: 7.5,
   cap: 1e5,
   fee: 1.18,
   nm: 1,
   via: "Rent up to ₹1 lakh a month earns 15 points per ₹200, less the 1% + GST rent fee; not counted for the fee waiver"
  } ]
 }),
 perks: "Unlimited lounges for primary and add-on cards with 12 guest visits; 15,000 welcome points",
 notes: [ "Points move at 5:2 like Magnus; Group A is capped at 1 lakh points a year.", "Utilities and telecom, insurance, fuel, wallet loads, gold and jewellery, government payments, gift cards and tolls earn nothing. Education earns the normal rate. Rent earns on up to ₹1 lakh a month, less a 1% rent fee." ],
 source: "https://www.axis.bank.in/cards/credit-card/reserve-credit-card/beyond-expectations-always"
}, {
 id: "olympus",
 name: "Axis Olympus",
 short: "Olympus",
 bank: "Axis",
 cur: "axisOL",
 fee: 2e4,
 status: "gated",
 gate: "axisInvite",
 a: "#4a3a5c",
 b: "#160f1f",
 fx: 2.12,
 renewPts: 2500,
 r: Object.assign(base(1, "2 EDGE Miles per ₹200, each worth 4 airline miles", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline" ]), {
  intl: [ {
   r: 2,
   fx: 1,
   via: "4 Miles per ₹200 abroad; 1.8% + GST markup"
  } ]
 }),
 perks: "Unlimited lounges with 10 guest visits; ₹10,000 Taj or ITC voucher and 2,500 Miles on joining",
 notes: [ "Miles move 1:4 to KrisFlyer, Air India and most airlines (1:2 to Avios, Qatar and Accor). Group A is capped at 1.5 lakh Miles a year.", "Invite-only, mostly for former Citi Prestige customers; confirm your ratio before relying on it.", "Utilities, insurance, education, government, wallets, rent, fuel, tolls and gift cards earn nothing.", "2,500 EDGE Miles and a Taj or ITC hotel voucher come each year after the card anniversary; the voucher is not counted." ],
 source: "https://www.axis.bank.in/docs/default-source/ld/olympus-terms-and-conditions.pdf"
}, {
 id: "horizon",
 name: "Axis Horizon",
 short: "Horizon",
 bank: "Axis",
 cur: "axisHZ",
 fee: 3e3,
 renewPts: 1500,
 status: "open",
 a: "#1f4f5c",
 b: "#0a1d22",
 fx: 4.13,
 r: Object.assign(base(2, "4 EDGE Miles per ₹200", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline" ]), {
  flights: [ {
   r: 5,
   via: "10 Miles per ₹200 on Travel EDGE or the airline's own site"
  } ],
  hotels: [ {
   r: 5,
   via: "10 Miles per ₹200 on Travel EDGE hotels; direct or other sites earn 4"
  } ],
  intl: [ {
   r: 2,
   fx: 1,
   via: "4 Miles per ₹200 abroad; 3.5% + GST markup"
  } ]
 }),
 perks: "8 domestic lounge visits a quarter on Visa (6 on Mastercard) and 2 international; 5,000 welcome Miles (first spend of ₹1,000 within 30 days); 1,500 Miles on each renewal; lifetime free for Burgundy Savings accounts opened from 1 Jul 2026 (no welcome or renewal Miles then)",
 notes: [ "Miles move 1:1 to KrisFlyer, Air India and most airlines (2:1 to Avios, Qatar, Finnair, Cathay, Vietnam, IndiGo and Accor), or ₹1 each on Travel EDGE. Group A is capped at 1 lakh Miles a year; Air India, Flying Blue and Qantas joined Group A in September 2026, and Marriott and Club ITC are gone.", "Utilities, insurance, education, government, wallets, rent, fuel and gift cards earn nothing." ],
 source: "https://www.axis.bank.in/docs/default-source/ld/terms-and-conditions-for-horizon-credit-card.pdf"
}, {
 id: "ace",
 name: "Axis ACE",
 short: "ACE",
 bank: "Axis",
 cur: "cash",
 fee: 499,
 waiver: 2e5,
 waiverGt: 1,
 checked: "2026-12-04",
 status: "open",
 statusSrc: "https://www.axis.bank.in/cards/credit-card/axis-bank-ace-credit-card",
 statusNote: "Axis's ACE page is live with no closure notice (read 28 Nov 2026).",
 a: "#3b4048",
 b: "#13161a",
 fx: 4.13,
 pools: {
  AC: {
   cap: 500,
   label: "5% and 4% cashback, ₹500 a cycle"
  }
 },
 r: Object.assign(base(1.5, "1.5%", [ "amazon", "flipkart", "online", "electronics", "dining", "grocery", "offline", "flights", "hotels" ]), {
  utilities: [ {
   r: 5,
   via: "5% on bills through Google Pay; nothing on other platforms",
   p: {
    AC: 5
   }
  } ],
  telecom: [ {
   r: 5,
   via: "5% on recharges through Google Pay; nothing on other platforms",
   p: {
    AC: 5
   }
  } ],
  swiggy: [ {
   r: 4,
   via: "4% Swiggy",
   p: {
    AC: 4
   }
  }, {
   r: 1.5,
   via: "1.5%"
  } ],
  zomato: [ {
   r: 4,
   sh: .4,
   via: "4% on Zomato (not Blinkit or Zepto); the plan assumes about 40% of this spend is on Zomato",
   p: {
    AC: 4
   }
  }, {
   r: 1.5,
   via: "1.5%"
  } ],
  transport: [ {
   r: 4,
   via: "4% on Ola",
   p: {
    AC: 4
   }
  }, {
   r: 1.5,
   via: "1.5% on other rides"
  } ]
 }),
 perks: "Closed to new applicants",
 notes: [ "Some reviewers report Axis has paused new ACE applications; Axis's own page still shows Apply Now (checked 12 Dec 2026).", "Bill cashback works through Google Pay on Android only. Utility and telecom payments made anywhere else earn nothing.", "The 5% and 4% categories share one ₹500 cap a statement.", "Fuel, jewellery, insurance, rent, wallet loads, education, government, gift cards and tolls earn nothing." ],
 source: "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-ace-credit-card-tncs.pdf"
}, {
 source: "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/",
 id: "amexpt",
 name: "Amex Platinum Travel",
 short: "Plat Travel",
 bank: "Amex",
 cur: "amexPT",
 fee: 5e3,
 checked: "2026-12-12",
 status: "paused",
 a: "#6d727c",
 b: "#2a2d33",
 fx: 4.13,
 pools: {
  SW: {
   cap: 25e3,
   label: "ShopWise voucher bonus (cap assumed at 25,000 points a month)"
  },
  AP: {
   cap: 1200,
   label: "Amazon Pay vouchers on ShopWise, ₹20,000 a month"
  }
 },
 r: Object.assign(base(2, "1 point per ₹50", [ "flights", "hotels", "electronics", "dining", "grocery", "telecom", "offline" ]), {
  amazon: [ {
   r: 6,
   fee: 1.77,
   via: "Amazon vouchers on ShopWise, 3X",
   p: {
    SW: 4
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 6,
   fee: 1.77,
   via: "Flipkart vouchers on ShopWise, 3X",
   p: {
    SW: 4
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  online: [ {
   r: 6,
   fee: 1.77,
   via: "Brand vouchers on ShopWise, 3X",
   p: {
    SW: 4
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  swiggy: [ {
   r: 6,
   fee: 1.77,
   via: "Swiggy vouchers on ShopWise, 3X",
   p: {
    SW: 4
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  zomato: [ {
   r: 6,
   fee: 1.77,
   via: "Zomato vouchers on ShopWise, 3X",
   p: {
    SW: 4
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  utilities: [ {
   r: 6,
   fee: 1.77,
   via: "Amazon Pay voucher on ShopWise, 3X, less 1.5% + GST; then pay the bill in Amazon Pay",
   p: {
    SW: 4,
    AP: 6
   }
  } ],
  insurance: [ {
   r: 6,
   fee: 1.77,
   via: "Amazon Pay voucher on ShopWise, 3X, less 1.5% + GST; then pay the premium in Amazon Pay",
   p: {
    SW: 4,
    AP: 6
   }
  } ],
  intl: [ {
   r: 2,
   fx: 1,
   via: "1 point per ₹50 abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 4e5,
  pts: 1e4,
  label: "10,000 points at ₹4L a year"
 }, {
  at: 7e5,
  cash: 15e3,
  label: "₹20,000 Taj voucher at ₹7L (valued at ₹15,000)"
 } ],
 perks: "Closed to new applicants; lounge visits need ₹70,000 of spend in Jul–Sep to unlock Oct–Dec, then ₹1 lakh a quarter from Oct–Dec onwards",
 notes: [ "Since 10 Sep 2026: nothing at ₹1.9 lakh, 10,000 points at ₹4 lakh and a ₹20,000 Taj voucher at ₹7 lakh.", "From 10 Sep 2026 the ₹1.9L milestone pays nothing and ₹7L pays only the Taj voucher.", "From 15 Nov 2026 this card's points stay on this card (Amex's change covers Platinum Travel, MRCC, SmartEarn and Platinum Reserve).", "Fuel, insurance, utilities paid directly, cash and merchant EMIs earn nothing." ]
}, {
 source: "https://www.americanexpress.com/in/credit-cards/",
 id: "amexplat",
 name: "Amex Platinum Charge",
 short: "Platinum Charge",
 bank: "Amex",
 cur: "amexPC",
 fee: 66e3,
 status: "paused",
 a: "#7a7f88",
 b: "#2f3238",
 fx: 4.13,
 pools: {
  SW: {
   cap: 25e3,
   label: "ShopWise 5X bonus, 25,000 points a month"
  },
  AP: {
   cap: 2500,
   label: "Amazon Pay vouchers on ShopWise, ₹20,000 a month"
  }
 },
 r: Object.assign(base(2.5, "1 point per ₹40", [ "flights", "hotels", "electronics", "dining", "grocery", "offline" ]), {
  amazon: [ {
   r: 12.5,
   fee: 1.77,
   via: "Amazon vouchers on ShopWise, 5X",
   p: {
    SW: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 12.5,
   fee: 1.77,
   via: "Flipkart vouchers on ShopWise, 5X",
   p: {
    SW: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  online: [ {
   r: 12.5,
   fee: 1.77,
   via: "Brand vouchers on ShopWise, 5X",
   p: {
    SW: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  swiggy: [ {
   r: 12.5,
   fee: 1.77,
   via: "Swiggy vouchers on ShopWise, 5X",
   p: {
    SW: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  zomato: [ {
   r: 12.5,
   fee: 1.77,
   via: "Zomato vouchers on ShopWise, 5X",
   p: {
    SW: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  utilities: [ {
   r: 12.5,
   fee: 1.77,
   via: "Amazon Pay voucher on ShopWise, 5X, less 1.5% + GST; then pay the bill in Amazon Pay",
   p: {
    SW: 10,
    AP: 12.5
   }
  } ],
  insurance: [ {
   r: 12.5,
   fee: 1.77,
   via: "Amazon Pay voucher on ShopWise, 5X, less 1.5% + GST; then pay the premium in Amazon Pay",
   p: {
    SW: 10,
    AP: 12.5
   }
  } ],
  telecom: [ {
   r: 12.5,
   fee: 1.77,
   via: "Amazon Pay voucher on ShopWise, 5X, less 1.5% + GST; then recharge in Amazon Pay",
   p: {
    SW: 10,
    AP: 12.5
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  intl: [ {
   r: 7.5,
   fx: 1,
   via: "3X abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 2e6,
  cash: 25e3,
  label: "Renewal voucher up to ₹35,000 at ₹20L (valued at ₹25,000)"
 } ],
 perks: "Closed to new applicants; Marriott Gold, Taj Epicure and wide lounge access are most of its value",
 notes: [ "The ₹66,000 + GST fee is rarely recovered from points alone; judge it on the hotel status and lounges you use.", "Amex's 15 Nov 2026 points change covers Credit Cards only; Charge Card points keep pooling." ]
}, {
 source: "https://www.americanexpress.com/in/credit-cards/",
 id: "amexmrcc",
 name: "Amex Membership Rewards Card",
 short: "Amex MRCC",
 bank: "Amex",
 cur: "amexMRCC",
 fee: 4500,
 waiver: 15e4,
 checked: "2026-12-12",
 status: "paused",
 a: "#2f5f8a",
 b: "#0f2236",
 fx: 4.13,
 r: Object.assign(base(2, "1 point per ₹50", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ]), {
  intl: [ {
   r: 2,
   fx: 1,
   via: "1 point per ₹50 abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 72e3,
  pts: 12e3,
  label: "1,000 bonus points a month for 4 spends of ₹1,500"
 }, {
  at: 24e4,
  pts: 12e3,
  label: "1,000 more a month at ₹20,000 of monthly spend"
 } ],
 perks: "Closed to new applicants; fee fully waived at ₹1.5 lakh a year (the 50% waiver at ₹90,000 ended on 15 Nov 2026)",
 notes: [ "The monthly bonuses are the card: four spends of ₹1,500 earn 1,000 extra points, and ₹20,000 in the month another 1,000.", "Fuel, insurance, utilities, cash and merchant EMIs earn nothing.", "5,000 bonus points when you pay the fee at your first card renewal (Amex India product page); counted once, so not in the yearly figure.", "From 15 Nov 2026 the monthly bonus counts spends by the date they post, not the date you swipe; points stay on this card and no longer pool with your other Amex cards; and any overdue amount at statement date stops points until it is paid." ]
,
 source: "https://www.americanexpress.com/in/credit-cards/membership-rewards-card/"
}, {
 source: "https://www.americanexpress.com/in/charge-cards/gold-card/",
 id: "amexgold",
 name: "Amex Gold Charge",
 short: "Amex Gold",
 bank: "Amex",
 cur: "amex",
 fee: 4500,
 checked: "2026-12-12",
 status: "paused",
 a: "#8a6a2a",
 b: "#3a2a0e",
 fx: 4.13,
 pools: {
  SW: {
   cap: 25e3,
   label: "ShopWise 5X bonus, 25,000 points a month"
  },
  UT: {
   cap: 1e4,
   label: "Utility points, 10,000 a month"
  }
 },
 r: Object.assign(base(2, "1 point per ₹50", [ "flights", "hotels", "electronics", "dining", "grocery", "telecom", "offline" ]), {
  amazon: [ {
   r: 10,
   fee: 1.77,
   via: "Amazon vouchers on ShopWise, 5X",
   p: {
    SW: 8
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 10,
   fee: 1.77,
   via: "Flipkart vouchers on ShopWise, 5X",
   p: {
    SW: 8
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  online: [ {
   r: 10,
   fee: 1.77,
   via: "Brand vouchers on ShopWise, 5X",
   p: {
    SW: 8
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  swiggy: [ {
   r: 10,
   fee: 1.77,
   via: "Swiggy vouchers on ShopWise, 5X",
   p: {
    SW: 8
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  zomato: [ {
   r: 10,
   fee: 1.77,
   via: "Zomato vouchers on ShopWise, 5X",
   p: {
    SW: 8
   }
  }, {
   r: 2,
   via: "Direct"
  } ],
  utilities: [ {
   r: 2,
   via: "Direct; capped at 10,000 points a month",
   p: {
    UT: 2
   }
  } ],
  intl: [ {
   r: 2,
   fx: 1,
   via: "1 point per ₹50 abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 72e3,
  pts: 12e3,
  label: "1,000 bonus points a month for 6 spends of ₹1,000"
 } ],
 perks: "Closed to new applicants; the Gold Collection turns 18,000 points into a ₹9,000 Taj voucher",
 notes: [ "First-year fee ₹1,000 + GST, then ₹4,500; 5,000 points at the first renewal when the fee is paid (Amex India page, checked 12 Dec 2026).", "Fuel (since 12 Jun 2025), insurance and cash earn nothing.", "Amex's 15 Nov 2026 points change covers Credit Cards only; Gold is a Charge Card, so its points keep pooling." ]
}, {
 source: "https://www.yes.bank.in/personal-banking/yes-individual/cards/credit-cards",
 id: "marquee",
 name: "YES Bank Marquee",
 short: "Marquee",
 bank: "YES",
 cur: "yes",
 fee: 4999,
 waiver: 1e6,
 renewPts: 2e4,
 status: "open",
 a: "#1d3f73",
 b: "#0a162b",
 fx: 1.18,
 pools: {
  MQ: {
   cap: 1e5,
   label: "Online points capped at 1 lakh a statement cycle"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "flights", "hotels" ].forEach((a => {
   e[a] = [ {
    r: 18,
    via: "36 points per ₹200 online",
    p: {
     MQ: 18
    }
   }, {
    r: 9,
    via: "Offline rate after the online cap"
   } ];
  })), [ "dining", "grocery", "offline" ].forEach((a => {
   e[a] = [ {
    r: 9,
    via: "18 points per ₹200 offline"
   } ];
  })), e.telecom = [ {
   r: 5,
   via: "10 points per ₹200 on recharges"
  } ], e;
 })(), {
  rail: [],
  utilities: [ {
   r: 5,
   via: "10 points per ₹200 on utilities"
  } ],
  intl: [ {
   r: 9,
   fx: 1,
   via: "18 points per ₹200 abroad; 1% + GST markup"
  } ]
 }),
 perks: "40,000 points with the ₹9,999 joining fee; 20,000 on each renewal below ₹10L spend (the fee is waived at ₹10L); unlimited international lounge visits; 6 domestic a quarter after ₹1 lakh spend in the previous quarter",
 notes: [ "Points are worth ₹0.25 on YES Rewardz flights and hotels (up to 70% of a booking), less a ₹100 redemption fee; no airline transfers.", "Insurance, education, rail and tolls stopped earning on 15 Jun 2026; rent, wallet loads, fuel, government payments and EMIs earn nothing either.", "Vouchers and statement credit pay only ₹0.10–0.15 a point and can use at most half your points; points expire 36 months after they are earned." ]
}, {
 source: "https://www.indusind.com/in/en/personal/cards/credit-card.html",
 id: "aviosind",
 name: "IndusInd Avios Visa Infinite",
 short: "IndusInd Avios",
 bank: "IndusInd",
 cur: "avios",
 fee: 5e3,
 renewPts: 5e3,
 status: "open",
 a: "#3f2a55",
 b: "#140c1e",
 fx: 4.13,
 r: Object.assign(base(1.5, "3 Avios per ₹200", [ "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ]), {
  flights: [ {
   r: 2.5,
   via: "5 Avios per ₹200 on qatarairways.com or ba.com"
  } ],
  intl: [ {
   r: 3,
   fx: 1,
   fxr: 1.77,
   via: "6 Avios per ₹200 on card-present spend in your nominated region; 1.5% + GST markup there (online there earns 3 per ₹200 at 3.5%)"
  } ],
  utilities: [ {
   r: .5,
   via: "1 Avios per ₹200"
  } ],
  insurance: [ {
   r: .5,
   via: "1 Avios per ₹200"
  } ],
  govt: [ {
   r: .5,
   via: "1 Avios per ₹200"
  } ],
  education: [ {
   r: .5,
   via: "1 Avios per ₹200"
  } ]
 }),
 ms: [ {
  at: 4e5,
  pts: 6e3,
  label: "6,000 Avios at ₹4L (new; from your next card anniversary)"
 }, {
  at: 8e5,
  pts: 18e3,
  label: "18,000 Avios at ₹8L"
 }, {
  at: 16e5,
  pts: 18e3,
  label: "18,000 more at ₹16L"
 } ],
 perks: "20,000 Avios with the ₹10,000 joining fee; 5,000 on renewal; 2 domestic and 2 international lounge visits a quarter; 2 airport meet-and-greets a year until IndusInd ends them on 31 Dec 2026; you choose Qatar or British Airways when you apply",
 notes: [ "Avios land straight in Qatar or British Airways, with no bank transfer step.", "IndusInd adds 6,000 bonus Avios at ₹4 lakh of yearly spend from your next card anniversary; the 18,000 at ₹8 lakh and ₹16 lakh continue. Airport meet-and-greet ends on 31 Dec 2026.", "Forex is 3.5% + GST outside your nominated region.", "Fuel earns nothing, and bonus Avios do not post on payments through UPI, wallets (Google Pay, Apple Pay, Samsung Pay, PayPal) or netbanking.", "The 5 Avios per ₹200 on flights count only on the airline you chose at application, and only for the primary cardholder." ]
,
 source: "https://www.indusind.bank.in/in/en/personal/cards/credit-card/avios-visa-infinite-credit-card.html"
}, {
 source: "https://idfcfirst.bank.in/credit-card/metal-credit-card/mayura",
 id: "mayura",
 name: "IDFC FIRST Mayura",
 short: "Mayura",
 bank: "IDFC FIRST",
 cur: "idfc",
 fee: 5999,
 status: "open",
 a: "#5a1f2f",
 b: "#1d0a10",
 fx: 0,
 tier: {
  at: 2e4,
  lo: 3.33,
  hi: 6.67
 },
 r: Object.assign((() => {
  const e = {};
  return [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ].forEach((a => {
   e[a] = [ {
    r: 10 / 3,
    tier: 1,
    via: "5 points per ₹150 up to ₹20,000 a cycle, 10 above"
   } ];
  })), e;
 })(), {
  rent: [ {
   r: 2,
   via: "3X: 3 points per ₹150"
  } ],
  education: [ {
   r: 2,
   via: "3X: 3 points per ₹150"
  } ],
  govt: [ {
   r: 2,
   via: "3X: 3 points per ₹150"
  } ],
  utilities: [ {
   r: .67,
   via: "1X: 1 point per ₹150"
  } ],
  insurance: [ {
   r: .67,
   via: "1X: 1 point per ₹150"
  } ],
  rail: [ {
   r: .67,
   via: "1X: 1 point per ₹150"
  } ],
  intl: [ {
   r: 10 / 3,
   fx: 1,
   via: "5 points per ₹150 abroad; no forex markup"
  } ]
 }),
 ms: [ {
  at: 8e5,
  pts: 7500,
  label: "7,500 points at ₹8L"
 }, {
  at: 15e5,
  pts: 7500,
  label: "7,500 more at ₹15L"
 } ],
 perks: "Zero forex markup; IDFC dropped its planned cut and moved all its cards to 0% forex in September 2026",
 notes: [ "Points are worth ₹0.50 on travel booked in the IDFC app and ₹0.25 otherwise; no airline transfers.", "IDFC's own pages disagree on the app travel bonus: the Mayura product page says 50 bonus points per ₹150 on hotels and 30 on flights; IDFC's Rewards Gallery travel page says 30 on hotels and 15 on flights. The planner uses the lower Rewards Gallery figures, never the 60 per ₹150 some sites quote. The monthly bonus cap is given as 15,000 or 25,000; the planner uses 15,000. 4,000 points come when the joining fee is paid.", "Nothing is earned on spend above the credit limit in a cycle (from 18 Jun 2026).", "IDFC FIRST cancelled its plan to stop points on foreign spend; all its cards keep earning abroad at 0% markup (bank release, 18 Sep 2026).", "IDFC's page lists 15,000 points at ₹15 lakh; it is unclear whether that includes the 7,500 at ₹8 lakh. The planner counts the smaller reading (7,500 more)." ]
} ];

CARDS.push({
 id: "smartsc",
 name: "Standard Chartered Smart",
 short: "SC Smart",
 bank: "Standard Chartered",
 cur: "cash",
 fee: 499,
 waiver: 12e4,
 status: "open",
 a: "#334955",
 b: "#11181c",
 pools: {
  ON: {
   cap: 1e3,
   label: "Online cashback cap, ₹1,000 a statement cycle"
  },
  OFF: {
   cap: 500,
   label: "Offline cashback cap, ₹500 a statement cycle"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "dining", "samsungStore", "offline", "medical", "transport", "business", "otherbig", "jewel" ].forEach((a => {
   e[a] = [ {
    r: 1,
    via: "1% eligible offline cashback; ₹500/month cap",
    p: {
     OFF: 1
    }
   } ];
  })), e;
 })(), {
  flights: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  hotels: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  amazon: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  flipkart: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  online: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  electronics: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  samsung: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  swiggy: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  zomato: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  subscriptions: [ {
   r: 2,
   via: "2% eligible online cashback; ₹1,000/month cap",
   p: {
    ON: 2
   }
  } ],
  grocery: [ {
   r: 1,
   via: "1% modeled as offline; online grocery may qualify for 2% based on transaction channel",
   p: {
    OFF: 1
   }
  } ],
  utilities: [ {
   r: 2,
   via: "2% when paid through SC Bill Pay or BillDesk",
   p: {
    ON: 2
   }
  }, {
   r: 1,
   via: "1% otherwise",
   p: {
    OFF: 1
   }
  } ],
  telecom: [ {
   r: 2,
   via: "2% when paid through SC Bill Pay or BillDesk",
   p: {
    ON: 2
   }
  }, {
   r: 1,
   via: "1% otherwise",
   p: {
    OFF: 1
   }
  } ],
  insurance: [ {
   r: 1,
   via: "1% eligible offline cashback; issuer/MCC exclusions can apply",
   p: {
    OFF: 1
   }
  } ],
  education: [ {
   r: 1,
   via: "1% eligible offline cashback; institution and payment route can change eligibility",
   p: {
    OFF: 1
   }
  } ]
 }),
 notes: [ "Issuer describes 2% on eligible online spend, capped at ₹1,000/month, and 1% on eligible offline spend, capped at ₹500/month; fuel is excluded. Grocery and online bill-pay rows use conservative channel assumptions because merchant IDs and MCCs decide the actual bucket.", "The ₹499 renewal fee is reversed after ₹1.2 lakh annual spend from the second year; the annual model treats this as an eligible renewal year. Cashback can be redeemed only from ₹2,500, in multiples of ₹1,000." ],
 perks: "2% online and 1% offline cashback; ₹499 fee reversed at ₹1.2L a year",
 source: "https://www.sc.bank.in/credit-cards/smart-credit-card/"
}), CARDS.push({
 id: "pixelplay",
 name: "HDFC Bank PIXEL Play",
 short: "PIXEL Play",
 bank: "HDFC",
 cur: "cash",
 fee: 500,
 waiver: 1e5,
 status: "open",
 upi: 1,
 a: "#234e63",
 b: "#0c1a24",
 fx: 4.13,
 pools: {
  PK: {
   cap: 500,
   label: "Two chosen 5% packs, ₹500 a month together"
  },
  SB: {
   cap: 500,
   label: "5% on SmartBuy, ₹500 a month"
  },
  EC: {
   cap: 500,
   label: "3% on your chosen shopping site, ₹500 a month"
  },
  OT: {
   cap: 15e3,
   label: "1% on other spends, ₹15,000 a month"
  },
  UP: {
   cap: 500,
   label: "1% on UPI, ₹500 a month"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "dining", "online", "swiggy", "utilities", "telecom", "insurance", "education", "offline" ].forEach((a => {
   e[a] = [ {
    r: 1,
    via: "1% on other spends",
    p: {
     OT: 1
    }
   } ];
  })), e;
 })(), {
  flights: [ {
   r: 5,
   via: "5% on SmartBuy flights",
   p: {
    SB: 5
   }
  }, {
   r: 5,
   via: "5% on MakeMyTrip, if you chose the MakeMyTrip & Uber pack",
   p: {
    PK: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  hotels: [ {
   r: 5,
   via: "5% on SmartBuy hotels",
   p: {
    SB: 5
   }
  }, {
   r: 5,
   via: "5% on MakeMyTrip, if you chose the MakeMyTrip & Uber pack",
   p: {
    PK: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  transport: [ {
   r: 5,
   via: "5% on Uber, if you chose the MakeMyTrip & Uber pack",
   p: {
    PK: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  zomato: [ {
   r: 5,
   via: "5% on Zomato, if you chose the BookMyShow & Zomato pack",
   p: {
    PK: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  grocery: [ {
   r: 5,
   via: "5% at Blinkit or Reliance Smart Bazaar stores, if you chose that pack",
   p: {
    PK: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  electronics: [ {
   r: 5,
   via: "5% in Croma or Reliance Digital stores, if you chose that pack",
   p: {
    PK: 5
   }
  }, {
   r: 5,
   via: "5% on Apple via SmartBuy",
   p: {
    SB: 5
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  amazon: [ {
   r: 3,
   via: "3% if Amazon is your chosen site",
   p: {
    EC: 3
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  flipkart: [ {
   r: 3,
   via: "3% if Flipkart is your chosen site",
   p: {
    EC: 3
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  upi: [ {
   r: 1,
   via: "1% on UPI, RuPay version only",
   p: {
    UP: 1
   }
  } ]
 }),
 perks: "Pick two 5% packs and one 3% shopping site; no lounge access",
 notes: [ "You choose two of five packs (swap every quarter) and one of Amazon, Flipkart or PayZapp for 3%. The planner cannot check your choice, so use only the routes you picked. The fifth pack is Nykaa & Myntra.", "Fuel, rent, wallet loads, gift cards, government and EMI earn nothing; nothing under ₹100. CashPoints are worth ₹1 in PayZapp. The joining fee is waived on ₹20,000 in 90 days." ],
 source: "https://www.hdfc.bank.in/credit-cards/pixel-play-credit-card"
}, {
 id: "pixelgo",
 name: "HDFC Bank PIXEL Go",
 short: "PIXEL Go",
 bank: "HDFC",
 cur: "cash",
 fee: 250,
 waiver: 5e4,
 status: "open",
 upi: 1,
 a: "#284c5b",
 b: "#0b1922",
 fx: 4.13,
 pools: {
  SB: {
   cap: 500,
   label: "5% on SmartBuy, ₹500 a month"
  },
  UP: {
   cap: 500,
   label: "1% on UPI, ₹500 a month"
  }
 },
 r: Object.assign(base(1, "1% on other spends", [ "amazon", "flipkart", "online", "swiggy", "zomato", "dining", "grocery", "utilities", "telecom", "insurance", "education", "offline" ]), {
  flights: [ {
   r: 5,
   via: "5% on SmartBuy flights",
   p: {
    SB: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  hotels: [ {
   r: 5,
   via: "5% on SmartBuy hotels",
   p: {
    SB: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  electronics: [ {
   r: 5,
   via: "5% on Apple via SmartBuy",
   p: {
    SB: 5
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  upi: [ {
   r: 1,
   via: "1% on UPI, RuPay version only",
   p: {
    UP: 1
   }
  } ]
 }),
 perks: "Flat 1% back with 5% on SmartBuy; no lounge access",
 notes: [ "Fuel, rent, wallet loads, gift cards, government and EMI earn nothing; nothing under ₹100. CashPoints are worth ₹1 but can only be moved to PayZapp." ],
 source: "https://www.hdfc.bank.in/credit-cards/pixel-go-credit-card"
}, {
 id: "phonepeuno",
 name: "PhonePe HDFC Bank Uno",
 short: "PhonePe Uno",
 bank: "HDFC",
 cur: "phonepeHdfcRP",
 fee: 499,
 waiver: 1e5,
 status: "open",
 upi: 1,
 a: "#4d365c",
 b: "#170f21",
 fx: 4.13,
 pools: {
  PA: {
   cap: 500,
   label: "PhonePe app spends, 500 points a month"
  },
  PB: {
   cap: 500,
   label: "Select online brands, 500 points a month"
  },
  PU: {
   cap: 500,
   label: "UPI Scan & Pay, 500 points a month"
  }
 },
 r: {
  phonepe: [ {
   r: 2,
   via: "2 points per ₹100 on PhonePe app recharges, bills and travel",
   p: {
    PA: 2
   }
  } ],
  ppUtilities: [ {
   r: 2,
   via: "2 points per ₹100 on bills paid in the PhonePe app",
   p: {
    PA: 2
   }
  } ],
  amazon: [ {
   r: 1,
   via: "1 point per ₹100 on select brands",
   p: {
    PB: 1
   }
  } ],
  flipkart: [ {
   r: 1,
   via: "1 point per ₹100 on Flipkart and Myntra",
   p: {
    PB: 1
   }
  } ],
  online: [ {
   r: 1,
   via: "1 point per ₹100 on Ajio",
   p: {
    PB: 1
   }
  } ],
  swiggy: [ {
   r: 1,
   via: "1 point per ₹100 on select brands",
   p: {
    PB: 1
   }
  } ],
  zomato: [ {
   r: 1,
   via: "1 point per ₹100 on select brands",
   p: {
    PB: 1
   }
  } ],
  transport: [ {
   r: 1,
   via: "1 point per ₹100 on Uber",
   p: {
    PB: 1
   }
  } ],
  upi: [ {
   r: 1,
   via: "1 point per ₹100 on UPI Scan & Pay with any UPI app",
   p: {
    PU: 1
   }
  } ]
 },
 perks: "Low-fee PhonePe card; 1 point = ₹1",
 notes: [ "Ordinary card swipes and other spends earn nothing. Insurance, education, fuel, rent, wallet loads, government, jewellery and EMI are excluded.", "Apply only in the PhonePe app." ],
 source: "https://www.hdfc.bank.in/credit-cards/phonepe-hdfc-bank-uno-credit-card"
}, {
 id: "phonepeultimo",
 name: "PhonePe HDFC Bank Ultimo",
 short: "PhonePe Ultimo",
 bank: "HDFC",
 cur: "phonepeHdfcRP",
 fee: 999,
 waiver: 2e5,
 status: "open",
 upi: 1,
 a: "#593c68",
 b: "#1a1024",
 fx: 4.13,
 pools: {
  PA: {
   cap: 1e3,
   label: "PhonePe app spends, 1,000 points a month"
  },
  PB: {
   cap: 500,
   label: "Select online brands, 500 points a month"
  },
  PU: {
   cap: 500,
   label: "UPI Scan & Pay, 500 points a month"
  }
 },
 r: {
  phonepe: [ {
   r: 10,
   via: "10 points per ₹100 on PhonePe app recharges, bills and travel",
   p: {
    PA: 10
   }
  } ],
  ppUtilities: [ {
   r: 10,
   via: "10 points per ₹100 on bills paid in the PhonePe app",
   p: {
    PA: 10
   }
  } ],
  amazon: [ {
   r: 5,
   via: "5 points per ₹100 on select brands",
   p: {
    PB: 5
   }
  } ],
  flipkart: [ {
   r: 5,
   via: "5 points per ₹100 on Flipkart and Myntra",
   p: {
    PB: 5
   }
  } ],
  online: [ {
   r: 5,
   via: "5 points per ₹100 on Ajio",
   p: {
    PB: 5
   }
  } ],
  swiggy: [ {
   r: 5,
   via: "5 points per ₹100 on select brands",
   p: {
    PB: 5
   }
  } ],
  zomato: [ {
   r: 5,
   via: "5 points per ₹100 on select brands",
   p: {
    PB: 5
   }
  } ],
  transport: [ {
   r: 5,
   via: "5 points per ₹100 on Uber",
   p: {
    PB: 5
   }
  } ],
  upi: [ {
   r: 1,
   via: "1 point per ₹100 on all Scan & Pay",
   p: {
    PU: 1
   }
  } ]
 },
 perks: "Up to 8 domestic lounge visits a year, 2 a quarter after ₹75,000 spend in the previous quarter",
 notes: [ "Ordinary card swipes and other spends earn nothing. Insurance, education, fuel, rent, wallet loads, government, jewellery and EMI are excluded.", "Apply only in the PhonePe app." ],
 source: "https://www.hdfc.bank.in/credit-cards/phonepe-hdfc-bank-ultimo-credit-card"
}, {
 id: "paytmselect",
 name: "Paytm HDFC Bank Select",
 short: "Paytm Select",
 bank: "HDFC",
 cur: "cash",
 fee: 1e3,
 waiver: 15e4,
 status: "open",
 a: "#295367",
 b: "#101923",
 fx: 4.13,
 pools: {
  P3: {
   cap: 500,
   label: "3% on Swiggy, AJIO, BigBasket and Uber, 500 CashPoints a month"
  },
  OT: {
   cap: 2e3,
   label: "1% on other spends, 2,000 CashPoints a month"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "flights", "hotels", "amazon", "flipkart", "electronics", "zomato", "dining", "utilities", "telecom", "insurance", "offline" ].forEach((a => {
   e[a] = [ {
    r: 1,
    via: "1% on other retail spends",
    p: {
     OT: 1
    }
   } ];
  })), e;
 })(), {
  swiggy: [ {
   r: 3,
   via: "3% on Swiggy",
   p: {
    P3: 3
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  grocery: [ {
   r: 3,
   via: "3% on BigBasket",
   p: {
    P3: 3
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  transport: [ {
   r: 3,
   via: "3% on Uber",
   p: {
    P3: 3
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ],
  online: [ {
   r: 3,
   via: "3% on AJIO",
   p: {
    P3: 3
   }
  }, {
   r: 1,
   via: "1%",
   p: {
    OT: 1
   }
  } ]
 }),
 perks: "5% on purchases made in Paytm (1,500 CashPoints a month), 3% on four brands, 1% elsewhere",
 notes: [ "We could not confirm that new applications are still accepted. HDFC's page is live, but the card is applied for through the Paytm app.", "The 5% on purchases made in Paytm has no planner category, so it is not counted here.", "Wallet loads, fuel, EMI, rent and education earn nothing. The first-year fee is waived on ₹50,000 in 90 days." ],
 source: "https://www.hdfc.bank.in/credit-cards/paytm-select-credit-card"
}, {
 id: "hdfcfreedom",
 name: "HDFC Bank Freedom",
 short: "Freedom",
 bank: "HDFC",
 cur: "hdfcFreedomCP",
 fee: 500,
 waiver: 5e4,
 renewPts: 500,
 cycleCap: 15e3,
 status: "open",
 a: "#354d71",
 b: "#10192b",
 fx: 4.13,
 pools: {
  FX: {
   cap: 2500,
   label: "10X brand CashPoints, 2,500 a month"
  }
 },
 r: Object.assign(base(.5, "1 CashPoint per ₹200", [ "flights", "amazon", "flipkart", "online", "electronics", "zomato", "dining", "offline", "utilities", "telecom", "insurance" ]), {
  swiggy: [ {
   r: 5,
   via: "10X on Swiggy: 10 CashPoints per ₹200",
   p: {
    FX: 4.5
   }
  }, {
   r: .5,
   via: "Base"
  } ],
  transport: [ {
   r: 5,
   via: "10X on Uber",
   p: {
    FX: 4.5
   }
  }, {
   r: .5,
   via: "Base"
  } ],
  grocery: [ {
   r: 5,
   via: "10X on BigBasket",
   p: {
    FX: 4.5
   }
  }, {
   r: .5,
   via: "Base"
  } ],
  hotels: [ {
   r: 5,
   via: "10X on OYO",
   p: {
    FX: 4.5
   }
  }, {
   r: .5,
   via: "Base"
  } ]
 }),
 perks: "Entry card; 10X CashPoints on BigBasket, BookMyShow, OYO, Swiggy and Uber",
 notes: [ "The base was cut to 1 CashPoint per ₹200 on 15 May 2026. A CashPoint is worth ₹0.15 as statement credit, so even the 10X brands return about 0.75%.", "Fuel, rent, wallet loads, government, EMI and online gaming earn nothing. 500 CashPoints come back when the fee is paid." ],
 source: "https://www.hdfc.bank.in/credit-cards/freedom-credit-card"
}, {
 id: "bizpower",
 name: "HDFC Bank BizPower",
 short: "BizPower",
 bank: "HDFC",
 cur: "hdfcRG",
 fee: 2500,
 waiver: 4e5,
 cycleCap: 6e4,
 status: "gated",
 gate: "business",
 poolMin: {
  BP: 25e3
 },
 a: "#2c3e50",
 b: "#0e141b",
 pools: {
  SB: {
   cap: 4e3,
   label: "SmartBuy bonus pool, 4,000 points a month (2,000 a day)"
  },
  BP: {
   cap: 6e3,
   label: "5X business essentials, 7,500 points a cycle (needs ₹25,000 non-tax spend)"
  }
 },
 r: Object.assign(base(2.5, "Base 5 points per ₹200", [ "swiggy", "zomato", "dining", "offline" ]), {
  flights: [ {
   r: 12.5,
   via: "SmartBuy flights 5X",
   p: {
    SB: 10
   }
  }, {
   r: 12.5,
   via: "MMT MyBiz via SmartBuy BizDeals, 5X",
   p: {
    BP: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  hotels: [ {
   r: 25,
   via: "SmartBuy hotels 10X",
   p: {
    SB: 22.5
   }
  }, {
   r: 12.5,
   via: "MMT MyBiz via SmartBuy BizDeals, 5X",
   p: {
    BP: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  amazon: [ {
   r: 12.5,
   via: "Vouchers on SmartBuy, 5X (not Weekly Deals)",
   p: {
    SB: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  flipkart: [ {
   r: 12.5,
   via: "Myntra on SmartBuy or vouchers, 5X (no gold or silver in the order)",
   p: {
    SB: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  online: [ {
   r: 12.5,
   via: "Nykaa, Myntra or vouchers on SmartBuy, 5X",
   p: {
    SB: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  electronics: [ {
   r: 12.5,
   via: "Reliance Digital, 5X",
   p: {
    BP: 10
   }
  }, {
   r: 12.5,
   via: "Apple Imagine on SmartBuy, 5X",
   p: {
    SB: 10
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  medical: [ {
   r: 25,
   via: "PharmEasy on SmartBuy, 10X",
   p: {
    SB: 22.5
   }
  }, {
   r: 2.5,
   via: "Direct"
  } ],
  utilities: [ {
   r: 12.5,
   via: "Bills through SmartPay or PayZapp, 5X",
   p: {
    BP: 10
   }
  }, {
   r: 2.5,
   via: "Base; 2,000 points a month cap",
   cap: 8e4
  } ],
  telecom: [ {
   r: 12.5,
   via: "Bills through SmartPay or PayZapp, 5X",
   p: {
    BP: 10
   }
  }, {
   r: 2.5,
   via: "Base; 2,000 points a month cap",
   cap: 8e4
  } ],
  insurance: [ {
   r: 2.5,
   via: "Base; 2,000 points a month cap",
   cap: 8e4
  } ],
  grocery: [ {
   r: 2.5,
   via: "Base; 2,000 points a month cap",
   cap: 8e4
  } ],
  govt: [ {
   r: 12.5,
   fee: 1,
   noMin: 1,
   via: "Income tax or GST portal, 5X; only the first 2 tax and 2 GST payments a cycle earn; ~1% portal fee",
   p: {
    BP: 10
   }
  }, {
   r: 2.5,
   fee: 1,
   noMin: 1,
   via: "Base"
  } ],
  business: [ {
   r: 12.5,
   via: "Google Ads, or Nuclei software on SmartBuy BizDeals, 5X",
   p: {
    BP: 10
   }
  }, {
   r: 2.5,
   via: "Base"
  } ]
 }),
 ms: [ {
  at: 1e6,
  cash: 16e3,
  label: "₹5,000 MakeMyTrip or Reliance Digital voucher for each calendar quarter with ₹2.5L spend (all four; valued at ₹4,000 each)"
 } ],
 perks: "5X on tax, GST, business bills and software; SmartBuy 10X hotels; ₹5,000 voucher a quarter on ₹2.5L",
 notes: [ "Needs a business or GST registration. 5X needs ₹25,000 of non-tax spend in the cycle; the planner checks total card spend, so keep at least ₹25,000 of other spend on it.", "Only the first 2 income-tax and 2 GST payments a cycle earn any points, so pay each in one go.", "Fee and ₹4L waiver are from the CashOverflow playbook; HDFC's page did not load. Lounges (2 a quarter) need ₹75,000 spend in the prior quarter." ],
 source: "https://www.hdfc.bank.in/content/dam/hdfcbankpws/biz-power-credit-card/biz-power-rewards-programme-tnc.pdf"
}, {
 id: "bizgrow",
 name: "HDFC Bank BizGrow",
 short: "BizGrow",
 bank: "HDFC",
 cur: "hdfcBizCP",
 fee: 500,
 waiver: 1e5,
 cycleCap: 15e3,
 status: "gated",
 gate: "business",
 poolMin: {
  BG: 1e4
 },
 a: "#3e4a55",
 b: "#101719",
 fx: 4.13,
 pools: {
  BG: {
   cap: 1500,
   label: "10X business spends, 1,500 CashPoints a cycle (needs ₹10,000 spend in the cycle)"
  }
 },
 r: Object.assign(base(1, "2 CashPoints per ₹200", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "offline" ]), {
  utilities: [ {
   r: 10,
   via: "Bills paid through PayZapp or SmartPay, 10X",
   p: {
    BG: 9
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  telecom: [ {
   r: 10,
   via: "Bills paid through PayZapp or SmartPay, 10X",
   p: {
    BG: 9
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  insurance: [ {
   r: 10,
   via: "Premium paid through PayZapp or SmartPay, 10X",
   p: {
    BG: 9
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  govt: [ {
   r: 10,
   fee: 1,
   via: "Income tax or GST on the government portal, 10X; ~1% portal fee",
   p: {
    BG: 9
   }
  } ],
  flights: [ {
   r: 10,
   via: "MMT MyBiz via SmartBuy BizDeals, 10X",
   p: {
    BG: 9
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  hotels: [ {
   r: 10,
   via: "MMT MyBiz via SmartBuy BizDeals, 10X",
   p: {
    BG: 9
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  business: [ {
   r: 10,
   via: "Business software via SmartBuy BizDeals, or Cleartax, 10X",
   p: {
    BG: 9
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  grocery: [ {
   r: 10,
   via: "DMart, 10X",
   p: {
    BG: 9
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  upi: [ {
   r: 1,
   via: "RuPay UPI; 500 CashPoints a month",
   cap: 5e4
  } ]
 }),
 ms: [ {
  at: 4e5,
  pts: 8e3,
  label: "2,000 bonus CashPoints for each quarter with ₹1L spend (all four quarters; rent and fuel excluded)"
 } ],
 perks: "10X CashPoints on business bills, tax, travel and software; 2,000 bonus CashPoints a quarter on ₹1L spend",
 notes: [ "Needs a business or GST registration.", "A CashPoint is worth ₹0.20 against the statement (minimum 2,500), up to ₹0.25 on SmartBuy. The quarterly bonus is shown as one yearly step and needs ₹1L inside each quarter.", "The separate 5% SmartBuy cashback on Myntra, MakeMyTrip and Apple (₹1,000 a month) is not counted." ],
 source: "https://www.hdfc.bank.in/business-credit-cards/biz-grow-credit-card"
}, {
 id: "simplyclick",
 name: "SimplyCLICK SBI Card",
 short: "SimplyCLICK",
 bank: "SBI",
 cur: "sbiRP",
 fee: 499,
 waiver: 1e5,
 status: "open",
 a: "#2e4f9b",
 b: "#101a3e",
 fx: 4.13,
 pools: {
  S5: {
   cap: 1e4,
   label: "5X on other online spends, 10,000 points a month"
  }
 },
 r: Object.assign(base(1, "1 point per ₹100", [ "dining", "grocery", "telecom", "offline" ]), {
  swiggy: [ {
   r: 10,
   via: "10X on Swiggy"
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ],
  flights: [ {
   r: 10,
   via: "10X on Cleartrip or Yatra"
  }, {
   r: 5,
   via: "5X on other online travel",
   p: {
    S5: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ],
  hotels: [ {
   r: 10,
   via: "10X on Cleartrip or Yatra"
  }, {
   r: 5,
   via: "5X on other online travel",
   p: {
    S5: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ],
  online: [ {
   r: 10,
   via: "10X on Myntra, BookMyShow, Tata CLiQ, Apollo 24|7, Netmeds, IGP and Dominos"
  }, {
   r: 5,
   via: "5X on other online spends",
   p: {
    S5: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ],
  amazon: [ {
   r: 5,
   via: "5X online (Amazon is not a 10X partner)",
   p: {
    S5: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ],
  flipkart: [ {
   r: 5,
   via: "5X online; Myntra is 10X",
   p: {
    S5: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ],
  electronics: [ {
   r: 5,
   via: "5X online",
   p: {
    S5: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ],
  zomato: [ {
   r: 5,
   via: "5X online",
   p: {
    S5: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ]
 }),
 ms: [ {
  at: 1e5,
  cash: 2e3,
  label: "₹2,000 Cleartrip or Yatra e-voucher at ₹1L of online spend"
 }, {
  at: 2e5,
  cash: 2e3,
  label: "Another at ₹2L of online spend"
 } ],
 perks: "₹2,000 travel e-vouchers at ₹1L and ₹2L of online spend; ₹500 Amazon voucher on paying the fee",
 notes: [ "The milestones count online spend only; the planner uses total card spend, so treat them as a best case.", "The 10X partner list and the 10,000-point cap on 5X come from SBI notices and a card tracker; SBI's newer rewards table says partner spends are not capped, which the planner follows; an older SimplyCLICK terms document caps 10X at 10,000 points a month, so heavy partner spenders should check their statement. Fuel, rent, wallet loads, government and gaming earn nothing." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/simplyclick-sbi-card.html"
}, {
 id: "simplysave",
 name: "SimplySAVE SBI Card",
 short: "SimplySAVE",
 bank: "SBI",
 cur: "sbiRP",
 fee: 499,
 waiver: 1e5,
 status: "open",
 a: "#bd6c26",
 b: "#321b0d",
 fx: 4.13,
 pools: {
  SS: {
   cap: 5e3,
   label: "10X on dining, movies, departmental stores and grocery, 5,000 points a month"
  }
 },
 r: Object.assign(base(.67, "1 point per ₹150", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "telecom", "offline" ]), {
  dining: [ {
   r: 20 / 3,
   via: "10X on dining and movies: 10 points per ₹150",
   p: {
    SS: 20 / 3
   }
  }, {
   r: .67,
   via: "1 point per ₹150"
  } ],
  grocery: [ {
   r: 20 / 3,
   via: "10X on grocery and departmental stores",
   p: {
    SS: 20 / 3
   }
  }, {
   r: .67,
   via: "1 point per ₹150"
  } ]
 }),
 perks: "10X points on dining, movies, departmental stores and grocery",
 notes: [ "The 5,000-point monthly cap on 10X is from a card tracker; SBI's page does not print it. Fuel, rent, government and gaming earn nothing." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/simplysave-sbi-card.html"
}, {
 id: "sbiprime",
 name: "SBI Card PRIME",
 short: "SBI PRIME",
 bank: "SBI",
 cur: "sbiRP",
 fee: 2999,
 waiver: 3e5,
 status: "open",
 a: "#344e8f",
 b: "#111a35",
 fx: 4.13,
 pools: {
  PR: {
   cap: 7500,
   label: "10 points per ₹100 categories, 7,500 points a month (treated as one shared cap)"
  }
 },
 r: Object.assign(base(2, "2 points per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "telecom", "offline" ]), {
  dining: [ {
   r: 10,
   via: "10 points per ₹100 on dining and movies",
   p: {
    PR: 10
   }
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ],
  grocery: [ {
   r: 10,
   via: "10 points per ₹100 on grocery and departmental stores (not Metro, Reliance Market or Walmart)",
   p: {
    PR: 10
   }
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ]
 }),
 ms: [ {
  at: 2e5,
  cash: 4e3,
  label: "₹1,000 Pizza Hut e-voucher for each quarter with ₹50,000 spend (all four quarters)"
 }, {
  at: 5e5,
  cash: 7e3,
  label: "₹7,000 Yatra or Pantaloons e-gift voucher at ₹5L"
 } ],
 perks: "₹1,000 Pizza Hut voucher each quarter on ₹50,000 spend; ₹7,000 voucher at ₹5L",
 notes: [ "The 20 points per ₹100 on utility standing instructions applies only to older registrations and is not counted.", "Fuel, rent, government, wallet loads and gaming earn nothing. The quarterly voucher is shown as one yearly step." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/sbi-card-prime.html"
}, {
 id: "sbielite",
 name: "SBI Card ELITE",
 short: "SBI ELITE",
 bank: "SBI",
 cur: "sbiRP",
 fee: 4999,
 waiver: 1e6,
 status: "open",
 a: "#395077",
 b: "#111522",
 fx: 2.35,
 pools: {
  EL: {
   cap: 1e4,
   label: "5X on dining, departmental stores and grocery, 10,000 points a month"
  }
 },
 r: Object.assign(base(2, "2 points per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "telecom", "offline" ]), {
  dining: [ {
   r: 10,
   via: "5X on dining",
   p: {
    EL: 10
   }
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ],
  grocery: [ {
   r: 10,
   via: "5X on grocery and departmental stores (not Metro, Reliance Market or Walmart)",
   p: {
    EL: 10
   }
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ],
  intl: [ {
   r: 2,
   via: "2 points per ₹100 abroad; 1.99% + GST markup",
   fx: 1
  } ]
 }),
 ms: [ {
  at: 3e5,
  pts: 1e4,
  label: "10,000 bonus points at ₹3L"
 }, {
  at: 4e5,
  pts: 1e4,
  label: "10,000 more at ₹4L"
 }, {
  at: 5e5,
  pts: 15e3,
  label: "15,000 more at ₹5L"
 }, {
  at: 8e5,
  pts: 15e3,
  label: "15,000 more at ₹8L"
 } ],
 perks: "Up to 50,000 bonus points a year; 1.99% forex markup",
 notes: [ "The 10,000-point monthly cap on 5X is from a card tracker; SBI's page does not print it. Fuel, rent, government, wallet loads and gaming earn nothing." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/sbi-card-elite.html"
}, {
 id: "irctcsbi",
 name: "IRCTC SBI Card",
 short: "IRCTC SBI",
 bank: "SBI",
 cur: "irctcSbiRP",
 fee: 500,
 status: "open",
 a: "#264e81",
 b: "#0c1827",
 fx: 4.13,
 r: Object.assign(base(.8, "1 point per ₹125", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ]), {
  rail: [ {
   r: 8,
   via: "10 points per ₹125 on AC1, AC2, AC3, Executive and Chair Car tickets on IRCTC, plus a 1% booking-charge waiver"
  }, {
   r: .8,
   via: "Other classes, 1 point per ₹125"
  } ]
 }),
 perks: "Up to 10% back on AC train tickets booked on IRCTC; 4 railway lounge visits a year",
 notes: [ "Points are worth ₹1 only against IRCTC tickets; as statement credit they are worth ₹0.25.", "Fuel, rent, government, wallet loads and cash earn nothing. No spend-based fee waiver was found." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/travel/irctc-rupay-sbi-card.page"
}, {
 id: "phonepepurple",
 name: "PhonePe SBI Card PURPLE",
 short: "PhonePe PURPLE",
 bank: "SBI",
 cur: "phonepeRP",
 fee: 499,
 waiver: 1e5,
 checked: "2026-11-22",
 status: "open",
 a: "#66478f",
 b: "#201432",
 pools: {
  PP: {
   cap: 1e3,
   label: "PhonePe app spends, 1,000 points a month"
  },
  PI: {
   cap: 250,
   label: "PhonePe app insurance, 250 points a month"
  },
  PO: {
   cap: 1e3,
   label: "Online spends, 1,000 points a month"
  },
  PX: {
   cap: 750,
   label: "Other spends, 750 points a month"
  }
 },
 r: {
  phonepe: [ {
   r: 3,
   via: "3 points per ₹100 on PhonePe app spends",
   p: {
    PP: 3
   }
  } ],
  ppUtilities: [ {
   r: 3,
   via: "3 points per ₹100 on bills paid in the PhonePe app",
   p: {
    PP: 3
   }
  } ],
  ppInsurance: [ {
   r: 3,
   via: "3 points per ₹100 on insurance paid in the PhonePe app",
   p: {
    PI: 3
   }
  } ],
  amazon: [ {
   r: 2,
   via: "2 points per ₹100 online",
   p: {
    PO: 2
   }
  } ],
  flipkart: [ {
   r: 2,
   via: "2 points per ₹100 online",
   p: {
    PO: 2
   }
  } ],
  online: [ {
   r: 2,
   via: "2 points per ₹100 online",
   p: {
    PO: 2
   }
  } ],
  electronics: [ {
   r: 2,
   via: "2 points per ₹100 online",
   p: {
    PO: 2
   }
  } ],
  swiggy: [ {
   r: 2,
   via: "2 points per ₹100 online",
   p: {
    PO: 2
   }
  } ],
  zomato: [ {
   r: 2,
   via: "2 points per ₹100 online",
   p: {
    PO: 2
   }
  } ],
  flights: [ {
   r: 1,
   via: "1 point per ₹100",
   p: {
    PX: 1
   }
  } ],
  hotels: [ {
   r: 1,
   via: "1 point per ₹100",
   p: {
    PX: 1
   }
  } ],
  dining: [ {
   r: 1,
   via: "1 point per ₹100",
   p: {
    PX: 1
   }
  } ],
  grocery: [ {
   r: 1,
   via: "1 point per ₹100",
   p: {
    PX: 1
   }
  } ],
  telecom: [ {
   r: 1,
   via: "1 point per ₹100",
   p: {
    PX: 1
   }
  } ],
  offline: [ {
   r: 1,
   via: "1 point per ₹100",
   p: {
    PX: 1
   }
  } ]
 },
 ms: [ {
  at: 3e5,
  cash: 3e3,
  label: "₹3,000 Yatra voucher at ₹3L"
 } ],
 perks: "₹500 PhonePe gift card on joining; ₹3,000 Yatra voucher at ₹3L",
 notes: [ "From 1 July 2026, utilities, insurance and UPI paid outside the PhonePe app earn nothing, and nor do tolls, gifts, jewellery and education. Fuel, rent, wallet loads and government earn nothing. Nothing under ₹100.", "The 1,000-point cap on other spends and the ₹3L voucher are from a card tracker." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/sbi-card-en/assets/docs/pdf/ekit-tncs/PhonePe-Purple-pdf-27Apr2026.pdf"
}, {
 id: "bpclsbi",
 name: "BPCL SBI Card",
 short: "BPCL SBI",
 bank: "SBI",
 cur: "bpcl",
 fee: 499,
 waiver: 1e5,
 status: "open",
 a: "#315290",
 b: "#101b3b",
 fx: 4.13,
 pools: {
  BF: {
   cap: 1300,
   label: "BPCL fuel points, 1,300 a cycle"
  },
  BD: {
   cap: 5e3,
   label: "Dining, departmental stores, grocery and movies, 5,000 points a month"
  }
 },
 r: Object.assign(base(1, "1 point per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "telecom", "offline" ]), {
  fuel: [ {
   r: 13,
   pump: "bpcl",
   via: "13 points per ₹100 at BPCL on fills up to ₹4,000; 1,300 points a cycle",
   p: {
    BF: 13
   }
  } ],
  dining: [ {
   r: 5,
   via: "5 points per ₹100 on dining and movies",
   p: {
    BD: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ],
  grocery: [ {
   r: 5,
   via: "5 points per ₹100 on grocery and departmental stores (not Metro, Reliance Market or Walmart)",
   p: {
    BD: 5
   }
  }, {
   r: 1,
   via: "1 point per ₹100"
  } ]
 }),
 perks: "3.25% back in points at BPCL plus a 1% surcharge waiver (₹100 a month)",
 notes: [ "The fee waiver rose from ₹50,000 to ₹1 lakh of yearly spend on 1 May 2026.", "Wallet loads, rent and EMI earn nothing; fuel at other pumps earns nothing extra." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/bpcl-sbi-card.html"
}, {
 id: "relianceprime",
 name: "Reliance SBI Card PRIME",
 short: "Reliance PRIME",
 bank: "SBI",
 cur: "sbiRP",
 fee: 2999,
 waiver: 3e5,
 status: "open",
 a: "#4a4e7c",
 b: "#121426",
 fx: 4.13,
 pools: {
  RD: {
   cap: 7500,
   label: "Dining, movies and domestic airlines, 7,500 points a cycle"
  },
  RI: {
   cap: 7500,
   label: "Spends abroad, 7,500 points a cycle"
  }
 },
 r: Object.assign(base(2, "2 points per ₹100", [ "amazon", "flipkart", "swiggy", "zomato", "telecom", "offline" ]), {
  online: [ {
   r: 20,
   via: "20 points per ₹100 on AJIO or JioMart"
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ],
  grocery: [ {
   r: 10,
   via: "10 points per ₹100 at Reliance Smart and other Reliance Retail stores"
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ],
  electronics: [ {
   r: 10,
   via: "10 points per ₹100 at Reliance Digital"
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ],
  dining: [ {
   r: 5,
   via: "5 points per ₹100 on dining and movies",
   p: {
    RD: 5
   }
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ],
  flights: [ {
   r: 5,
   via: "5 points per ₹100 on domestic airlines",
   p: {
    RD: 5
   }
  }, {
   r: 2,
   via: "2 points per ₹100"
  } ],
  hotels: [ {
   r: 2,
   via: "2 points per ₹100"
  } ],
  intl: [ {
   r: 5,
   via: "5 points per ₹100 abroad; 3.5% + GST markup",
   p: {
    RI: 5
   },
   fx: 1
  }, {
   r: 2,
   via: "2 points per ₹100 abroad",
   fx: 1
  } ]
 }),
 ms: [ {
  at: 75e3,
  cash: 1500,
  label: "₹1,500 Reliance Retail voucher at ₹75,000"
 }, {
  at: 15e4,
  cash: 2250,
  label: "₹2,250 voucher at ₹1.5L"
 }, {
  at: 3e5,
  cash: 5e3,
  label: "₹5,000 voucher at ₹3L"
 } ],
 perks: "Up to ₹8,750 of Reliance Retail vouchers a year; 5% back in points on AJIO and JioMart",
 notes: [ "Rates and vouchers are from a card tracker, citing SBI's card terms (AJIO and JioMart rose to 20 points on 1 October 2025). The vouchers work only at Reliance Retail.", "Reliance Jewels is not counted separately. Fuel, wallet loads, rent, government and EMI earn nothing." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/reliance-sbi-card-prime.html"
}), CARDS.push({
 id: "airtelaxis",
 name: "Airtel Axis Bank",
 short: "Airtel Axis",
 bank: "Axis",
 cur: "cash",
 fee: 500,
 waiver: 2e5,
 checked: "2026-11-22",
 status: "open",
 a: "#8f1834",
 b: "#260d19",
 fx: 4.13,
 pools: {
  AT: {
   cap: 200,
   baseX: 2,
   label: "25% Airtel bills: capped at twice the 1% base cashback you earn that month"
  },
  AU: {
   cap: 100,
   baseX: 1,
   label: "10% utilities in Airtel Thanks: capped at the 1% base cashback you earn that month"
  },
  ZO: {
   cap: 200,
   label: "Zomato 10% value back, ₹200 a month"
  }
 },
 r: Object.assign(base(1, "1% cashback", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "dining", "grocery", "offline", "medical", "transport", "subscriptions" ]), {
  telecom: [ {
   r: 25,
   via: "25% on Airtel mobile, broadband and DTH bills paid in the Airtel Thanks app",
   p: {
    AT: 25
   }
  } ],
  utilities: [ {
   r: 10,
   via: "10% on electricity, gas and other bills paid in the Airtel Thanks app",
   p: {
    AU: 10
   }
  } ],
  zomato: [ {
   r: 10,
   via: "10% value back to your Zomato wallet; ₹499 minimum order; ₹200 a month",
   p: {
    ZO: 10
   }
  }, {
   r: 1,
   via: "1%"
  } ],
  intl: [ {
   r: 1,
   fx: 1,
   via: "1% abroad; 3.5% + GST markup"
  } ]
 }),
 perks: "₹250 Amazon voucher on the first transaction (paid cards only); 10% value back on Zomato, Blinkit and District",
 notes: [ "Since 12 Apr 2026 the 25% Airtel cashback is capped at twice, and the 10% utility cashback at once, the 1% base cashback you earn that month. The planner works these caps out from your other spending each month.", "Zomato and Blinkit value back goes to the partner wallet, not your card statement.", "Standard Axis exclusions assumed (fuel, rent, wallet loads, insurance, education, government, jewellery, gift cards, tolls). Apply through the Airtel Thanks app." ],
 source: "https://www.axis.bank.in/docs/default-source/default-document-library/terms-and-conditions-for-airtel-cbcc-cvp.pdf"
}, {
 id: "myzone",
 name: "Axis Bank My Zone",
 short: "My Zone",
 bank: "Axis",
 cur: "axisEdge",
 fee: 500,
 status: "open",
 a: "#711c44",
 b: "#210e1a",
 fx: 4.13,
 r: Object.assign(base(2, "4 EDGE Reward Points per ₹200", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "medical", "transport", "subscriptions" ]), {
  intl: [ {
   r: 2,
   fx: 1,
   via: "4 points per ₹200 abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 15e4,
  pts: 1e3,
  label: "1,000 points at ₹1.5L a year"
 } ],
 perks: "₹120 off Swiggy twice a month; District movie buy-one-get-one up to ₹200 a month (from 1 Nov 2026 needs ₹25,000 spend in the past 3 months)",
 notes: [ "No points on movies, fuel, insurance, wallet loads, rent, utilities, education, government, EMI, jewellery, gift cards or tolls.", "The fee has no spend waiver." ],
 source: "https://www.axis.bank.in/cards/credit-card/axis-bank-my-zone-credit-card"
}, {
 id: "axisneo",
 name: "Axis Bank Neo",
 short: "Neo",
 bank: "Axis",
 cur: "axisEdge",
 fee: 250,
 status: "open",
 a: "#69284c",
 b: "#1d1020",
 fx: 4.13,
 r: Object.assign(base(.5, "1 EDGE Reward Point per ₹200", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline" ]), {
  intl: [ {
   r: .5,
   fx: 1,
   via: "1 point per ₹200 abroad; 3.5% + GST markup"
  } ]
 }),
 perks: "Partner discounts: ₹120 off Zomato, up to 15% off Myntra and BookMyShow, 5% off Paytm recharges",
 notes: [ "Axis's product page calls this card lifetime free, but its fee schedule lists ₹250. Check your offer.", "Exclusions assumed to match other Axis cards (fuel, rent, wallet loads, utilities, insurance, education, government, jewellery, gift cards, tolls).", "From 1 Nov 2026, entertainment offers need ₹25,000 of spend in the past 3 months." ],
 source: "https://www.axis.bank.in/cards/credit-card/axis-bank-neo-credit-card"
}, {
 id: "axisiocl",
 name: "IndianOil Axis Bank",
 short: "IOCL Axis",
 bank: "Axis",
 cur: "axisEdge",
 fee: 500,
 waiver: 35e4,
 status: "open",
 a: "#8c3151",
 b: "#24101a",
 fx: 4.13,
 pools: {
  ION: {
   cap: 5e3,
   label: "Online 5 points per ₹100, on up to ₹5,000 a month"
  }
 },
 r: Object.assign(base(1, "1 EDGE Reward Point per ₹100", [ "flights", "hotels", "swiggy", "zomato", "dining", "grocery", "offline", "telecom", "medical", "transport" ]), {
  fuel: [ {
   r: 20,
   pump: "iocl",
   cap: 5e3,
   via: "20 points per ₹100 (4%) at IndianOil outlets; ₹400–₹4,000 a transaction; up to ₹5,000 a month"
  } ],
  amazon: [ {
   r: 5,
   via: "5 points per ₹100 online (1%); ₹100–₹5,000 a transaction",
   p: {
    ION: 100
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  flipkart: [ {
   r: 5,
   via: "5 points per ₹100 online (1%)",
   p: {
    ION: 100
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  online: [ {
   r: 5,
   via: "5 points per ₹100 online (1%)",
   p: {
    ION: 100
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  electronics: [ {
   r: 5,
   via: "5 points per ₹100 online (1%)",
   p: {
    ION: 100
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  subscriptions: [ {
   r: 5,
   via: "5 points per ₹100 online (1%)",
   p: {
    ION: 100
   }
  }, {
   r: 1,
   via: "Base"
  } ],
  intl: [ {
   r: 1,
   fx: 1,
   via: "1 point per ₹100 abroad; 3.5% + GST markup"
  } ]
 }),
 perks: "Up to 1,250 points on the first fuel transaction; 1% surcharge waiver at IndianOil, up to ₹50 a cycle; first-year annual fee nil",
 notes: [ "No points on insurance, gold and jewellery, wallet loads, rent, utilities, government or education. Gift cards and tolls excluded from 28 Aug 2026.", "IndianOil fuel above ₹5,000 a month is not counted; Axis does not say what it earns.", "Rent and wallet loads do not count toward the ₹3.5 lakh fee waiver." ],
 source: "https://www.axis.bank.in/cards/credit-card/indianoil-axis-bank-credit-card"
}, {
 id: "burgprivate",
 name: "Axis Burgundy Private – The One Card",
 short: "Burgundy Private",
 bank: "Axis",
 cur: "axisBP",
 fee: 1e5,
 checked: "2026-12-12",
 status: "gated",
 gate: "axisBurgPvt",
 a: "#4a3c2a",
 b: "#16110b",
 fx: 0,
 pools: {
  BI: {
   cap: 6e3,
   label: "Insurance points capped at 6,000 a month"
  }
 },
 r: Object.assign(base(7.5, "15 EDGE Reward Points per ₹200", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "education", "medical", "transport", "subscriptions" ]), {
  intl: [ {
   r: 7.5,
   via: "15 points per ₹200 abroad; no forex markup"
  } ],
  rent: [ {
   r: 7.5,
   cap: 1e5,
   fee: 1.18,
   nm: 1,
   via: "Rent up to ₹1 lakh a month, less the 1% + GST rent fee"
  } ],
  insurance: [ {
   r: 7.5,
   via: "15 points per ₹200; 6,000 points a month cap",
   p: {
    BI: 7.5
   }
  } ]
 }),
 perks: "No forex markup; unlimited lounges for primary and add-on cards with 12 guest visits; 8 meet-and-assists and 54 golf rounds a year",
 notes: [ "Only for Axis Burgundy Private clients. Free if your Total Relationship Value stays at ₹5 crore or more; below that the fee is ₹1 lakh + GST (raised from ₹50,000 on 1 Sep 2026). The planner charges the fee; ignore it if you meet the ₹5 crore level.", "No points on EMI, government, gold and jewellery, fuel, utilities or telecom. Wallet loads are assumed excluded. Education is not on the exclusion list.", "Transfers assumed at Magnus for Burgundy ratios (5:4; 5:2 to Avios, Accor and Cathay)." ],
 source: "https://www.axis.bank.in/docs/default-source/default-document-library/bp-rewards-program-tnc.pdf"
}, {
 id: "icicicoral",
 name: "ICICI Bank Coral",
 short: "ICICI Coral",
 bank: "ICICI",
 cur: "iciciStd",
 fee: 500,
 waiver: 15e4,
 status: "open",
 a: "#7a2a2e",
 b: "#241012",
 fx: 4.13,
 r: Object.assign(base(2, "2 Reward Points per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "telecom", "medical", "transport", "subscriptions" ]), {
  utilities: [ {
   r: 1,
   via: "1 point per ₹100"
  } ],
  insurance: [ {
   r: 1,
   via: "1 point per ₹100"
  } ],
  govt: [ {
   r: 1,
   via: "1 point per ₹100; counted as a utility"
  } ],
  intl: [ {
   r: 2,
   fx: 1,
   via: "2 points per ₹100 abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 2e5,
  pts: 2e3,
  label: "2,000 points at ₹2L"
 } ].concat([ 3, 4, 5, 6, 7, 8, 9, 10 ].map((e => ({
  at: 1e5 * e,
  pts: 1e3,
  label: "1,000 more at ₹" + e + "L (10,000 a year cap)"
 })))),
 perks: "BookMyShow offer needs ₹25,000 of spend the previous quarter",
 notes: [ "The complimentary INOX benefit ends on 15 Dec 2026. Card replacement costs ₹300 + GST from 11 Dec 2026.", "Transport spends (rail, bus, cabs, tolls) earn points only on the first ₹10,000 a month since 1 Feb 2026, and a 1% fee applies past ₹50,000 a month.", "No points on fuel, rent or wallet loads.", "ICICI does not say whether education earns, so it is left out.", "RuPay UPI earning is not modeled." ],
 source: "https://www.icici.bank.in/personal-banking/cards/credit-card/coral-credit-card"
}, {
 id: "icicirubyx",
 name: "ICICI Bank Rubyx",
 short: "ICICI Rubyx",
 bank: "ICICI",
 cur: "iciciStd",
 fee: 2e3,
 waiver: 3e5,
 status: "open",
 a: "#6e2a32",
 b: "#200c10",
 fx: 4.13,
 r: Object.assign(base(2, "2 Reward Points per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "telecom", "medical", "transport", "subscriptions" ]), {
  utilities: [ {
   r: 1,
   via: "1 point per ₹100"
  } ],
  insurance: [ {
   r: 1,
   via: "1 point per ₹100"
  } ],
  govt: [ {
   r: 1,
   via: "1 point per ₹100; counted as a utility"
  } ],
  intl: [ {
   r: 4,
   fx: 1,
   via: "4 points per ₹100 abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 3e5,
  pts: 3e3,
  label: "3,000 points at ₹3L"
 } ].concat([ 4, 5, 6, 7, 8, 9, 10, 11 ].map((e => ({
  at: 1e5 * e,
  pts: 1500,
  label: "1,500 more at ₹" + e + "L (15,000 a year cap)"
 })))),
 perks: "Joining fee ₹3,000 + GST; annual fee ₹2,000 + GST, waived at ₹3 lakh",
 notes: [ "Complimentary air accident insurance and the INOX benefit both end on 15 Dec 2026. Card replacement costs ₹300 + GST from 11 Dec 2026.", "Transport spends (rail, bus, cabs, tolls) earn points only on the first ₹20,000 a month since 1 Feb 2026, and a 1% fee applies past ₹50,000 a month.", "No points on fuel, rent or wallet loads. ICICI does not say whether education earns, so it is left out." ],
 source: "https://www.icici.bank.in/personal-banking/cards/credit-card/rubyx-credit-card"
}, {
 id: "icicisapphiro",
 name: "ICICI Bank Sapphiro",
 short: "ICICI Sapphiro",
 bank: "ICICI",
 cur: "iciciStd",
 fee: 3500,
 waiver: 6e5,
 waiverGt: 1,
 status: "open",
 a: "#4c3056",
 b: "#170e1c",
 fx: 4.13,
 r: Object.assign(base(2, "2 Reward Points per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "telecom", "medical", "transport", "subscriptions" ]), {
  utilities: [ {
   r: 1,
   via: "1 point per ₹100"
  } ],
  insurance: [ {
   r: 1,
   via: "1 point per ₹100"
  } ],
  govt: [ {
   r: 1,
   via: "1 point per ₹100; counted as a utility"
  } ],
  intl: [ {
   r: 4,
   fx: 1,
   via: "4 points per ₹100 abroad; 3.5% + GST markup"
  } ]
 }),
 ms: [ {
  at: 4e5,
  pts: 4e3,
  label: "4,000 points at ₹4L"
 } ].concat([ 5, 6, 7, 8, 9, 10, 11, 12 ].map((e => ({
  at: 1e5 * e,
  pts: 2e3,
  label: "2,000 more at ₹" + e + "L (20,000 a year cap)"
 })))),
 perks: "Joining fee ₹6,500 + GST; annual fee ₹3,500 + GST, waived at ₹6 lakh",
 notes: [ "Complimentary air accident and related insurance (including cancellation cover) ends on 15 Dec 2026. Card replacement costs ₹300 + GST from 11 Dec 2026.", "Transport spends (rail, bus, cabs, tolls) earn points only on the first ₹20,000 a month since 1 Feb 2026, and a 1% fee applies past ₹50,000 a month.", "No points on fuel, rent or wallet loads. ICICI does not say whether education earns, so it is left out." ],
 source: "https://www.icici.bank.in/personal-banking/cards/credit-card/sapphiro-card"
}, {
 id: "icicimmt",
 name: "MakeMyTrip ICICI Bank",
 short: "MMT ICICI",
 bank: "ICICI",
 cur: "mmtCash",
 fee: 999,
 waiver: 3e5,
 status: "open",
 upi: 1,
 a: "#24475f",
 b: "#0c1722",
 fx: 0,
 pools: {
  MI: {
   cap: 83,
   label: "Insurance myCash, 1,000 a year"
  }
 },
 r: Object.assign(base(1, "1 myCash per ₹100", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "utilities", "telecom", "education", "medical", "subscriptions" ]), {
  hotels: [ {
   r: 6,
   via: "6 myCash per ₹100 on MakeMyTrip hotels"
  }, {
   r: 1,
   via: "1 myCash per ₹100 elsewhere"
  } ],
  flights: [ {
   r: 3,
   via: "3 myCash per ₹100 on MakeMyTrip flights"
  }, {
   r: 1,
   via: "1 myCash per ₹100 elsewhere"
  } ],
  transport: [ {
   r: 3,
   via: "3 myCash per ₹100 on MakeMyTrip cabs and buses"
  }, {
   r: 1,
   via: "1 elsewhere"
  } ],
  intl: [ {
   r: 1,
   fx: 1,
   via: "1 myCash per ₹100 abroad; no forex markup from 10 Nov 2026"
  } ],
  upi: [ {
   r: 1,
   via: "1 myCash per ₹100 on UPI (RuPay card); RuPay coins on top not counted"
  } ],
  insurance: [ {
   r: 1,
   via: "1 myCash per ₹100; 1,000 a year",
   p: {
    MI: 1
   }
  } ]
 }),
 perks: "No forex markup from 10 Nov 2026; myCash is worth ₹1 and expires 2 years after it is credited",
 notes: [ "The complimentary INOX benefit ends on 15 Dec 2026. Card replacement costs ₹300 + GST from 11 Dec 2026.", "1 myCash = ₹1, but it can only be spent on MakeMyTrip and cannot be cashed out.", "Train bookings on MakeMyTrip earn a flat 25 myCash each (not modeled).", "No myCash on rent, EMI or fees. ICICI does not mention fuel, wallet loads, government or jewellery, so they are left out." ],
 source: "https://promos.makemytrip.com/mmt-icici-rupay-card-terms.html"
}), CARDS.push({
 id: "zenithplus",
 name: "AU Zenith+",
 short: "Zenith+",
 bank: "AU",
 cur: "au1",
 fee: 4999,
 waiver: 8e5,
 checked: "2026-12-09",
 status: "open",
 a: "#314d63",
 b: "#111820",
 fx: 0,
 pools: {
  ZC: {
   cap: 1e3,
   label: "Utility, telecom, insurance, education, government and rent points, 1,000 a cycle"
  }
 },
 r: Object.assign(base(1, "1 point per ₹100 (₹1 a point)", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "grocery", "offline" ]), {
  dining: [ {
   r: 2,
   via: "2 points per ₹100 on dining"
  } ],
  flights: [ {
   r: 2,
   via: "2 points per ₹100 on travel"
  } ],
  hotels: [ {
   r: 2,
   via: "2 points per ₹100 on travel"
  } ],
  intl: [ {
   r: 0,
   fx: 1,
   via: "No points abroad and no forex markup from 1 Dec 2026 (AU schedule of charges)"
  } ],
  utilities: [ {
   r: 1,
   via: "1 point per ₹100, capped",
   p: {
    ZC: 1
   }
  } ],
  telecom: [ {
   r: 1,
   via: "1 point per ₹100, capped",
   p: {
    ZC: 1
   }
  } ],
  insurance: [ {
   r: 1,
   via: "1 point per ₹100, capped",
   p: {
    ZC: 1
   }
  } ],
  education: [ {
   r: 1,
   via: "1 point per ₹100, capped",
   p: {
    ZC: 1
   }
  } ],
  govt: [ {
   r: 1,
   via: "1 point per ₹100, capped",
   p: {
    ZC: 1
   }
  } ],
  rent: [ {
   r: 1,
   via: "1 point per ₹100, capped",
   p: {
    ZC: 1
   }
  } ]
 }),
 ms: [ {
  at: 9e5,
  pts: 12e3,
  label: "1,000 points each statement cycle with ₹75,000 retail spend (assumes even monthly spend)"
 } ],
 perks: "₹5,000 welcome voucher on activation; Taj Epicure at ₹12L; fee waived at ₹8L",
 notes: [ "Fuel, transportation, BBPS, cash, EMI and quasi-cash earn nothing.", "Utility, telecom, insurance, education, government and rent points are capped at 1,000; the planner treats this as one shared cap per cycle.", "Zenith+ kept its 0.99% markup; the 1 Oct 2026 rise to 3.49% hit Zenith and Vetta, not Zenith+." ],
 source: "https://www.au.bank.in/premium-banking/credit-cards/zenith-plus-credit-card"
}, {
 id: "idfcselect",
 name: "IDFC FIRST Select",
 short: "FIRST Select",
 bank: "IDFC FIRST",
 cur: "idfcStd",
 fee: 0,
 status: "open",
 a: "#8b3041",
 b: "#241017",
 fx: 0,
 r: Object.assign(base(1.5, "3X: 3 points per ₹200", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "grocery", "offline" ]), {
  dining: [ {
   r: 5,
   via: "10X: 10 points per ₹200 on dining"
  } ],
  flights: [ {
   r: 5,
   via: "10X: 10 points per ₹200 on travel"
  } ],
  hotels: [ {
   r: 5,
   via: "10X: 10 points per ₹200 on travel"
  } ],
  utilities: [ {
   r: .5,
   via: "1X: 1 point per ₹200"
  } ],
  insurance: [ {
   r: .5,
   via: "1X: 1 point per ₹200"
  } ],
  rail: [ {
   r: .5,
   via: "1X: 1 point per ₹200"
  } ],
  intl: [ {
   r: 5,
   fx: 1,
   via: "10X: 10 points per ₹200 on international spends; 0% markup"
  } ]
 }),
 perks: "Lifetime free (₹199 + GST on the UPI variant); 0% forex; needs ₹12L income",
 notes: [ "International spends earn 10X at 0% markup (IDFC notice, effective 18 Jun 2026); the old ₹20,000-a-cycle threshold for 10X is gone.", "Rent, education, government and wallet loads are excluded from 10X; the issuer implies 3X but does not say so, so they are not scored.", "Fuel, EMI and cash earn nothing. Points are earned only up to the credit limit each cycle and post only if the minimum due is paid on time. ₹99 + GST per redemption." ],
 source: "https://www.idfcfirst.bank.in/credit-card/select"
}, {
 id: "idfcwow",
  secured: 1,
  name: "IDFC FIRST WOW!",
 short: "FIRST WOW!",
 bank: "IDFC FIRST",
 cur: "idfcStd",
 fee: 199,
 status: "open",
 a: "#783140",
 b: "#1e1016",
 fx: 0,
 r: Object.assign(base(2, "4 points per ₹200", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ]), {
  intl: [ {
   r: 2,
   fx: 1,
   via: "4 points per ₹200 abroad; 0% markup"
  } ],
  utilities: [ {
   r: .5,
   via: "1 point per ₹200"
  } ],
  insurance: [ {
   r: .5,
   via: "1 point per ₹200"
  } ],
  rail: [ {
   r: .5,
   via: "1 point per ₹200"
  } ]
 }),
 perks: "Secured card against an FD of ₹20,000+ (limit = 100% of FD); joining and yearly fee ₹199 + GST (IDFC's page also calls it free for life; the planner uses the fee to stay on the safe side); 10% bonus points on app hotels, 5% on app flights",
 notes: [ "Fuel, EMI and cash earn nothing.", "1% fees apply to utility spend above ₹20,000 a cycle, rent, fuel above ₹30,000 a cycle and third-party education payments (per tracker).", "₹99 + GST per redemption; points valid 24 months." ],
 source: "https://www.idfcfirst.bank.in/credit-card/wow"
}, {
 id: "rblsafari",
 name: "RBL World Safari",
 short: "World Safari",
 bank: "RBL",
 cur: "rbl",
 fee: 3e3,
 status: "open",
 a: "#344a82",
 b: "#10162d",
 fx: 0,
 r: Object.assign(base(2, "2 points per ₹100", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ]), {
  rail: [],
  flights: [ {
   r: 5,
   via: "5 points per ₹100 on travel"
  } ],
  hotels: [ {
   r: 5,
   via: "5 points per ₹100 on travel"
  } ]
 }),
 ms: [ {
  at: 25e4,
  pts: 1e4,
  label: "10,000 points at ₹2.5L"
 }, {
  at: 5e5,
  pts: 15e3,
  label: "15,000 more at ₹5L"
 }, {
  at: 75e4,
  cash: 1e4,
  label: "₹10,000 voucher (Taj, Amazon, etc.) at ₹7.5L"
 } ],
 perks: "0% forex markup; 2 domestic lounge visits a quarter after ₹35,000 prior-quarter spend; no fee waiver",
 notes: [ "International spends earn no points (0% markup).", "Fuel, utilities, insurance, railways, rent, wallet loads and misc. MCC 5960 earn nothing.", "Points are best used at ₹0.25 on flights and hotels via RBL Rewards; ₹99 + GST per redemption day." ],
 source: "https://www.rbl.bank.in/personal-banking/cards/credit-cards/world-safari-credit-card"
}, {
 id: "rblsafarilite",
 name: "RBL World Safari Lite",
 short: "Safari Lite",
 bank: "RBL",
 cur: "rbl",
 fee: 1e3,
 status: "open",
 a: "#385080",
 b: "#10162e",
 fx: 0,
 r: {
  flights: [ {
   r: 5,
   via: "5 points per ₹100 on the RBL Rewards portal"
  }, {
   r: 1,
   via: "1 point per ₹100 on other domestic travel"
  } ],
  hotels: [ {
   r: 5,
   via: "5 points per ₹100 on the RBL Rewards portal"
  }, {
   r: 1,
   via: "1 point per ₹100 on other domestic travel"
  } ]
 },
 ms: [ {
  at: 25e4,
  pts: 5e3,
  label: "5,000 points at ₹2.5L"
 }, {
  at: 5e5,
  pts: 1e4,
  label: "10,000 more at ₹5L"
 } ],
 perks: "0% forex markup; 1 domestic and 1 international lounge visit a quarter after ₹50,000 prior-quarter spend",
 notes: [ "Non-travel spends earn no points; fuel, utilities, insurance, railways, rent, wallets and misc. are excluded.", "Points are worth ₹0.25 on flights and hotels, ₹0.05 otherwise; ₹99 + GST per redemption day." ],
 source: "https://www.rbl.bank.in/personal-banking/cards/credit-cards/world-safari-lite-credit-card"
}, {
 id: "auixigo",
 name: "ixigo AU Credit Card",
 short: "ixigo AU",
 bank: "AU",
 cur: "auPts",
 fee: 0,
 checked: "2026-12-12",
 status: "open",
 upi: 1,
 a: "#2b587e",
 b: "#0d1a29",
 fx: 0,
 pools: {
  IX: {
   cap: 1e4,
   label: "10,000 points a statement cycle"
  }
 },
 r: Object.assign((() => {
  const e = {};
  return [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "upi" ].forEach((a => {
   e[a] = [ {
    r: 2.5,
    via: "5 points per ₹200 online, offline and UPI",
    p: {
     IX: 2.5
    }
   } ];
  })), e;
 })(), {}),
 ms: [ {
  at: 3e5,
  pts: 2e4,
  label: "5,000 points each quarter with ₹75,000 spend (assumes even quarterly spend)"
 } ],
 perks: "Lifetime free for a limited period; 0% forex; 10% off ixigo flights and hotels (up to ₹3,000, once a month); train PG-fee waivers",
 notes: [ "Fuel, rent, insurance, wallets, education, government, BBPS and international spends earn no points.", "Point value of about ₹0.25 is from a tracker, not AU; ₹99 + GST per redemption." ],
 source: "https://www.au.bank.in/personal-banking/credit-cards/ixigo-au-credit-card"
}, {
 id: "energie",
 name: "HPCL ENERGIE BOBCARD",
 short: "ENERGIE",
 bank: "BOBCARD",
 cur: "bobRP",
 fee: 499,
 waiver: 5e4,
 status: "open",
 a: "#1d4f8a",
 b: "#0a1a30",
 pools: {
  EF: {
   cap: 1e3,
   label: "HPCL accelerated points, 1,000 a statement"
  },
  EU: {
   cap: 1e3,
   label: "Utility and departmental-store accelerated points, 1,000 a statement"
  }
 },
 r: Object.assign(base(4 / 3, "2 points per ₹150", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline" ]), {
  fuel: [ {
   r: 16,
   pump: "hpcl",
   via: "24 points per ₹150 at HPCL (fuel, LPG, HP Pay app); 1,000 accelerated points a statement",
   p: {
    EF: 44 / 3
   }
  } ],
  utilities: [ {
   r: 20 / 3,
   via: "10 points per ₹150 on utilities; 1,000 accelerated points a statement",
   p: {
    EU: 16 / 3
   }
  }, {
   r: 4 / 3,
   via: "Base"
  } ]
 }),
 perks: "4% back in points at HPCL plus a 1% surcharge waiver (₹100 a statement); 500 welcome points on ₹5,000 spend in 60 days",
 notes: [ "A point is worth ₹0.25, so the 1,000-point HPCL cap is about ₹250 a statement (roughly ₹6,250 of fuel).", "BOBCARD also gives 10 points per ₹150 at departmental stores; supermarkets are not named, so grocery is shown at the base rate.", "HP Pay wallet loads and direct debit do not qualify; UPI earns base points only.", "Paying through the HP Pay app can add HP Pay's own rewards on top; any card earns those, so they do not change the ranking. The 1% surcharge waiver is also left out, as for every fuel card here." ],
 source: "https://www.bobcard.co.in/view-cards/hpcl-energie"
}, {
 id: "bobetihad",
 name: "BOBCARD Etihad Guest Premium",
 short: "Etihad Premium",
 bank: "BOBCARD",
 cur: "etihad",
 fee: 5e3,
 waiver: 5e5,
 renewPts: 5e3,
 status: "open",
 a: "#8a6a3a",
 b: "#2a1f10",
 fx: 0,
 r: Object.assign(base(2, "2 Etihad Guest miles per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "dining", "utilities", "offline" ]), {
  intl: [ {
   r: 2,
   fx: 1,
   via: "2 miles per ₹100 abroad; 0% forex markup"
  } ],
  grocery: [ {
   r: 0,
   via: "Supermarkets earn no miles"
  } ],
  telecom: [ {
   r: 0,
   via: "Telecom earns no miles"
  } ],
  education: [ {
   r: 0,
   via: "Education earns no miles"
  } ],
  medical: [ {
   r: 0,
   via: "Hospitals earn no miles"
  } ],
  swiggy: [ {
   r: 0,
   via: "Fast food earns no miles"
  } ],
  zomato: [ {
   r: 0,
   via: "Fast food earns no miles"
  } ],
  insurance: [ {
   r: 0,
   via: "Insurance earns no miles"
  } ],
  govt: [ {
   r: 0,
   via: "Government payments earn no miles"
  } ]
 }),
 ms: [ {
  at: 12e5,
  pts: 24e3,
  label: "24,000 miles at ₹12L a year"
 } ],
 perks: "0% forex; Etihad Guest Silver on first use; 6 miles per ₹100 on Etihad Airways; 5,000 miles on renewal",
 notes: [ "Etihad Airways bookings earn 6 miles per ₹100; the planner keeps flights at 2 because most flight spend is on other airlines.", "Supermarkets, telecom, education, hospitals, fast food, insurance, government and fuel earn nothing (exclusions from a card tracker; BOBCARD points to its MITC).", "BOBCARD also lists 500 monthly and 4,000 quarterly bonus miles but does not publish the conditions, so they are not counted. The miles value is an estimate." ],
 source: "https://bobcard.co.in/credit-card-types/bobcard-etihad-guest-premium"
}, {
 id: "scultimate",
 name: "Standard Chartered Ultimate",
 short: "SC Ultimate",
 bank: "Standard Chartered",
 cur: "scRP",
 fee: 5e3,
 renewPts: 5e3,
 checked: "2026-12-04",
 status: "open",
 a: "#1b3b5a",
 b: "#08131f",
 fx: 2.36,
 r: Object.assign(base(10 / 3, "5 points per ₹150 (₹1 a point)", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "telecom", "offline" ]), {
  intl: [ {
   r: 10 / 3,
   fx: 1,
   via: "5 points per ₹150 abroad; 2% + GST markup"
  } ],
  grocery: [ {
   r: 2,
   via: "3 points per ₹150 at supermarkets"
  } ],
  utilities: [ {
   r: 2,
   via: "3 points per ₹150 on utilities"
  } ],
  insurance: [ {
   r: 2,
   via: "3 points per ₹150 on insurance"
  } ],
  education: [ {
   r: 2,
   via: "3 points per ₹150 at schools"
  } ],
  rent: [ {
   r: 2,
   fee: 1,
   via: "3 points per ₹150; 1% + GST rent fee"
  } ],
  govt: [ {
   r: 2,
   via: "3 points per ₹150 on government payments"
  } ]
 }),
 perks: "6,000 points (₹6,000) on paying the joining fee; 5% cashback on duty-free; 4 domestic lounge visits a quarter",
 notes: [ "No spend-based fee waiver. Each renewal: 5,000 points (worth ₹5,000) on paying the ₹5,000 + GST fee, so renewal costs about ₹900 net; not given if the fee is converted to EMI. Year one: 6,000 points on the joining fee (not counted here).", "One Priority Pass visit a month after ₹20,000 spend in the previous month (Standard Chartered page, 22 Nov 2026); not counted in the yearly value.", "Fuel earns nothing (1% surcharge waiver up to ₹1,000 a month). No monthly points cap." ],
 source: "https://www.sc.bank.in/credit-cards/ultimate-card/"
}, {
 id: "solitaire",
 name: "Kotak Solitaire",
 short: "Solitaire",
 bank: "Kotak",
 cur: "kotakAM",
 fee: 25e3,
 relWaived: 1,
 status: "gated",
 gate: "kotakSolitaire",
 a: "#3a3a40",
 b: "#111114",
 fx: 0,
 pools: {
  KU: {
   cap: 1e5,
   label: "Kotak Unbox travel bonus, 1 lakh Air Miles a cycle"
  }
 },
 r: Object.assign(base(3, "3 Air Miles per ₹100", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline" ]), {
  flights: [ {
   r: 10,
   via: "10 Air Miles per ₹100 on Kotak Unbox",
   p: {
    KU: 7
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  hotels: [ {
   r: 10,
   via: "10 Air Miles per ₹100 on Kotak Unbox",
   p: {
    KU: 7
   }
  }, {
   r: 3,
   via: "Direct"
  } ],
  govt: [ {
   r: 3,
   fee: 1,
   via: "Tax payments earn 3 per ₹100; ~1% portal fee"
  } ],
  intl: [ {
   r: 0,
   fx: 1,
   via: "International spends earn no Air Miles; 0% markup"
  } ],
  telecom: [ {
   r: 0,
   via: "Telecom earns no Air Miles"
  } ],
  utilities: [ {
   r: 0,
   via: "Utilities earn no Air Miles"
  } ],
  insurance: [ {
   r: 0,
   via: "Insurance earns no Air Miles"
  } ],
  education: [ {
   r: 0,
   via: "Education earns no Air Miles"
  } ]
 }),
 perks: "Invite-only metal card; nil fee for Solitaire banking customers; 0% forex; up to 3 metal add-ons",
 notes: [ "Rent, wallet, fuel, utilities, telecom, insurance, education, government (except tax), gaming, EMI and international spends earn nothing.", "The fee becomes ₹25,000 + GST if you leave the Solitaire programme." ],
 source: "https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/kotak-solitaire-credit-card/features.html"
}), CARDS.push({
 id: "emeralde",
 name: "ICICI Bank Emeralde",
 short: "ICICI Emeralde",
 bank: "ICICI",
 cur: "iciciStd",
 fee: 12e3,
 waiver: 1e6,
 status: "open",
 a: "#1f5a48",
 b: "#0a1f19",
 fx: 2.36,
 pools: {
  EI: {
   cap: 15e3,
   label: "iShop travel points, 15,000 a month"
  }
 },
 r: Object.assign(base(4, "4 Reward Points per ₹100", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "offline", "telecom", "medical", "transport", "subscriptions" ]), {
  flights: [ {
   r: 6,
   via: "6 points per ₹100 on iShop flights",
   p: {
    EI: 6
   }
  }, {
   r: 4,
   via: "4 points per ₹100 elsewhere"
  } ],
  hotels: [ {
   r: 6,
   via: "6 points per ₹100 on iShop hotels (ICICI advertises up to 12X; not confirmed, so 6 is used)",
   p: {
    EI: 6
   }
  }, {
   r: 4,
   via: "4 points per ₹100 elsewhere"
  } ],
  grocery: [ {
   r: 4,
   via: "4 points per ₹100 on up to ₹40,000 a cycle",
   cap: 4e4
  } ],
  utilities: [ {
   r: 1,
   via: "1 point per ₹100 on up to ₹80,000 a cycle",
   cap: 8e4
  } ],
  insurance: [ {
   r: 1,
   via: "1 point per ₹100 on up to ₹80,000 a cycle",
   cap: 8e4
  } ],
  govt: [ {
   r: 1,
   via: "1 point per ₹100; counted as a utility",
   cap: 8e4
  } ],
  intl: [ {
   r: 4,
   fx: 1,
   via: "4 points per ₹100 abroad; 2% + GST markup"
  } ]
 }),
 perks: "Not the Emeralde Private Metal. Joining and annual fee ₹12,000 + GST each, annual fee waived at ₹10 lakh; unlimited lounges for the primary card; golf, ₹5,000 birthday voucher, cancellation cover up to ₹12,000 twice a year until 15 Dec 2026",
 notes: [ "Complimentary air accident and related insurance (including cancellation cover) ends on 15 Dec 2026. Card replacement costs ₹300 + GST from 11 Dec 2026.", "Transport spends (rail, bus, cabs, tolls) earn points only on the first ₹20,000 a month since 1 Feb 2026, and a 1% fee applies past ₹50,000 a month.", "Points are worth about ₹0.25 as statement credit and up to about ₹0.40 on iShop bookings; 6 points move to 1 Air India mile, about ₹0.17. Expect roughly 1–1.6% back.", "No points on fuel, rent, cash advances or wallet loads. ICICI does not say whether education earns, so it is left out.", "BookMyShow: buy one, get one up to ₹750, 4 times a month, with ₹25,000 of spend the previous quarter. Golf: one round per ₹50,000 spent the previous month, up to 4.", "The ₹12,000 + GST joining fee is due even if you spend ₹10 lakh; ask ICICI to waive it on an upgrade." ],
 source: "https://www.icici.bank.in/personal-banking/cards/credit-card/emeralde-credit-card"
}, {
 id: "aurum",
 name: "SBI Card AURUM",
 short: "AURUM",
 bank: "SBI",
 cur: "sbiRP",
 fee: 9999,
 waiver: 12e5,
 status: "open",
 a: "#5a4a2a",
 b: "#1c160b",
 fx: 2.35,
 r: Object.assign(base(4, "4 Reward Points per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "medical", "transport", "subscriptions" ]), {
  intl: [ {
   r: 4,
   fx: 1,
   via: "4 points per ₹100 abroad; 1.99% + GST markup"
  } ]
 }),
 ms: [ {
  at: 5e5,
  cash: 4e3,
  label: "₹5,000 Tata CLiQ Luxury voucher at ₹5L a year (valued at ₹4,000)"
 }, {
  at: 1e6,
  cash: 7500,
  label: "₹10,000 Taj voucher at ₹10L a year (valued at ₹7,500)"
 }, {
  at: 12e5,
  cash: 14400,
  label: "₹1,500 Tata CLiQ voucher for each month with ₹1L of spend (12 a year, valued at ₹1,200 each)"
 }, {
  at: 2e6,
  cash: 16e3,
  label: "₹20,000 Apple voucher at ₹20L a year (valued at ₹16,000)"
 } ],
 perks: "₹9,999 + GST fee, waived at ₹12 lakh; 40,000 welcome points; unlimited international lounges through DreamFolks and 4 domestic a quarter; BookMyShow tickets worth ₹1,000 a month",
 notes: [ "The vouchers are most of the value: at about ₹2 lakh a month the card returns about 3% if you use the Tata CLiQ, Taj and Apple vouchers; below ₹1 lakh a month it is about 1%.", "The ₹1,500 monthly voucher needs ₹1 lakh in each month. With your usual month repeated, that means ₹12 lakh a year; a lumpy month can still earn one, which the plan does not count.", "SBI's FAQ lists the Taj voucher as ₹8,000 at ₹8 lakh while other pages say ₹10,000 at ₹10 lakh; confirm with SBI.", "No points on fuel, utilities (telecom included, to be safe), insurance, education, government payments, rent or wallet loads. The 40,000 welcome points are not counted." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/lifestyle/aurum-card.page"
}, {
 id: "pioneerheritage",
 name: "IndusInd Pioneer Heritage Metal",
 short: "Pioneer Heritage",
 bank: "IndusInd",
 cur: "indusRP",
 fee: 25e3,
 waiver: 1e6,
 status: "gated",
 gate: "indusPioneer",
 a: "#3d2f22",
 b: "#140f0a",
 fx: 0,
 r: Object.assign(base(1, "1 Reward Point per ₹100 (₹1 each)", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline", "medical", "transport", "subscriptions" ]), {
  intl: [ {
   r: 2.5,
   fx: 1,
   via: "2.5 points per ₹100 abroad; no forex markup reported"
  } ]
 }),
 perks: "For IndusInd Pioneer customers; fees vary by offer (reported: ₹90,000 joining plus ₹25,000 a year, or a one-time ₹1.8 lakh + GST); unlimited lounges and golf (4 games and 4 lessons a month)",
 notes: [ "Sources disagree on the fee and forex markup. Recent reviews say 0% forex (from 5 Oct 2024) and a ₹25,000 annual fee waived at ₹10 lakh; IndusInd's own older page says 1.8% markup. Check your offer letter.", "Cash credit is capped at 30,000 points a month.", "Wallet loads, EMI and insurance earn nothing; utilities, education, government, rent and fuel are left out because IndusInd does not confirm them." ],
 source: "https://www.indusind.bank.in/in/en/personal/cards/credit-card/pioneer-heritage-credit-card.html"
}, {
 id: "primus",
 name: "Axis Primus",
 short: "Primus",
 bank: "Axis",
 cur: "axisPR",
 fee: 3e5,
 renewPts: 15e3,
 status: "gated",
 gate: "axisInvite",
 a: "#2b2b2e",
 b: "#0a0a0b",
 fx: 0,
 r: Object.assign(base(1, "1 EDGE Mile per ₹100", [ "flights", "hotels", "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "utilities", "insurance", "education", "offline", "medical", "transport", "subscriptions" ]), {
  intl: [ {
   r: 1,
   fx: 1,
   via: "1 EDGE Mile per ₹100 abroad; no forex markup"
  } ]
 }),
 ms: [ {
  at: 8e6,
  pts: 6e4,
  label: "15,000 Miles for each calendar quarter with ₹20L of spend (₹80L a year)"
 }, {
  at: 12e6,
  pts: 4e4,
  label: "25,000 a quarter instead at ₹30L a quarter"
 }, {
  at: 2e7,
  pts: 4e4,
  label: "35,000 a quarter instead at ₹50L a quarter"
 } ],
 perks: "Invite-only for Axis Burgundy Private clients; ₹5 lakh + GST joining fee and ₹3 lakh + GST a year, no spend waiver; 15,000 Miles or a ₹20,000 ITC voucher on renewal; no forex markup; unlimited lounges and golf",
 notes: [ "Accor's Axis partner page lists 1 Primus Mile = 5 ALL points, about ₹10 a Mile; yearly caps are not published, so confirm with your relationship manager. Points are valued at ₹1 each in Easy redemption.", "The quarterly bonus needs the spend inside one calendar quarter. With your usual month repeated, the plan counts it only when the yearly total reaches four times the quarterly level.", "Axis publishes no exclusion list for Primus; rent, fuel and government payments are left out to be safe.", "At ₹1 a Mile the card needs over ₹3 crore a year of spend to cover the fee; even at the reported 1:5 ratio it needs about ₹70 lakh." ]
}), CARDS.push({
 id: "sbimileselite",
 name: "SBI Card MILES ELITE",
 short: "MILES ELITE",
 bank: "SBI",
 cur: "sbiTC",
 fee: 4999,
 waiver: 15e5,
 status: "open",
 a: "#1f3b5c",
 b: "#0a1522",
 fx: 2.35,
 r: Object.assign(base(1, "2 Travel Credits per ₹200", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline", "jewel", "medical", "transport", "subscriptions" ]), {
  flights: [ {
   r: 3,
   via: "6 Travel Credits per ₹200 on travel"
  } ],
  hotels: [ {
   r: 3,
   via: "6 Travel Credits per ₹200 on travel"
  } ],
  intl: [ {
   r: 1,
   fx: 1,
   via: "2 Travel Credits per ₹200 abroad; 1.99% + GST markup"
  } ],
  fuel: [ {
   r: 0,
   via: "Fuel earns nothing"
  } ],
  utilities: [ {
   r: 0,
   via: "Utilities earn nothing"
  } ],
  insurance: [ {
   r: 0,
   via: "Insurance earns nothing"
  } ],
  rent: [ {
   r: 0,
   via: "Rent earns nothing"
  } ],
  education: [ {
   r: 0,
   via: "Education earns nothing"
  } ]
 }),
 ms: [ {
  at: 12e5,
  pts: 2e4,
  label: "20,000 Travel Credits at ₹12L a year"
 } ],
 perks: "5,000 Travel Credits on ₹1 lakh spend in 60 days; 8 domestic and 6 international (Priority Pass, free for 2 years) lounge visits a year; fee waived at ₹15L",
 notes: [ "The value is in transfers: 1:1 to Air India, British Airways Avios, Aeroplan, Asia Miles and Qantas, and the only Emirates route here (2:1). There is no KrisFlyer route; that needs the separate KrisFlyer SBI card. In the SBI app a credit is worth only ₹0.50 on flights and hotels.", "Fuel, rent, utilities, insurance, education, wallet loads and EMI earn nothing; fuel, rent, utilities and insurance still count toward the milestone and fee waiver.", "Travel Credits expire 24 months after they are earned. Etihad and Flying Blue were removed in 2026." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ]
}, (() => {
 const e = CARDS.find((e => "tataneu" === e.id)), a = JSON.parse(JSON.stringify(e));
 return delete a.pools.TN, Object.assign(a, {
  id: "tataneusbi",
  name: "Tata Neu Infinity SBI Card",
  short: "Tata Neu SBI",
  bank: "SBI",
  a: "#33245f",
  b: "#110a24",
  fx: 2.35,
  perks: "1,499 NeuCoins welcome on paying the fee; 8 domestic lounge visits a year after ₹75,000 spend the previous quarter; 4 international visits (Priority Pass); RuPay, so UPI works",
  notes: [ "5% NeuCoins on Tata Neu and partner Tata brands (BigBasket, Croma, Westside, Tata 1mg, Air India, Taj) when this card pays; up to 5% extra on select Tata Neu categories, which rotate and are not counted.", "Grocery, insurance, utilities and telecom each stop at 2,000 NeuCoins a month; UPI stops at 500 a month.", "Fuel, rent, wallet loads, gift cards, government, education, gaming and EMI earn nothing. A NeuCoin is ₹1 only on Tata brands and expires after 12 months." , "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000." ],
  source: "https://www.sbicard.com/en/personal/credit-cards.html"
 }), a.r.upi = [ {
  r: 1.5,
  via: "1.5% on RuPay UPI; 500 NeuCoins a month",
  p: {
   NU: 1.5
  }
 } ], a.r.insurance = [ {
  r: 1.5,
  via: "1.5%; 2,000 NeuCoins a month",
  p: {
   NI: 1.5
  }
 } ], a.r.utilities = [ {
  r: 1.5,
  via: "1.5%; 2,000 NeuCoins a month",
  p: {
   NL: 1.5
  }
 } ], a.r.telecom = [ {
  r: 1.5,
  via: "1.5%; 2,000 NeuCoins a month",
  p: {
   NT: 1.5
  }
 } ], a.r.fuel = [ {
  r: 0,
  via: "Fuel earns nothing"
 } ], a.r.rent = [ {
  r: 0,
  via: "Rent earns nothing"
 } ], a.r.education = [ {
  r: 0,
  via: "Education earns nothing"
 } ], a.r.govt = [ {
  r: 0,
  via: "Government payments earn nothing"
 } ], a;
})()), CARDS.push(...(() => {
 const e = CARDS.find((e => "sbimileselite" === e.id)), a = (a, n, t, i, r, o, s, l, c, p) => {
  const d = JSON.parse(JSON.stringify(e));
  return Object.assign(d, {
   id: a,
   name: n,
   short: t,
   fee: i,
   waiver: r,
   fx: l,
   ms: c,
   perks: p
  }), Object.keys(d.r).forEach((e => {
   d.r[e] = d.r[e].map((e => 3 === e.r ? Object.assign(e, {
    r: o,
    via: 2 * o + " Travel Credits per ₹200 on travel"
   }) : 1 === e.r ? Object.assign(e, {
    r: s,
    via: e.via.replace("2 Travel Credits", 2 * s + " Travel Credit" + (2 * s > 1 ? "s" : "")).replace("1.99% + GST", (3.54 === l ? "3%" : "2.5%") + " + GST")
   }) : e));
  })), d.notes = [ d.notes[0].replace(" In the SBI app", " Same partners and ratios as MILES ELITE. In the SBI app"), d.notes[1], d.notes[2], ...d.notes.slice(3) ], 
  d;
 };
 return [ a("sbimilesprime", "SBI Card MILES PRIME", "MILES PRIME", 2999, 1e6, 2, 1, 2.95, [ {
  at: 8e5,
  pts: 1e4,
  label: "10,000 Travel Credits at ₹8L a year"
 } ], "3,000 Travel Credits on ₹60,000 spend in 60 days; 8 domestic and 4 Priority Pass international lounge visits a year; fee waived at ₹10L"), a("sbimiles", "SBI Card MILES", "SBI MILES", 1499, 6e5, 1, .5, 3.54, [ {
  at: 5e5,
  pts: 5e3,
  label: "5,000 Travel Credits at ₹5L a year"
 } ], "1,500 Travel Credits on ₹30,000 spend in 60 days; 8 domestic lounge visits a year; fee waived at ₹6L") ];
})(), {
 id: "krisflyersbi",
 name: "KrisFlyer SBI Card",
 short: "KrisFlyer SBI",
 bank: "SBI",
 cur: "kfMiles",
 fee: 2999,
 status: "open",
 a: "#1d2b4f",
 b: "#0a1124",
 fx: 4.13,
 r: Object.assign(base(1, "2 KrisFlyer miles per ₹200", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline", "medical", "transport", "subscriptions", "jewel", "hotels" ]), {
  flights: [ {
   r: 1,
   via: "2 miles per ₹200; 5 per ₹200 only on Singapore Airlines, Scoot and KrisShop"
  } ],
  intl: [ {
   r: 2.5,
   fx: 1,
   via: "5 KrisFlyer miles per ₹200 abroad; 3.5% + GST markup"
  } ],
  fuel: [ {
   r: 0,
   via: "Assumed to earn nothing, as on other SBI cards"
  } ],
  rent: [ {
   r: 0,
   via: "Assumed to earn nothing, as on other SBI cards"
  } ]
 }),
 ms: [ {
  at: 3e5,
  pts: 3e3,
  label: "3,000 bonus miles at ₹3 lakh a year"
 } ],
 perks: "3,000 KrisFlyer miles on the first spend within 60 days; 3,000 more at ₹3 lakh a year; KrisFlyer Elite Silver after ₹2.5 lakh spent on Singapore Airlines; 4 domestic and 4 international lounge visits a year (one of each a quarter)",
 notes: [ "Miles land straight in your KrisFlyer account, with no transfer step. 5 miles per ₹200 on Singapore Airlines, Scoot, Pelago, Kris+ and KrisShop and on spends abroad; 2 per ₹200 elsewhere.", "SBI's page does not list this card's exclusions; the planner assumes fuel and rent earn nothing, as on most SBI cards.", "KrisFlyer miles expire 3 years after they are credited. There is a pricier Apex variant (10 miles per ₹200 on Singapore Airlines) that the planner does not model." ],
 source: "https://www.sbicard.com/en/personal/credit-cards/krisflyer-sbi-card.html"
}, {
 id: "amexpr",
 name: "Amex Platinum Reserve",
 short: "Amex Plat Reserve",
 bank: "Amex",
 cur: "amexPR",
 fee: 1e4,
 waiver: 1e6,
 checked: "2026-11-22",
 status: "paused",
 statusNote: "Amex India has paused all new card applications (americanexpress.com/in, read 22 Nov 2026)",
 a: "#7b7f86",
 b: "#2b2d31",
 fx: 4.13,
 r: Object.assign(base(2, "1 point per ₹50", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline", "medical", "transport", "subscriptions", "jewel", "flights", "hotels" ]), {
  intl: [ {
   r: 2,
   fx: 1,
   via: "1 point per ₹50 abroad; 3.5% + GST markup"
  } ],
  fuel: [ {
   r: 0,
   via: "Fuel earns nothing"
  } ],
  insurance: [ {
   r: 0,
   via: "Insurance earns nothing"
  } ],
  utilities: [ {
   r: 0,
   via: "Utilities earn nothing"
  } ]
 }),
 ms: [ {
  at: 6e5,
  cash: 12e3,
  label: "₹1,000 movie or shopping voucher each month you spend ₹50,000 (shown as one yearly step)"
 } ],
 perks: "Accor+ Explorer, Taj Epicure and EazyDiner Prime memberships; ₹1,000 voucher in any month with ₹50,000 of spend (₹12,000 a year, enrolment needed); domestic lounges and 2 Priority Pass visits a year; golf twice a month in months with ₹50,000 of spend; fee waived at ₹10 lakh",
 notes: [ "Same Membership Rewards points as MRCC and Platinum Travel. From 15 Nov 2026 points stay on this card; they can't be moved to another Amex Credit Card.", "Fuel, insurance, utilities, cash and merchant EMIs earn nothing.", "The Accor+ Explorer membership alone costs about as much as the fee if you stay at Accor hotels." ],
 source: "https://www.americanexpress.com/in/content/all-cards"
}, {
 id: "hsbcplat",
 name: "HSBC Visa Platinum",
 short: "HSBC Platinum",
 bank: "HSBC",
 cur: "hsbcPL",
 fee: 0,
 status: "open",
 a: "#3d5560",
 b: "#121c21",
 fx: 4.13,
 pools: {
  TP: {
   cap: 18e3,
   label: "Travel with Points bonus, 18,000 points a month"
  }
 },
 r: Object.assign(base(4 / 3, "2 points per ₹150", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline", "medical", "transport", "subscriptions" ]), {
  flights: [ {
   r: 16 / 3,
   via: "Travel with Points 4X",
   p: {
    TP: 4
   },
   pt: 1
  }, {
   r: 4 / 3,
   via: "Direct, 2 points per ₹150"
  } ],
  hotels: [ {
   r: 8,
   via: "Travel with Points 6X",
   p: {
    TP: 20 / 3
   },
   pt: 1
  }, {
   r: 4 / 3,
   via: "Direct, 2 points per ₹150"
  } ],
  intl: [ {
   r: 4 / 3,
   fx: 1,
   via: "2 points per ₹150 abroad; 3.5% + GST markup"
  } ],
  utilities: [ {
   r: 0,
   via: "Utilities earn nothing"
  } ],
  insurance: [ {
   r: 0,
   via: "Insurance earns nothing"
  } ],
  jewel: [ {
   r: 0,
   via: "Jewellery earns nothing"
  } ],
  fuel: [ {
   r: 0,
   via: "Fuel earns nothing"
  } ],
  rent: [ {
   r: 0,
   via: "Rent earns nothing"
  } ],
  govt: [ {
   r: 0,
   via: "Government payments earn nothing"
  } ],
  education: [ {
   r: 0,
   via: "Education earns nothing"
  } ]
 }),
 perks: "Lifetime free; 2,000 points for logging in to the HSBC app and spending ₹5,000 in 30 days; ₹250 fuel cashback a quarter on ₹10,000 of contactless fuel spend; no lounges",
 notes: [ "The free way into HSBC transfers: the same 20 partners as TravelOne, but most at 2:1, so a point is worth about half a TravelOne point.", "Utilities, government, tax, rent, insurance, fuel, wallet loads, education, jewellery and EMI earn nothing.", "The Travel with Points 18,000-point monthly cap is shared between flights and hotels." ],
 source: "https://www.hsbc.bank.in/credit-cards/products/visa-platinum/"
}, {
 id: "kotakairplus",
 name: "Kotak Air+",
 short: "Kotak Air+",
 bank: "Kotak",
 cur: "kotakAP",
 fee: 3e3,
 renewPts: 2500,
 status: "open",
 a: "#24435f",
 b: "#0b1622",
 fx: 2.36,
 pools: {
  KA: {
   cap: 15e3,
   label: "Kotak Unbox travel bonus, 15,000 Air Miles a cycle"
  }
 },
 r: Object.assign(base(2, "2 Air Miles per ₹100", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "medical", "transport", "subscriptions", "jewel" ]), {
  flights: [ {
   r: 5,
   via: "5 Air Miles per ₹100 on Kotak Unbox",
   p: {
    KA: 3
   },
   pt: 1
  }, {
   r: 2,
   via: "Direct"
  } ],
  hotels: [ {
   r: 5,
   via: "5 Air Miles per ₹100 on Kotak Unbox",
   p: {
    KA: 3
   },
   pt: 1
  }, {
   r: 2,
   via: "Direct"
  } ],
  intl: [ {
   r: 0,
   fx: 1,
   via: "International spends earn no Air Miles; 2% + GST markup"
  } ],
  utilities: [ {
   r: 0,
   via: "Utilities earn nothing"
  } ],
  telecom: [ {
   r: 0,
   via: "Telecom earns nothing"
  } ],
  insurance: [ {
   r: 0,
   via: "Insurance earns nothing"
  } ],
  fuel: [ {
   r: 0,
   via: "Fuel earns nothing"
  } ],
  rent: [ {
   r: 0,
   via: "Rent earns nothing"
  } ],
  govt: [ {
   r: 0,
   via: "Government payments earn nothing"
  } ],
  education: [ {
   r: 0,
   via: "Education earns nothing"
  } ]
 }),
 perks: "2,500 Air Miles when the joining fee is paid and on each renewal; 4 domestic and 2 Priority Pass lounge visits a year; no fee waiver",
 notes: [ "Utilities, telecom, insurance, education, government, rent, fuel, wallet loads, EMI, gaming and international spends earn nothing.", "The best use is Kotak Unbox at ₹1 a mile. Transfers are all 2:1 or worse, and there is no Air India route on this card." ],
 source: "https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/kotak-air-plus-credit-card/features.html"
}, {
 id: "powermiles",
 name: "Equitas PowerMiles",
 short: "PowerMiles",
 bank: "Equitas",
 cur: "equitas",
 fee: 5e3,
 waiver: 48e4,
 checked: "2026-12-12",
 status: "open",
 a: "#1c1c22",
 b: "#08080a",
 fx: 2.36,
 pools: {
  EQ: {
   cap: 2e3,
   label: "Grocery and utility points, 2,000 a month"
  }
 },
 r: Object.assign(base(3, "3 points per ₹100", [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "telecom", "offline", "medical", "transport", "subscriptions", "jewel", "flights", "hotels" ]), {
  intl: [ {
   r: 9,
   fx: 1,
   via: "9 points per ₹100 abroad, online or in store; 2% + GST markup (0% at the Diamond tier)"
  } ],
  grocery: [ {
   r: 3,
   via: "3 points per ₹100; 2,000 points a month shared with utilities",
   p: {
    EQ: 3
   }
  } ],
  utilities: [ {
   r: 3,
   via: "3 points per ₹100; 2,000 points a month shared with grocery",
   p: {
    EQ: 3
   }
  } ],
  insurance: [ {
   r: 3,
   via: "3 points per ₹100; 2,000 points a day"
  } ],
  fuel: [ {
   r: 0,
   via: "Fuel earns nothing"
  } ],
  rent: [ {
   r: 0,
   via: "Rent earns nothing"
  } ],
  govt: [ {
   r: 0,
   via: "Government payments earn nothing"
  } ],
  education: [ {
   r: 0,
   via: "Education earns nothing"
  } ]
 }),
 perks: "Tiers by average monthly spend over 3 months (Silver ₹20,000, Gold ₹40,000, Platinum ₹60,000, Diamond ₹1 lakh); Diamond adds 0% forex, three ₹250 movie and three ₹500 Amazon vouchers and unlimited golf; 2 domestic and 1 international lounge visit a quarter",
 notes: [ "Points move 1:1 to Air India Maharaja Club (₹99 fee per transfer; the other partners are not live yet). Diamond tier no longer gets a higher redemption value (Equitas, late 2026).", "Since November 2026 a point is worth ₹0.50 on flights, hotels, vouchers and products at every tier, and ₹0.30 as cashback; Diamond no longer doubles it. Full value (₹1) is left only on Apple (Imagine), Tanishq, Taj, M&S and The Body Shop e-vouchers and the 1:1 Air India transfer. Equitas says transfers to 10+ airlines and hotels go live in March 2027.", "Rent, wallet loads, EMI, fuel, government and education earn nothing. Some sources list 10% on education fees; the bank's fee page does not, so it is not counted.", "The fee is waived on ₹4.8 lakh of spend in a card year (one bank page says ₹4 lakh)." ]
}, {
 id: "eterna",
 name: "BOB Eterna (BOBCARD)",
 short: "BOB Eterna",
 bank: "BOBCARD",
 cur: "bobRP",
 fee: 2499,
 waiver: 25e4,
 status: "open",
 a: "#0f3b4a",
 b: "#061820",
 fx: 2.36,
 pools: {
  BE: {
   cap: 5e3,
   label: "15 points per ₹100 on dining, travel, shopping and abroad, 5,000 points a cycle"
  }
 },
 r: Object.assign(base(.75, "3 points per ₹100 (about 0.75%)", [ "grocery", "utilities", "telecom", "insurance", "offline", "medical", "transport", "subscriptions", "jewel", "education", "govt" ]), {
  amazon: [ {
   r: 3.75,
   via: "15 points per ₹100 on online shopping (3.75%)",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100 after the cycle cap"
  } ],
  flipkart: [ {
   r: 3.75,
   via: "15 points per ₹100 on online shopping (3.75%)",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100 after the cycle cap"
  } ],
  online: [ {
   r: 3.75,
   via: "15 points per ₹100 on online shopping (3.75%)",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100 after the cycle cap"
  } ],
  electronics: [ {
   r: 3.75,
   via: "15 points per ₹100 when bought online",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100"
  } ],
  swiggy: [ {
   r: 3.75,
   via: "15 points per ₹100 on dining and food delivery",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100 after the cycle cap"
  } ],
  zomato: [ {
   r: 3.75,
   via: "15 points per ₹100 on dining and food delivery",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100 after the cycle cap"
  } ],
  dining: [ {
   r: 3.75,
   via: "15 points per ₹100 on dining",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100 after the cycle cap"
  } ],
  flights: [ {
   r: 3.75,
   via: "15 points per ₹100 on travel",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100 after the cycle cap"
  } ],
  hotels: [ {
   r: 3.75,
   via: "15 points per ₹100 on travel",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   via: "3 points per ₹100 after the cycle cap"
  } ],
  intl: [ {
   r: 3.75,
   fx: 1,
   via: "15 points per ₹100 abroad; 2% + GST markup",
   p: {
    BE: 15
   }
  }, {
   r: .75,
   fx: 1,
   via: "3 points per ₹100 after the cycle cap; 2% + GST markup"
  } ],
  fuel: [ {
   r: 0,
   via: "Fuel earns nothing; 1% surcharge waiver up to ₹250 a cycle"
  } ],
  rent: [ {
   r: 0,
   via: "Rent is not counted"
  } ]
 }),
 ms: [ {
  at: 5e5,
  pts: 2e4,
  label: "20,000 bonus points at ₹5L of spend in a card year (about ₹5,000)"
 } ],
 perks: "Unlimited domestic lounges for the primary card after ₹75,000 spend in the previous quarter (from 1 Oct 2026); BOGO movie tickets on District up to ₹250 a month",
 notes: [ "The limited-period lifetime-free offer ended on 30 June 2026; the fee is ₹2,499 + GST, waived at ₹2.5 lakh a card year (joining fee reversed at ₹25,000 in 60 days).", "A point is worth about ₹0.25 on vouchers. Exclusions beyond fuel are not published in detail; rent is assumed to earn nothing.", "Welcome: 10,000 points for ₹50,000 spend in 60 days (not counted)." ],
 source: "https://www.bobcard.co.in/view-cards/eterna"
}, {
 id: "jupiteredge",
 name: "Jupiter Edge+ (CSB RuPay)",
 short: "Jupiter Edge+",
 bank: "CSB",
 cur: "jewel",
 fee: 0,
 status: "open",
 upi: 1,
 optSwitch: {
  k: "jup15k",
  t: "My spend on this card tops ₹15,000 a cycle",
  d: "Only then do Amazon, Flipkart and the other named brands earn 10%. Otherwise they earn 1%."
 },
 a: "#e8604c",
 b: "#3a1510",
 pools: {
  JS: {
   cap: 1e4,
   label: "Shopping Jewels, 10,000 a cycle (3,000 per merchant)"
  }
 },
 r: Object.assign(base(5, "5 Jewels per ₹100", [ "swiggy", "zomato", "dining", "grocery", "telecom", "offline", "medical", "transport", "subscriptions", "flights", "hotels", "upi" ]), {
  amazon: [ {
   r: 50,
   opt: "jup15k",
   via: "50 Jewels per ₹100 (10%), counted because you said your cycle spend tops ₹15,000",
   p: {
    JS: 50
   }
  }, {
   r: 5,
   via: "5 Jewels per ₹100 for sure; 50 only if the cycle's spend tops ₹15,000 (switch it on in the card's details)"
  } ],
  flipkart: [ {
   r: 50,
   opt: "jup15k",
   via: "50 Jewels per ₹100 (10%), counted because you said your cycle spend tops ₹15,000",
   p: {
    JS: 50
   }
  }, {
   r: 5,
   via: "5 Jewels per ₹100 for sure; 50 only if the cycle's spend tops ₹15,000 (switch it on in the card's details)"
  } ],
  online: [ {
   r: 50,
   opt: "jup15k",
   via: "50 Jewels per ₹100 at Jupiter's named brands (Myntra, Ajio, Nykaa, Tata CLiQ and others), only above ₹15,000 cycle spend",
   p: {
    JS: 50
   }
  }, {
   r: 5,
   via: "5 Jewels per ₹100 for sure; 50 only above ₹15,000 cycle spend"
  } ],
  electronics: [ {
   r: 50,
   opt: "jup15k",
   via: "50 Jewels per ₹100 at Croma and Reliance Digital, only above ₹15,000 cycle spend",
   p: {
    JS: 50
   }
  }, {
   r: 5,
   via: "5 Jewels per ₹100 for sure; 50 only above ₹15,000 cycle spend"
  } ],
  fuel: [ {
   r: 0,
   via: "Fuel earns nothing"
  } ],
  rent: [ {
   r: 0,
   via: "Rent earns nothing"
  } ],
  govt: [ {
   r: 0,
   via: "Government payments earn nothing"
  } ],
  education: [ {
   r: 0,
   via: "Education earns nothing"
  } ]
 }),
 perks: "Lifetime free RuPay card; UPI earns only when paid through the Jupiter app",
 notes: [ "Since 5 Oct 2026 only 5 Jewels per ₹100 are certain at the shopping brands. The other 45 arrive at the end of the cycle only if that cycle's spend tops ₹15,000; below it the brands earn 1%.", "Caps: 1,000 Jewels a transaction, 3,000 per merchant and 10,000 a cycle. Jupiter Flights earn 25 per ₹100 up to 5,000 a cycle (not modelled).", "A Jewel is worth ₹0.20 on flights, vouchers or gold, but only ₹0.14 as statement credit." ],
 source: "https://jupiter.money/edge-csb-rupay-credit-card/"
}), (() => {
 const e = CARDS.find((e => "amexmrcc" === e.id));
 e.pools = Object.assign(e.pools || {}, {
  SW: {
   cap: 25e3,
   label: "ShopWise voucher bonus (cap assumed at 25,000 points a month)"
  }
 }), [ [ "amazon", "Amazon vouchers" ], [ "flipkart", "Flipkart vouchers" ], [ "online", "Brand vouchers" ], [ "swiggy", "Swiggy vouchers" ], [ "zomato", "Zomato vouchers" ] ].forEach((([a, n]) => {
  e.r[a] = [ {
   r: 4,
   fee: 1.77,
   via: n + " on ShopWise, 2X",
   p: {
    SW: 2
   },
   pt: 1
  } ].concat(e.r[a] || [ {
   r: 2,
   via: "Direct"
  } ]);
 }));
})();

/* Release E, 5 Dec 2026: new cards, from the issuers' own pages (checked 5 Dec 2026). Images are not added yet, so
   these show the drawn card. */
(() => {
 const half = { r: .5, via: "0.5% on other eligible spends" };
 const kc = (r, via) => [ { r: r, p: { KC: r }, via: via } ];
 CARDS.push({
  id: "kotakcbplus",
  name: "Kotak Cashback+",
  short: "Cashback+",
  bank: "Kotak",
  cur: "cash",
  fee: 750,
  waiver: 2e5,
  status: "open",
  a: "#c4161c",
  b: "#3d0709",
  fx: 4.13,
  pools: { KC: { cap: 750, label: "5% and 3% together, 750 points (₹750) a cycle" } },
  r: {
   swiggy: kc(5, "5% on online food delivery and groceries"),
   zomato: kc(5, "5% on online food delivery and groceries"),
   subscriptions: kc(5, "5% on OTT subscriptions and online movie tickets"),
   fuel: kc(3, "3% on fuel"),
   amazon: [ half ], flipkart: [ half ], online: [ half ], electronics: [ half ], dining: [ half ], grocery: [ half ],
   offline: [ half ], medical: [ half ], transport: [ half ], flights: [ half ], hotels: [ half ], rail: [ half ], jewel: [ half ],
   intl: [ { r: .5, fx: 1, wv: 1, via: "0.5% abroad; 3.5% + GST markup" } ]
  },
  intlSrc: "terms",
  perks: "1% fuel surcharge waiver on ₹500–₹4,000 (up to ₹3,500 a year); first year free for a limited time",
  notes: [ "The 5% and 3% share one cap of 750 points (₹750) a statement cycle; once it is used, those spend types earn nothing more that cycle (Kotak FAQ).", "The 5% is for online merchants only: groceries, dining and cinema paid in a shop earn 0.5%.", "Rent, utilities, insurance, education, government payments, wallet loads, online gaming and EMI earn nothing. Telecom bills are not counted, as Kotak may treat them as utilities.", "1 point = ₹1, redeemed only against the statement; from 1 Dec 2026 the minimum is 500 points, and points expire after a year.", "Spends abroad earn the 0.5% base rate (Kotak excludes no foreign spends). Markup: 3.5% + GST.", "Fee ₹750 + GST, waived on ₹2L of retail spend in the year." ],
  source: "https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/kotak-cashback-plus-credit-card.html",
  checked: "2026-12-05"
 });
 const bo = { r: 5, p: { BO: 5 }, via: "5% on domestic online spends", minTxn: 100 }, one = { r: 1, via: "1% on other spends", minTxn: 100 };
 CARDS.push({
  id: "bobcashback",
  name: "BOBCARD Cashback",
  short: "BOB Cashback",
  bank: "BOBCARD",
  cur: "cash",
  fee: 499,
  status: "open",
  a: "#f26522",
  b: "#4a1700",
  pools: { BO: { cap: 1500, label: "5% online, ₹1,500 a month" } },
  r: {
   amazon: [ bo ], flipkart: [ bo ], online: [ bo ], electronics: [ bo ], swiggy: [ bo ], zomato: [ bo ], flights: [ bo ], hotels: [ bo ], subscriptions: [ bo ],
   dining: [ one ], grocery: [ one ], offline: [ one ], utilities: [ one ], telecom: [ one ], insurance: [ one ], medical: [ one ], transport: [ one ], education: [ one ], rail: [ one ], jewel: [ one ],
   intl: [ { r: 1, fx: 1, wv: 1, via: "1% abroad; markup assumed 3.5% + GST", minTxn: 100 } ]
  },
  intlSrc: "terms",
  perks: "1% fuel surcharge waiver on ₹400–₹5,000 (up to ₹250 a cycle)",
  notes: [ "The 5% needs at least 4 card transactions in the statement cycle; the planner assumes you make them.", "Online spend past the ₹1,500 monthly cap is counted at nothing, because BOBCARD does not say it drops to 1%.", "Fuel, cash and quasi-cash earn nothing, and nor do transactions under ₹100. BOBCARD also excludes unnamed 'select MCCs', so rent and government payments are not counted.", "Fee ₹499 + GST a year, or ₹49 + GST a month on the monthly plan (₹588 + GST a year); no spend waiver. The fee plan can be changed once.", "Spends abroad earn the 1% (BOBCARD excludes no foreign spends)." ],
  source: "https://www.bobcard.co.in/view-cards/bobcard-cashback",
  checked: "2026-12-05"
 });
 const sel = CARDS.find((c => "idfcselect" === c.id));
 sel && CARDS.push({
  id: "idfcwealth",
  name: "IDFC FIRST Wealth",
  short: "FIRST Wealth",
  bank: "IDFC FIRST",
  cur: "idfcStd",
  fee: 0,
  status: "open",
  a: "#5b4a2e",
  b: "#17120a",
  fx: 0,
  r: JSON.parse(JSON.stringify(sel.r)),
  intlSrc: "issuer",
  perks: "Lifetime free; 0% forex; 1 domestic and 1 international lounge visit a quarter and 4 railway lounge visits a year after ₹20,000 spend the month before; 1 golf round a quarter; needs ₹36L income",
  notes: [ "10X on dining, travel and international spends from the first rupee; 3X on other spends; 1X on insurance, utilities, railways and FASTag (IDFC page, Dec 2026).", "Rent, education, government and wallet loads are excluded from 10X; IDFC implies 3X but does not say so, so they are not scored. Fuel, EMI and cash earn nothing.", "A point is worth ₹0.25 against the statement; ₹99 + GST per redemption; points earned from the July 2026 cycle expire after 24 months. Points count only up to your credit limit each cycle.", "IDFC's page says 0% forex in one place and 1.5% + GST in an older FAQ; IDFC moved all its cards to 0% from 9 Sep 2026, so 0% is used.", "Points abroad: IDFC's 9 Sep 2026 letter said international spends would stop earning from 26 Oct 2026; its 13 Sep letter reversed that (points continue as per each card's terms), and the card page still lists 10X on international spends. Some review sites still report the cut." ],
  source: "https://www.idfcfirst.bank.in/credit-card/wealth",
  checked: "2026-12-05"
 });
 ELIG.idfcwealth = "Annual income of ₹36 lakh or more (IDFC page).";
 ELIG.bobcashback = "Age 25–55 (BOBCARD page); income figure not shown on the page.";
})();

/* Release F1, 8 Dec 2026: new cards from the issuers' own pages (checked 7–8 Dec 2026). Where an issuer does not list an
   exclusion, the planner assumes the usual ones (fuel, rent, government and education earn nothing) and says so in the
   card's notes. Ranked cards carry full rules; cards whose issuers have not published reward rates go to the catalogue
   below, not scored. */
(() => {
 CUR.idfcAs = { label: "IDFC FIRST Ashva points", who: "Ashva", simple: .25, savvy: .4, max: .4, how: "₹0.40 a point on flights and hotels in the IDFC app; ₹0.25 on vouchers, products and pay with points" };
 CUR.rblLum = { label: "LUMIÈRE points", who: "RBL LUMIÈRE", simple: 1, savvy: 1, max: 1, how: "₹1 a point on flights, hotels and 1:1 miles transfers; points cannot be taken as cash" };
 const ALL = [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "medical", "transport", "subscriptions", "flights", "hotels", "jewel", "utilities", "telecom", "insurance", "rail" ];
 const put = (cats, rule) => Object.fromEntries(cats.map((c => [ c, [ Object.assign({}, rule) ] ])));
 // IndusInd Tiger: annual slabs 1, 2, 4 and 6 points per ₹100 (at ₹1L, ₹2.5L and ₹5L a year), 1 point = ₹0.40 as cash.
 // The planner spreads the yearly slabs evenly over the months (₹8,333, ₹20,833 and ₹41,667 a month).
 const tg = { r: 2.4, prog: "all", via: "Annual slabs: 1 point per ₹100 to ₹1L a year, 2 to ₹2.5L, 4 to ₹5L, then 6 (₹0.40 a point as cash)" };
 CARDS.push({
  id: "tiger", name: "IndusInd Tiger", short: "Tiger", bank: "IndusInd", cur: "cash", fee: 0, status: "open", a: "#e87722", b: "#2a1203", fx: 1.77,
  progressiveCashback: { cats: ALL.concat("intl"), tiers: [ { upto: 8333, rate: .004 }, { upto: 20833, rate: .008 }, { upto: 41667, rate: .016 }, { upto: Infinity, rate: .024 } ] },
  r: Object.assign(put(ALL, tg), { intl: [ Object.assign({}, tg, { fx: 1, wv: 1, via: tg.via + "; 1.5% + GST markup abroad" }) ] }),
  intlSrc: "issuer",
  perks: "Lifetime free; 2 domestic lounge visits a quarter and 2 international (Priority Pass) a year; 1 golf round a quarter; a BookMyShow ticket up to ₹500 every six months; 1% fuel surcharge waiver on ₹400–₹4,000",
  notes: [ "Co-branded with Tiger Fintech (Bajaj Capital group). Slabs are on yearly spend; the planner spreads them evenly over the months, so a lumpy year can earn a little more or less.", "Points are counted at ₹0.40 each as cash credit, up to 5,000 points a month; airline transfers can be worth more.", "IndusInd's page does not list exclusions; the planner assumes fuel, rent, government and education earn nothing." ],
  source: "https://www.indusind.bank.in/in/en/personal/cards/credit-card/tiger-credit-card.html", checked: "2026-12-08"
 });
 // IDFC FIRST Ashva: 1 point per ₹150 base; 5X to ₹20,000 a cycle, 10X above; 3X rent, education, government; 1X insurance,
 // utilities, railways; fuel nothing; 2X abroad from 26 Oct 2026; 0% markup.
 const as10 = { r: 20 / 3, prog: "all", via: "5X to ₹20,000 a cycle, 10X above (1 point per ₹150 base)" };
 const AS = [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "medical", "transport", "subscriptions", "flights", "hotels", "jewel", "telecom" ];
 CARDS.push({
  id: "ashva", name: "IDFC FIRST Ashva", short: "Ashva", bank: "IDFC FIRST", cur: "idfcAs", fee: 2999, status: "open", a: "#6b4f2a", b: "#1c140b", fx: 0,
  progressiveCashback: { cats: AS, tiers: [ { upto: 2e4, rate: 10 / 3 / 100 }, { upto: Infinity, rate: 20 / 3 / 100 } ] },
  r: Object.assign(put(AS, as10), put([ "rent", "education", "govt" ], { r: 2, via: "3X on rent, education and government" }), put([ "insurance", "utilities", "rail" ], { r: 2 / 3, via: "1X on insurance, utilities and railways" }), {
   intl: [ { r: 4 / 3, fx: 1, via: "2X abroad from 26 Oct 2026 (was 5X); 0% markup" } ]
  }),
  intlSrc: "issuer",
  ms: [ { at: 8e5, cash: 1875, label: "7,500 points on ₹8L spend in the card year (₹3,000 on IDFC travel, ₹1,875 on vouchers)" } ],
  perks: "Metal; 0% forex (1% + GST on cash withdrawn abroad); 4 domestic and 2 international lounge visits a quarter and 4 railway lounge visits a quarter, each after ₹20,000 spend the month before; up to 2 golf rounds a month; District movie buy-one-get-one up to ₹400 twice a month",
  notes: [ "Fee ₹2,999 + GST a year with no waiver; IDFC gives up to 7,500 points for the joining fee and 7,500 points for ₹8L spend in a year.", "Points count only on spends up to your credit limit each cycle (from 18 Jun 2026). Fuel, EMI and cash earn nothing.", "Hotel and flight bookings in the IDFC app earn extra bonus points (30X hotels, 15X flights), not counted here." ],
  source: "https://www.idfcfirst.bank.in/credit-card/metal-credit-card/ashva", checked: "2026-12-08"
 });
 // IDFC FIRST WOW! Black: FD-backed; up to 4 points per ₹150; 1X on insurance, utilities, railways; 0% markup.
 CARDS.push({
  id: "wowblack", name: "IDFC FIRST WOW! Black", short: "WOW! Black", bank: "IDFC FIRST", cur: "idfcStd", fee: 750, waiver: 15e4, status: "open", a: "#1c1c1c", b: "#000000", fx: 0,
  r: Object.assign(put([ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "offline", "medical", "transport", "subscriptions", "flights", "hotels", "jewel", "telecom" ], { r: 8 / 3, via: "4 points per ₹150" }), put([ "insurance", "utilities", "rail" ], { r: 2 / 3, via: "1X on insurance, utilities and railways" }), {
   intl: [ { r: 8 / 3, fx: 1, via: "4 points per ₹150 abroad; 0% markup" } ]
  }),
  intlSrc: "issuer",
  perks: "Backed by a fixed deposit (no income proof); 1 domestic lounge visit a quarter after ₹20,000 monthly spend; 0% forex",
  notes: [ "A secured card: the limit is set by your IDFC fixed deposit.", "IDFC's page shows travel bonuses for flights and hotels booked in its app, but its layout is unclear about the rate, so they are not counted.", "Fuel, EMI and cash withdrawals earn nothing." ],
  source: "https://www.idfcfirst.bank.in/credit-card/wow", checked: "2026-12-08"
 });
 // IDFC FIRST Hello Cashback: online 3% to ₹10,000 a cycle, 5% above (₹1,000 cap); 1% offline and essentials; ₹1,500 total cap.
 const hcOn = { r: 5, prog: "online", via: "3% on online spends to ₹10,000 a cycle, 5% above; ₹1,000 cap" }, hc1 = { r: 1, p: { HC: 1 }, via: "1% (₹1,500 total cap a cycle)" };
 const HO = [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "flights", "hotels", "subscriptions" ];
 CARDS.push({
  id: "hellocb", name: "IDFC FIRST Hello Cashback", short: "Hello Cashback", bank: "IDFC FIRST", cur: "cash", fee: 1e3, waiver: 2e5, status: "open", a: "#ff6b35", b: "#3a1405", fx: 0,
  progressiveCashback: { cats: HO, tiers: [ { upto: 1e4, rate: .03 }, { upto: Infinity, rate: .05 } ], cap: 1e3 },
  pools: { HC: { cap: 500, label: "1% spends: what is left of the ₹1,500 total cap after the ₹1,000 online cap" } },
  r: Object.assign(put(HO, hcOn), put([ "dining", "grocery", "offline", "medical", "transport", "jewel", "utilities", "telecom", "insurance", "education", "rent", "govt", "rail" ], hc1), {
   intl: [ { r: 1, fx: 1, p: { HC: 1 }, via: "1% abroad; 0% markup (IDFC's September 2026 letter: zero markup on all its credit cards)" } ]
  }),
  intlSrc: "issuer",
  perks: "1% fuel surcharge reversal up to ₹100 a cycle; roadside assistance; interest-free cash withdrawal for up to 45 days at ₹199 + GST",
  notes: [ "Annual fee ₹1,000 + GST (₹0 joining for now); ₹1,000 reversed on ₹2L spend in the year, ₹500 on ₹1–2L.", "The ₹1,000 online cap and the ₹1,500 total cap share one cycle; the planner gives the 1% spends what is left after a full online cap, so it can undercount when online spend is low.", "Fuel, EMI, cash and UPI through other apps earn nothing; UPI in the IDFC app earns 1%. Travel booked in the IDFC app earns 1% extra (not counted)." ],
  source: "https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/Hello-Cashback-Terms-and-Conditions.pdf", checked: "2026-12-08"
 });
 // Google Pay Flex SBI Card: 2 Stars per ₹500 (₹1 each) after ₹100 spend the cycle before; 4 above ₹15,000 a cycle, 8 above ₹30,000.
 const FX = ALL.filter((c => ![ "jewel", "insurance" ].includes(c))).concat("fuel");
 const fxr = { r: 1.6, prog: "all", via: "2 Stars per ₹500 (₹1 each), 4 above ₹15,000 a cycle, 8 above ₹30,000; 1,500 Stars a cycle" };
 CARDS.push({
  id: "gpayflex", name: "Google Pay Flex SBI Card", short: "GPay Flex", bank: "SBI", cur: "cash", fee: 499, waiver: 1e5, status: "open", a: "#1a73e8", b: "#0b2a5c", fx: 4.13,
  progressiveCashback: { cats: FX, tiers: [ { upto: 15e3, rate: .004 }, { upto: 3e4, rate: .008 }, { upto: Infinity, rate: .016 } ], cap: 1500 },
  r: Object.assign(put(FX, fxr), { intl: [ { r: .4, fx: 1, via: "Stars abroad at the base rate; 3.5% + GST markup (SBI Card's standard charge)" } ] }),
  intlSrc: "terms",
  perks: "Welcome Stars worth ₹1,000; RuPay variant works on UPI; Stars redeem instantly in Google Pay",
  notes: [ "SBI Card's launch note says spends above ₹15,000 and ₹30,000 a cycle earn 'up to' 4 and 8 Stars per ₹500; the planner counts the higher rates only on the spend above each level.", "Fuel earns Stars on this card. SBI Card's page does not list other exclusions; review sites list rent, government, education, jewellery, insurance, wallets, EMI and UPI as earning nothing, and the planner follows them." ],
  source: "https://www.sbicard.com/en/personal/credit-cards/google-pay-flex-sbicard.html", checked: "2026-12-08"
 });
 // Kotak Cashback+ Prime: 5% online grocery, food delivery, entertainment and auto dealers; 3% fuel; 750 a cycle; 0.5% others.
 const kp = (r, via) => [ { r: r, p: { KP: r }, via: via } ], half = { r: .5, via: "0.5% on other eligible spends" };
 CARDS.push({
  id: "kotakcbprime", name: "Kotak Cashback+ Prime", short: "Cashback+ Prime", bank: "Kotak", cur: "cash", fee: 750, waiver: 2e5, status: "open", a: "#8a0f14", b: "#2a0406", fx: 4.13,
  pools: { KP: { cap: 750, label: "5% and 3% together, 750 points (₹750) a cycle" } },
  r: {
   swiggy: kp(5, "5% on online food delivery and groceries"), zomato: kp(5, "5% on online food delivery and groceries"),
   subscriptions: kp(5, "5% on online entertainment"), car: kp(5, "5% at auto dealers"), fuel: kp(3, "3% on fuel"),
   amazon: [ half ], flipkart: [ half ], online: [ half ], electronics: [ half ], dining: [ half ], grocery: [ half ], offline: [ half ], medical: [ half ],
   transport: [ half ], flights: [ half ], hotels: [ half ], rail: [ half ], jewel: [ half ], insurance: [ { r: .5, cap: 25e3, via: "0.5% on insurance, up to ₹25,000 a cycle" } ],
   intl: [ { r: .5, fx: 1, wv: 1, via: "0.5% abroad; 3.5% + GST markup (Kotak's standard charge)" } ]
  },
  intlSrc: "terms",
  perks: "1% fuel surcharge waiver on ₹500–₹4,000 (up to ₹3,500 a year)",
  notes: [ "The 5% and 3% share one cap of 750 points (₹750) a cycle. Rent, utilities, education, government, wallets and EMI earn nothing (Kotak page).", "Auto dealer spends count at 5% within the same cap, so a car down payment uses up the cap quickly." ],
  source: "https://www.kotak.bank.in/en/personal-banking/cards/credit-cards/kotak-cashback-plus-prime-credit-card.html", checked: "2026-12-08"
 });
 // RBL LUMIÈRE: 4 points per ₹200 (₹1 each on travel or miles), 0% markup, unlimited lounges; ₹50,000 + GST a year.
 CARDS.push({
  id: "lumiere", name: "RBL LUMIÈRE", short: "LUMIÈRE", bank: "RBL", cur: "rblLum", fee: 5e4, status: "gated", a: "#3b3b3b", b: "#0c0c0c", fx: 0,
  r: Object.assign(put(ALL.concat("rent", "education", "govt"), { r: 2, via: "4 points per ₹200 (₹1 each on flights, hotels or miles)" }), { intl: [ { r: 2, fx: 1, via: "4 points per ₹200 abroad; 0% markup" } ] }),
  intlSrc: "issuer",
  perks: "Metal, by application; unlimited domestic and international lounges with 10 guest visits each a year; Club Marriott or ITC Culinaire; welcome e-gift card worth ₹30,000; three free add-on cards",
  notes: [ "RBL's terms list no exclusions; the planner counts every spend at 4 points per ₹200.", "Purchases on the LUMIÈRE portal earn 20 points per ₹200 (not counted).", "₹50,000 + GST a year; RBL mentions a relationship-based waiver without publishing its terms." ],
  source: "https://webassets.rbl.bank.in/document/credit-cards/tnc-lumiere-credit-card.pdf", checked: "2026-12-08"
 });
})();

/* D17 (Ankit, 12 Dec 2026): OneCard. Earn from OneCard's reward terms as published by SBM Bank (one of its issuers):
   1 point per ₹50 on regular purchases, 5X on the month's top two categories when spends span at least three.
   Points are worth ₹0.10 (pay with points in the app). The 5X moves with your spending each month, so the planner
   counts the base 0.2% and says what the 5X can add. */
(() => {
 const b = { r: .2, via: "1 point per ₹50 (0.2%); 5X on your top two categories each month is not counted" };
 const cats = [ "amazon", "flipkart", "online", "electronics", "swiggy", "zomato", "dining", "grocery", "telecom", "offline", "medical", "transport", "subscriptions", "flights", "hotels", "rail", "jewel", "utilities", "insurance" ];
 const r = {};
 cats.forEach((c => { r[c] = [ Object.assign({}, b) ]; }));
 r.intl = [ { r: .2, fx: 1, via: "1 point per ₹50 abroad; markup 1% + GST" } ];
 CARDS.push({
  id: "onecard", name: "OneCard", short: "OneCard", bank: "OneCard", cur: "cash", fee: 0, status: "open", a: "#2b2b2b", b: "#0a0a0a", fx: 1.18,
  r: r,
  intlSrc: "issuer",
  perks: "Lifetime free metal card; 1% + GST markup abroad; 1% fuel surcharge waiver up to ₹400 a month; issued with partner banks (SBM, BOBCARD, Federal, South Indian, CSB, Indian Bank)",
  notes: [ "1 reward point per ₹50 on regular purchases, worth ₹0.10 each: 0.2%. Points never expire and pay for purchases in the app.", "5X: when a month's spends span at least three categories, your top two categories earn 5 points per ₹50 (1%). Which two depends on your month, so the planner counts only the base 0.2%; on your two biggest categories it can be up to 0.8% more.", "Fuel, rent, education and government payments are assumed to earn nothing (the usual exclusions; the published terms do not list them).", "Low 1% + GST markup abroad makes it a cheap backup card for foreign spends." ],
  source: "https://www.sbm.bank.in/pdf/notice-board/RP-details.pdf", checked: "2026-12-12"
 });
})();
/* E5 (Ankit, 12 Dec): cards issued as Visa/Mastercard or RuPay earn on UPI only in the RuPay version. Their UPI rules need
   the planner's "this card is RuPay" answer (opts.rupay_<id>); without it, no UPI rewards are counted. */
const DUAL_NET = [ "millennia", "auixigo", "pixelplay", "pixelgo" ];
DUAL_NET.forEach((id => { const c = CARDS.find((x => x.id === id)); c && (c.r.upi || []).forEach((r => { r.opt = "rupay_" + id; })); }));
const DIRECTORY = [];

(() => {
 const e = {
  rblxtra: "₹200 a month",
  octane: "₹100 a cycle, fills up to ₹4,000",
  bpclsbi: "₹100 a cycle",
  axisiocl: "₹50 a cycle",
  energie: "₹100 a statement, fills of ₹400–₹5,000",
  icicihpcl: "fills of ₹400–₹4,000",
  iochdfc: "₹250 a cycle, fills from ₹400"
 };
 for (const a in e) {
  const n = CARDS.find((e => e.id === a));
  n && n.r.fuel && (n.sw = e[a], n.r.fuel.forEach(((n, t) => {
   0 === t && n.r > 0 && (n.via += `. Plus 1% surcharge waiver (${e[a]}), not counted`);
  })));
 }
})(), (() => {
 const e = e => CARDS.find((a => a.id === e)), a = {
  infinia: [ 10 / 3, "Base 5 points per ₹150" ],
  dcb: [ 10 / 3, "Base 5 points per ₹150" ],
  bizblack: [ 10 / 3, "Base 5 points per ₹150" ],
  regalia: [ 2.5, "Base 5 points per ₹200" ],
  epm: [ 3, "Base; Tanishq and Kalyan vouchers on iShop are 1X" ],
  timesblack: [ 2, "Base; jewellery vouchers on iShop earn base only" ],
  marriott: [ 4 / 3, "2 Bonvoy points per ₹150" ],
  amexpt: [ 2, "1 point per ₹50" ],
  amexmrcc: [ 2, "1 point per ₹50" ],
  amexgold: [ 2, "1 point per ₹50" ],
  amexplat: [ 2.5, "1 point per ₹40" ],
  aviosind: [ 1.5, "3 Avios per ₹200" ]
 };
 for (const n in a) e(n).r.jewel = [ {
  r: a[n][0],
  via: a[n][1]
 } ];
 e("tataneu").r.jewel = [ {
  r: 5,
  jBrand: "tanishq",
  via: "5% NeuCoins on eligible Tanishq/Tata-brand non-EMI spend; no extra NeuPass 5%; annual spend cap averaged monthly",
  p: {
   TN: 5
  }
 }, {
  r: 1.5,
  jBrand: [ "other", "unknown" ],
  via: "1.5% on eligible non-Tata-brand spend"
 } ], e("premier").r.jewel = [ {
  r: 3,
  via: "Special-category bucket, ₹1L a month shared",
  p: {
   SC: 3
  }
 } ], e("mayura").r.jewel = [ {
  r: 10 / 3,
  tier: 1,
  via: "5 points per ₹150 up to ₹20,000 a cycle, 10 above"
 } ], e("premier").r.rent = [ {
  r: 3,
  round: 100,
  fee: 2.36,
  via: "Rent platform: 3 points per ₹100 inside the shared ₹1L a month special-category limit, less a 2% + GST convenience fee",
  p: {
   SC: 3
  }
 } ], [ "infinia", "dcb", "bizblack" ].forEach((a => {
  delete e(a).r.rent;
 })), [ "magnus", "m4b" ].forEach((a => {
  e(a).r.education = [ {
   r: 6,
   tier: 1,
   via: "12 points per ₹200, 35 above ₹1.5L a month; pay on the institution's own site or card machine (1% + GST fee only through third-party apps)"
  } ];
 })), e("atlas").r.education = [ {
  r: 2,
  via: "2 EDGE Miles per ₹100 paid on the institution's own site or card machine; a 1% + GST fee applies only through third-party apps"
 } ], [ "premier", "travelone", "marquee" ].forEach((a => {
  e(a).r.rail = [];
 }));
})();

const PUMPS = {
 iocl: "IndianOil",
 bpcl: "BPCL",
 hpcl: "HPCL",
 unknown: "Not sure"
}, JEWEL_BRANDS = {
 unknown: "Not sure / jewellery shop",
 tanishq: "Tanishq (regular purchase)",
 mia: "Mia / Caratlane / Zoya",
 other: "Other jeweller",
 scheme: "Gold scheme, coin or EMI"
}, PORTALS = [ {
 id: "smartbuy",
 name: "HDFC SmartBuy",
 card: "infinia",
 pool: 15e3,
 cur: "hdfc",
 base: 3.33,
 lines: [ {
  k: "hotels",
  label: "Hotels",
  mult: "10X",
  bonus: 30,
  total: 33.33
 }, {
  k: "flights",
  label: "Flights",
  mult: "5X",
  bonus: 13.33,
  total: 16.67
 }, {
  k: "vouchers",
  label: "Gift vouchers",
  mult: "5X",
  bonus: 13.33,
  total: 16.67,
  sub: 3e3
 } ],
 notes: [ "Bonus pool resets each calendar month; voucher bonus stops at 3,000 points, about ₹22,500 of vouchers.", "Amazon Pay vouchers no longer earn the accelerator.", "5X flights and 10X hotels are listed valid to 31 Mar 2027.", "Compare the portal fare with the airline or hotel site: convenience fees and inflated rates can eat 3–8%." ]
}, {
 id: "ishop",
 name: "ICICI iShop",
 card: "epm",
 pool: 18e3,
 daily: 1e4,
 cur: "icici",
 base: 3,
 lines: [ {
  k: "hotels",
  label: "Hotels",
  mult: "12X",
  bonus: 33,
  total: 36
 }, {
  k: "flights",
  label: "Flights",
  mult: "6X",
  bonus: 15,
  total: 18
 }, {
  k: "vouchers",
  label: "Vouchers: Croma, Tata CLiQ and others",
  mult: "6X",
  bonus: 15,
  total: 18
 } ],
 notes: [ "10,000 bonus points a day: split a big booking across two days or points are stranded.", "Amazon Pay, Swiggy, Tanishq and Kalyan vouchers are now 1X. Current iShop FAQ lists a 2.5% processing fee for select card-paid Amazon e-Pay, Flipkart and Swiggy Money vouchers; NetBanking has no such fee.", "Croma (₹1L) and Tata CLiQ (₹30k) vouchers carry no fee. A ₹99 + GST fee applies when reward points are redeemed in a transaction and is not modeled.", "Times Black earns 12X hotels and 6X flights and vouchers on its own 15,000-point pool (8,000 a day)." ],
 source: "https://www.icici.bank.in/ishop/faqs"
}, {
 id: "twpp",
 name: "Travel with Points (Premier)",
 card: "premier",
 pool: 18e3,
 cur: "hsbc",
 base: 3,
 lines: [ {
  k: "hotels",
  label: "Hotels",
  mult: "12X",
  bonus: 33,
  total: 36
 }, {
  k: "flights",
  label: "Flights (₹300 or ₹700 fee per leg)",
  mult: "6X",
  bonus: 15,
  total: 18
 } ],
 notes: [ "Listed to 31 Dec 2026. The 18,000-point cap counts accelerated (bonus) points only and is counted separately on each HSBC card, so Premier and TravelOne each get their own 18,000.", "Every point can go 1:1 to Accor, Qatar or KrisFlyer: at ₹2 a point, hotels return about 72%. Flight fees are fixed per passenger-leg: ₹300 domestic / ₹700 international, not deducted here." ]
}, {
 id: "twp",
 name: "Travel with Points (TravelOne)",
 card: "travelone",
 pool: 18e3,
 cur: "hsbc",
 base: 4,
 lines: [ {
  k: "hotels",
  label: "Hotels",
  mult: "6X",
  bonus: 20,
  total: 24
 }, {
  k: "flights",
  label: "Flights (₹300 or ₹700 fee per leg)",
  mult: "4X",
  bonus: 12,
  total: 16
 } ],
 notes: [ "HSBC Premier earns 12X on hotels and 6X on flights on the same portal. The 18,000 accelerated-point monthly cap (about ₹90,000 of hotels or ₹1.5L of flights) is counted on this card alone, separate from Premier. Past the cap, bookings still earn 4 points per ₹100 as travel-site spend.", "Every point here can go 1:1 to Accor, Qatar or KrisFlyer, so the effective return is up to double the headline at ₹2 a point. Flight fees are fixed per passenger-leg: ₹300 domestic / ₹700 international, not deducted here." ]
}, {
 id: "edge",
 name: "Axis Travel EDGE",
 card: "m4b",
 poolSpend: 2e5,
 cur: "axisRP",
 base: 6,
 lines: [ {
  k: "flights",
  label: "Flights",
  mult: "5X",
  total: 30
 }, {
  k: "hotels",
  label: "Hotels",
  mult: "5X",
  total: 30
 } ],
 notes: [ "Magnus and Magnus for Burgundy: 5X on ₹2 lakh of bookings a month. Burgundy points move at 5:4, Magnus points at 5:2.", "Travel EDGE spend does not count toward the ₹1.5 lakh monthly tier.", "Axis gift cards earn nothing since 28 Aug 2026." ]
} ], AXIS_P = [ [ "Singapore KrisFlyer", "Star Alliance", "A", 0, "best" ], [ "Air India Maharaja Club", "Star Alliance", "A", 0, "best", "Moved to Group A in September 2026." ], [ "Air France-KLM Flying Blue", "SkyTeam", "A", 0, "good", "Moved to Group A in September 2026." ], [ "JAL Mileage Bank", "oneworld", "A", 0, "good" ], [ "Qantas Frequent Flyer", "oneworld", "A", 0, "good", "Moved to Group A in September 2026." ], [ "Air Canada Aeroplan", "Star Alliance", "A", 0, "good" ], [ "Turkish Miles&Smiles", "Star Alliance", "A", 0, "good" ], [ "United MileagePlus", "Star Alliance", "A", 0, "good" ], [ "Etihad Guest", "Independent", "A", 0, "good" ], [ "Thai Royal Orchid Plus", "Star Alliance", "A", 0, "ok" ], [ "Ethiopian ShebaMiles", "Star Alliance", "A", 0, "ok" ], [ "Wyndham Rewards", "Hotel", "A", 0, "ok" ], [ "Qatar Privilege Club (Avios)", "oneworld", "A", 1, "skip", "Back since July 2026, at half the standard ratio." ], [ "British Airways Club (Avios)", "oneworld", "A", 1, "skip" ], [ "Finnair Plus (Avios)", "oneworld", "A", 1, "skip" ], [ "Cathay Asia Miles", "oneworld", "A", 1, "skip", "Added in September 2026." ], [ "ALL Accor", "Hotel", "A", 1, "skip", "Returned in September 2026, at half the standard ratio." ], [ "Vietnam Lotusmiles", "SkyTeam", "A", 1, "skip" ], [ "Lufthansa Miles & More", "Star Alliance", "B", 0, "good", "Its own cap: 2 lakh miles a year, 3,000 minimum." ], [ "Hilton Honors", "Hotel", "B", 0, "ok" ], [ "IHG One Rewards", "Hotel", "B", 0, "ok" ], [ "IndiGo BluChip", "Low-cost", "B", 1, "ok", "Added in June 2026; the full-ratio launch offer (5:4 on Burgundy) ended in August." ], [ "Radisson Rewards", "Hotel", "B", 0, "ok" ], [ "The Postcard Hotel", "Hotel", "B", 0, "ok" ], [ "Orchid Hotels", "Hotel", "B", 0, "skip" ], [ "AirAsia", "Low-cost", "B", 0, "skip" ], [ "SpiceJet SpiceClub", "Low-cost", "B", 0, "skip" ] ];

const AXIS_TAT = {"Singapore KrisFlyer": "10", "Air India Maharaja Club": "5", "Air France-KLM Flying Blue": "1", "JAL Mileage Bank": "10", "Qantas Frequent Flyer": "1", "Air Canada Aeroplan": "1", "Turkish Miles&Smiles": "10", "United MileagePlus": "1", "Etihad Guest": "1", "Thai Royal Orchid Plus": "1", "Ethiopian ShebaMiles": "10", "Wyndham Rewards": "1", "Qatar Privilege Club (Avios)": "1", "British Airways Club (Avios)": "1", "Finnair Plus (Avios)": "1", "Cathay Asia Miles": "1", "ALL Accor": "1", "Vietnam Lotusmiles": "1", "Lufthansa Miles & More": "5", "Hilton Honors": "1", "IHG One Rewards": "1", "IndiGo BluChip": "1–2", "Radisson Rewards": "1", "The Postcard Hotel": "2", "Orchid Hotels": "1", "AirAsia": "10", "SpiceJet SpiceClub": "10"};
function axisPartners(e, a, n) {
 return n = n || {}, AXIS_P.map((([t, i, r, o, s, l]) => {
  let c = e, p = a;
  return o ? n.red ? (c = n.red[0], p = n.red[1]) : p = a / 2 : n.mm && /Miles & More|Radisson|^Orchid/.test(t) && (c = n.mm[0], 
  p = n.mm[1]), p < 1 && (c /= p, p = 1), {
   p: t,
   al: i,
   a: c,
   b: p,
   g: r,
   t: AXIS_TAT[t] ? "Up to " + AXIS_TAT[t] + (AXIS_TAT[t] === "1" ? " working day" : " working days") : "",
   v: n.redOk && o ? "ok" : s,
   note: o ? (l && /half the standard ratio/i.test(l) ? l : (l ? l + " " : "") + "Half the standard ratio.") : l
  };
 }));
}

const XFER = {
 hdfc: {
  label: "HDFC Infinia and Diners Black",
  cards: [ "infinia", "dcb" ],
  how: "SmartBuy, then Miles Transfer; for KrisFlyer use NetBanking, Redeem, Airmiles",
  time: "2–3 days; Air India and KrisFlyer can take longer",
  cap: "Infinia: up to 1.5 lakh points a month to flights, hotels and miles. Diners Black: 75,000 a month (reported), so a 1 lakh move takes two calendar months",
  expiry: "3 years from earning",
  partners: [ {
   p: "Singapore KrisFlyer",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "best"
  }, {
   p: "Finnair Plus (Avios)",
   al: "oneworld",
   a: 1,
   b: 1,
   v: "best",
   note: "The bridge into Avios: move to British Airways or Qatar 1:1 at avios.com. Finnair Avios expire after 18 months without activity."
  }, {
   p: "Air France-KLM Flying Blue",
   al: "SkyTeam",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "Vietnam Lotusmiles",
   al: "SkyTeam",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "AirAsia",
   al: "Low-cost",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "SpiceJet SpiceClub",
   al: "Low-cost",
   a: 1,
   b: 1,
   v: "skip"
  }, {
   p: "Air India Maharaja Club",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok",
   note: "EPM and HSBC move 1:1 instead."
  }, {
   p: "Qatar Privilege Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "skip",
   note: "Go via Finnair at 1:1 instead."
  }, {
   p: "British Airways Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "skip",
   note: "Go via Finnair at 1:1 instead."
  }, {
   p: "Etihad Guest",
   al: "Independent",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "Air Canada Aeroplan",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "United MileagePlus",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Turkish Miles&Smiles",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok",
   note: "Cut from 1:1 in January 2026."
  }, {
   p: "Thai Royal Orchid Plus",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "Cathay Asia Miles",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "skip",
   note: "Wait for a 25% transfer bonus."
  }, {
   p: "Avianca LifeMiles",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "ALL Accor",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok",
   note: "HSBC moves 1:1; use HDFC only if you hold nothing else."
  }, {
   p: "Marriott Bonvoy",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "Club ITC",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok",
   note: "The only card route left to ITC after Axis dropped it."
  }, {
   p: "IHG One Rewards",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok",
   note: "Infinia and Diners Black; Regalia Gold and Biz Black move 2:1."
  }, {
   p: "Wyndham Rewards",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok",
   note: "Infinia and Diners Black; Regalia Gold and Biz Black move 2:1."
  }, {
   p: "Radisson Rewards",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok",
   note: "Infinia and Diners Black; Regalia Gold and Biz Black move 2:1."
  } ]
 },
 hsbc: {
  label: "HSBC TravelOne and Premier",
  cards: [ "travelone", "premier" ],
  how: "HSBC app or NetBanking, Rewards, Transfer to partner",
  time: "A few business days; Accor is usually quick",
  cap: "18,000 points a month on each card on Travel with Points bookings",
  expiry: "TravelOne 3 years; Premier never",
  partners: [ {
   p: "ALL Accor",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "best",
   note: "Each Accor point is about €0.02 (≈₹2) off a stay."
  }, {
   p: "Qatar Privilege Club (Avios)",
   al: "oneworld",
   a: 1,
   b: 1,
   v: "best",
   note: "Direct 1:1, with no Finnair hop and no 18-month Finnair clock."
  }, {
   p: "Singapore KrisFlyer",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "best"
  }, {
   p: "JAL Mileage Bank",
   al: "oneworld",
   a: 1,
   b: 1,
   v: "good",
   note: "The JAL account must be 60 days old before you can redeem."
  }, {
   p: "Air India Maharaja Club",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "British Airways Club (Avios)",
   al: "oneworld",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "Qantas Frequent Flyer",
   al: "oneworld",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "Etihad Guest",
   al: "Independent",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "Air France-KLM Flying Blue",
   al: "SkyTeam",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "Marriott Bonvoy",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok",
   note: "A Marriott point is usually worth less than ₹1; only beats Accor for a specific property."
  }, {
   p: "EVA Air Infinity MileageLands",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "Thai Royal Orchid Plus",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "Vietnam Lotusmiles",
   al: "SkyTeam",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "IHG One Rewards",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "Wyndham Rewards",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "airasia rewards",
   al: "Low-cost",
   a: 1,
   b: 3,
   v: "ok",
   note: "One point becomes three, but airasia points are worth little."
  }, {
   p: "United MileagePlus",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip",
   note: "One source shows 3:1."
  }, {
   p: "Turkish Miles&Smiles",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "Hainan Fortune Wings",
   al: "Independent",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "Shangri-La Circle",
   al: "Hotel",
   a: 5,
   b: 1,
   v: "skip"
  } ]
 },
 icici: {
  label: "ICICI Emeralde Private Metal and Times Black",
  cards: [ "epm", "timesblack" ],
  how: "iMobile or NetBanking, Rewards, Air India transfer",
  time: "Up to 5 working days",
  cap: "No published cap",
  expiry: "EPM: check your statement. Times Black: lapse after 365 days without card use",
  partners: [ {
   p: "Air India Maharaja Club",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "best",
   note: "ICICI's only transfer partner. Air India points also book Star Alliance partners."
  } ]
 },
 axisRP: {
  label: "Axis Magnus for Burgundy",
  cards: [ "m4b" ],
  how: "Travel EDGE, Points transfer: link member, confirm OTP. ₹199 + GST per transfer; minimum 300 points",
  time: "About 1 day; up to 10 days for KrisFlyer, JAL and Turkish",
  cap: "Group A 2 lakh points a year, Group B 8 lakh, 10 lakh per customer ID; resets 1 January. 5:2 until the card is activated or if Burgundy lapses.",
  expiry: "3 years from earning",
  partners: axisPartners(5, 4)
 },
 axisM: {
  label: "Axis Magnus and Reserve",
  cards: [ "magnus", "reserve" ],
  how: "Travel EDGE, Points transfer: link member, confirm OTP. ₹199 + GST per transfer; minimum 300 points",
  time: "About 1 day; up to 10 days for KrisFlyer, JAL and Turkish",
  cap: "Group A 1 lakh points a year, Group B 4 lakh, 5 lakh per customer ID; resets 1 January. The highest Axis card you hold sets the cap.",
  expiry: "3 years from earning",
  partners: axisPartners(5, 2)
 },
 axisOL: {
  label: "Axis Olympus",
  cards: [ "olympus" ],
  how: "Travel EDGE, Points transfer. ₹199 + GST per transfer; minimum 500 EDGE Miles. After linking a new loyalty ID, wait 5 working days before the first transfer",
  time: "About 1 day",
  cap: "Group A 1.5 lakh Miles a year, Group B 6 lakh, 7.5 lakh in total; resets 1 January.",
  expiry: "3 years from earning",
  partners: axisPartners(1, 4, {
   redOk: 1
  })
 },
 axisHZ: {
  label: "Axis Horizon",
  cards: [ "horizon" ],
  how: "Travel EDGE, Points transfer. ₹199 + GST per transfer; minimum 500 EDGE Miles. After linking a new loyalty ID, wait 5 working days before the first transfer",
  time: "About 1 day",
  cap: "Group A 1 lakh Miles a year, Group B 4 lakh, 5 lakh in total; resets 1 January.",
  expiry: "3 years from earning",
  partners: axisPartners(1, 1)
 },
 axisEM: {
  label: "Axis Atlas (existing holders)",
  cards: [ "atlas" ],
  how: "Travel EDGE, Points transfer. ₹199 + GST per transfer; minimum 500 EDGE Miles. After linking a new loyalty ID, wait 5 working days before the first transfer",
  time: "About 1 day",
  cap: "Group A 30,000 Miles a year, Group B 1.2 lakh, 1.5 lakh in total.",
  expiry: "3 years; forfeited 30 days after the card closes",
  partners: axisPartners(1, 2, {
   red: [ 2, 1 ],
   mm: [ 1, 1 ]
  })
 },
 amex: {
  label: "Amex Gold Charge",
  cards: [ "amexgold" ],
  how: "Amex app, Membership Rewards, Transfer points",
  time: "Hours to 2 days",
  cap: "No published cap. Charge Cards (Gold, Platinum Charge) keep pooling after 15 Nov 2026",
  expiry: "Never, while a card is open",
  partners: [ {
   p: "Marriott Bonvoy", al: "Hotel", a: 1, b: 1, v: "best", note: "Minimum 1,000 points. Book 5 award nights and the 5th is free." }, {
   p: "Hilton Honors",
   al: "Hotel",
   a: 1,
   b: 1.5,
   v: "ok",
   note: "Improved to 1:1.5 on 18 Aug 2026. Silver status or higher gets every 5th award night free on standard rooms." }, {
   p: "Virgin Atlantic Flying Club",
   al: "Independent",
   a: 5,
   b: 4,
   v: "ok",
   note: "Improved from 2:1 on 18 Aug 2026."
  }, {
   p: "Singapore KrisFlyer",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Qatar Privilege Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "British Airways Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Cathay Asia Miles",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Etihad Guest",
   al: "Independent",
   a: 0,
   b: 0,
   v: "gone",
   note: "Removed 30 June 2026."
  }, {
   p: "Emirates Skywards",
   al: "Independent",
   a: 0,
   b: 0,
   v: "gone",
   note: "Suspended since 28 May 2025."
  } ]
 },
 sbiTC: {
  label: "SBI Card MILES, PRIME and ELITE",
  cards: [ "sbimileselite", "sbimilesprime", "sbimiles" ],
  how: "SBI Card app or website, Rewards, Travel Credits, Transfer to partner",
  time: "A few working days",
  cap: "Minimum 1,000 Travel Credits a transfer (1,200 for Shangri-La)",
  expiry: "24 months from earning",
  partners: [ {
   p: "Air India Maharaja Club",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "best"
  }, {
   p: "British Airways Club (Avios)",
   al: "oneworld",
   a: 1,
   b: 1,
   v: "best",
   note: "Move on to Qatar 1:1 at avios.com."
  }, {
   p: "Air Canada Aeroplan",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "Cathay Asia Miles",
   al: "oneworld",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "Qantas Frequent Flyer",
   al: "oneworld",
   a: 1,
   b: 1,
   v: "good"
  }, {
   p: "Thai Royal Orchid Plus",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "Vietnam Lotusmiles",
   al: "SkyTeam",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "SpiceJet SpiceClub",
   al: "Low-cost",
   a: 1,
   b: 1,
   v: "skip"
  }, {
   p: "AirAsia",
   al: "Low-cost",
   a: 1,
   b: 1,
   v: "skip"
  }, {
   p: "IHG One Rewards",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "Wyndham Rewards",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "Radisson Rewards",
   al: "Hotel",
   a: 1,
   b: 1,
   v: "ok"
  }, {
   p: "Emirates Skywards",
   al: "Independent",
   a: 2,
   b: 1,
   v: "ok",
   note: "The only card on this list with an Emirates route."
  }, {
   p: "Turkish Miles&Smiles",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "United MileagePlus",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "JAL Mileage Bank",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "Ethiopian ShebaMiles",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "Saudia AlFursan",
   al: "SkyTeam",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "Air Arabia Air Rewards",
   al: "Low-cost",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "ALL Accor",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Club ITC",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Jumeirah One",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Shangri-La Circle",
   al: "Hotel",
   a: 6,
   b: 1,
   v: "skip"
  }, {
   p: "Etihad Guest",
   al: "Independent",
   a: 0,
   b: 0,
   v: "gone",
   note: "Removed in 2026."
  }, {
   p: "Air France-KLM Flying Blue",
   al: "SkyTeam",
   a: 0,
   b: 0,
   v: "gone",
   note: "Removed in 2026."
  } ]
 },
 hsbcPL: {
  label: "HSBC Visa Platinum",
  cards: [ "hsbcplat" ],
  how: "HSBC app or NetBanking, Rewards, Transfer to partner",
  time: "A few business days",
  cap: "No published cap",
  expiry: "Check your statement",
  partners: [ {
   p: "ALL Accor",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "good",
   note: "About ₹1 a point off a stay."
  }, {
   p: "Qatar Privilege Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "good"
  }, {
   p: "Singapore KrisFlyer",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "good"
  }, {
   p: "Air India Maharaja Club",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "British Airways Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "JAL Mileage Bank",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Qantas Frequent Flyer",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Etihad Guest",
   al: "Independent",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Air France-KLM Flying Blue",
   al: "SkyTeam",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "EVA Air Infinity MileageLands",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Thai Royal Orchid Plus",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Vietnam Lotusmiles",
   al: "SkyTeam",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "IHG One Rewards",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Wyndham Rewards",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Marriott Bonvoy",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "airasia rewards",
   al: "Low-cost",
   a: 1,
   b: 2,
   v: "skip",
   note: "One point becomes two, but airasia points are worth little."
  }, {
   p: "United MileagePlus",
   al: "Star Alliance",
   a: 3,
   b: 1,
   v: "skip"
  }, {
   p: "Turkish Miles&Smiles",
   al: "Star Alliance",
   a: 4,
   b: 1,
   v: "skip"
  }, {
   p: "Hainan Fortune Wings",
   al: "Independent",
   a: 4,
   b: 1,
   v: "skip"
  }, {
   p: "Shangri-La Circle",
   al: "Hotel",
   a: 10,
   b: 1,
   v: "skip"
  } ]
 },
 kotakAP: {
  label: "Kotak Air+",
  cards: [ "kotakairplus" ],
  how: "Kotak app or NetBanking, Rewards, transfer Air Miles to partner",
  time: "A few working days",
  cap: "Minimum 1,000 Air Miles; no maximum",
  expiry: "Check your statement",
  partners: [ {
   p: "Qatar Privilege Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "British Airways Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Air Canada Aeroplan",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Air France-KLM Flying Blue",
   al: "SkyTeam",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Etihad Guest",
   al: "Independent",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Cathay Asia Miles",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "United MileagePlus",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "ALL Accor",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Marriott Bonvoy",
   al: "Hotel",
   a: 3,
   b: 1,
   v: "skip"
  } ]
 },
 equitas: {
  label: "Equitas PowerMiles",
  cards: [ "powermiles" ],
  how: "Xchange rewards portal, Air India transfer",
  time: "Not instant; allow several days",
  cap: "No published cap",
  expiry: "Check your statement",
  partners: [ {
   p: "Air India Maharaja Club",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "good",
   note: "The only live partner. Nine more (BA, United, Finnair, Aeroplan, Etihad, Thai, AirAsia, JAL, IHG, Wyndham) have been delayed several times; latest reported date March 2027."
  } ]
 },
 kotakAM: {
  label: "Kotak Solitaire",
  cards: [ "solitaire" ],
  how: "Kotak app or NetBanking, Rewards, transfer Air Miles to partner",
  time: "A few working days",
  cap: "No published cap",
  expiry: "Check your statement",
  partners: [ {
   p: "Air India Maharaja Club",
   al: "Star Alliance",
   a: 1,
   b: 1,
   v: "best"
  }, {
   p: "Qatar Privilege Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "British Airways Club (Avios)",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Air Canada Aeroplan",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Air France-KLM Flying Blue",
   al: "SkyTeam",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Etihad Guest",
   al: "Independent",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Cathay Asia Miles",
   al: "oneworld",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "United MileagePlus",
   al: "Star Alliance",
   a: 2,
   b: 1,
   v: "skip"
  }, {
   p: "ALL Accor",
   al: "Hotel",
   a: 2,
   b: 1,
   v: "ok"
  }, {
   p: "Marriott Bonvoy",
   al: "Hotel",
   a: 3,
   b: 1,
   v: "skip"
  } ]
 }
}, EXPIRY = [ [ "HDFC points", "Infinia, Diners Black and Biz Black: 3 years; Regalia Gold and BizPower: 2 years. HDFC's terms also let points lapse after 365 days without card use" ], [ "HSBC TravelOne points", "3 years" ], [ "HSBC Premier points", "Never" ], [ "Axis EDGE points and miles", "3 years; forfeited 30 days after closing the card" ], [ "Amex Membership Rewards", "Never while a card is open; balances stay per card from 15 Nov 2026" ], [ "ICICI Times Black points", "Lapse after 365 days without card use" ], [ "KrisFlyer miles", "36 months from the date each batch is credited" ], [ "Finnair Avios", "18 months without activity" ], [ "British Airways and Qatar Avios", "36 months without activity" ], [ "JAL miles", "36 months per batch; activity does not extend" ], [ "Marriott Bonvoy", "24 months without activity" ], [ "ALL Accor", "About 12 months; any qualifying activity extends a year" ], [ "Air India Maharaja Club", "24 months plus the month of travel. A paid Air India or Air India Express flight extends the whole balance by 24 months; partner and codeshare flights don't count" ], [ "Air Canada Aeroplan", "18 months without activity; earning, redeeming or a transfer in counts. The expiry pause ends on 30 November 2026" ], [ "Air France-KLM Flying Blue", "24 months without activity; one date for the whole balance since May 2026" ], [ "Virgin Atlantic Points", "Don't expire" ], [ "Cathay Asia Miles", "18 months without earning or redeeming" ], [ "Etihad Guest", "18 months; only a flight on Etihad or a partner extends them (Platinum and above never expire)" ], [ "Qantas Frequent Flyer", "18 months without earning or redeeming; family transfers don't count" ], [ "Turkish Miles&Smiles", "Fixed term; activity doesn't extend them. Before they lapse you can extend for three years at US$20 per 1,000 miles" ], [ "United MileagePlus", "Don't expire" ], [ "Hilton Honors", "24 months without earning or redeeming" ], [ "Wyndham Rewards", "18 months without activity, and each point lapses 4 years after it was earned regardless" ] ], FAMILY = [["Air India Maharaja Club", "Family Pool: the head plus up to 8 relatives (spouse, children, parents, siblings, in-laws, grandparents, grandchildren). Points members earn after joining land in the head's account.", "Only the head books award flights and upgrades for the pool.", "Each person invited needs two Air India flights on separate bookings first.", "airindia"], ["Air Canada Aeroplan", "Family Sharing: 2 to 8 verified members. The lead decides who can redeem. Stay at least 3 months; wait 6 months before joining another pool.", "Anyone. Shared points can book a reward for someone who isn't travelling with you.", "You need 6 months of Aeroplan membership to join. Sharing inside the pool is free.", "aeroplan"], ["Singapore KrisFlyer", "No pooling.", "Up to 5 redemption nominees. Adding is free; removing one costs 3,000 miles online (free for Elite Gold online and for PPS Club).", "A nominee can't be changed for 6 months, and you can't book them a flight leaving within 72 hours of adding them.", "krisflyer"], ["British Airways Club (Avios)", "Household account: you plus up to 6 people living at the same address. Each person stays at least 6 months.", "Household members, plus up to 5 people on a Family and Friends list. Without a household account you can book for anyone.", "Members must be 18 to spend Avios. Points on the Family and Friends list aren't pooled.", "avios"], ["Qatar Privilege Club (Avios)", "Family Programme: a main member plus up to 9 family members pool Avios in the main member's account.", "Up to 4 other Privilege Club members saved on My List. Gold and Platinum members can book for anyone.", "You need 30 days of membership before adding people to My List.", "qatar"], ["Air France-KLM Flying Blue", "Flying Blue Family: up to 8 people, no more than 2 adults. Free, with no minimum balance. Stay at least 6 months.", "Not stated on the family page; check when you book.", "Only the family leader moves miles out of members' accounts, and moves are final. Pooled miles are then valid two years.", "flyingblue"], ["Virgin Atlantic Flying Club", "Household account: the leader plus up to 9 people at the same address.", "Anyone can travel on a household booking.", "Only the leader spends household points. Tier Points stay with each member.", "virgin"], ["Marriott Bonvoy", "No pool, but free transfers between members: send up to 100,000 points a year and receive up to 500,000.", "Not covered here.", "Six transfers a year at most, two a month, in steps of 1,000. Accounts must be 30 days old with activity (90 without).", "marriott"]], MEETASSIST = [["m4b", "Axis Magnus for Burgundy", "4 a year", "Airports in India", "Primary cardholder books; guests use visits from the 4", "Axis curated experiences page, 48 hours ahead"], ["reserve", "Axis Reserve", "8 a year", "Domestic and international departures and arrivals", "Primary cardholder and accompanying guests", "Axis booking page, 48 hours ahead"], ["burgprivate", "Axis Burgundy Private", "8 a year", "See the card's terms", "See the card's terms", "Card concierge"], ["zenithplus", "AU Zenith+", "4 a year (1 a quarter)", "Selected airports in India", "Cardholder; names can't change after booking", "AU concierge, 72 hours ahead, e-ticket needed"], ["aviosind", "IndusInd Avios Visa Infinite", "2 per card year", "Select international airports", "Primary cardholder or a companion travelling with them", "IndusInd concierge, 72 hours ahead, e-ticket needed"], ["", "ICICI Adani One Signature", "2 Pranaam services a year", "Adani-run airports", "See the card's terms", "One on card activation, the second after ₹3 lakh of spend"], ["premier", "HSBC Premier (banking relationship)", "4 domestic + 2 international a year", "Adani One airports", "Premier customers", "Adani One site; offer runs to 30 Sep 2028"], ["", "Any India-issued Visa Infinite credit card", "1 a year", "International departures and arrivals at participating Indian airports", "The cardholder; others on the booking get 10% off", "visameetandgreet.com; needs $1,000 of in-person spend abroad in the last 12 months. Visa Infinite Privilege and Private cards get 2 a year"]], ALLY = [["Star Alliance", "Air India, Singapore Airlines, Lufthansa, Swiss, United, Air Canada, Turkish Airlines, Thai, ANA, EVA Air"], ["oneworld", "Qatar Airways, British Airways, Cathay Pacific, Japan Airlines, Finnair, Iberia, Malaysia Airlines, Qantas, American Airlines, SriLankan"], ["SkyTeam", "Air France, KLM, Delta, Virgin Atlantic, Korean Air, Vietnam Airlines, Saudia"]], PROGS = {
 qatar: {
  name: "Qatar Privilege Club",
  unit: "Avios",
  feeds: [ {
   cur: "hsbc",
   a: 1,
   b: 1,
   how: "HSBC → Qatar, direct"
  }, {
   cur: "hdfc",
   a: 1,
   b: 1,
   how: "HDFC → Finnair 1:1, then avios.com → British Airways → Qatar"
  }, {
   cur: "avios",
   a: 1,
   b: 1,
   how: "IndusInd Avios card: Avios land in Qatar directly"
  }, {
   cur: "axisOL",
   a: 1,
   b: 2,
   how: "Olympus → Qatar 1:2"
  }, {
   cur: "axisRP",
   a: 5,
   b: 2,
   how: "Magnus for Burgundy → Qatar 5:2"
  }, {
   cur: "axisHZ",
   a: 2,
   b: 1,
   how: "Horizon → Qatar 2:1"
  }, {
   cur: "axisM",
   a: 5,
   b: 1,
   how: "Magnus → Qatar 5:1"
  }, {
   cur: "amex",
   a: 2,
   b: 1,
   how: "Amex → Qatar 2:1"
  }, {
   cur: "amexPT",
   a: 2,
   b: 1,
   how: "Amex → Qatar 2:1"
  }, {
   cur: "amexMRCC",
   a: 2,
   b: 1,
   how: "Amex → Qatar 2:1"
  }, {
   cur: "amexPC",
   a: 2,
   b: 1,
   how: "Amex → Qatar 2:1"
  } ],
  steps: [ [ "Search on qatarairways.com", "Privilege Club, Book with Avios. The calendar opens 361 days out; Qatar's own site shows more Qsuites space than ba.com." ], [ "Check the aircraft", "Qsuites is a 1-2-1 layout on widebodies; a 2-2-2 cabin is the older business seat. From India, only widebody flights to Doha carry Qsuites." ], [ "Transfer only now", "HSBC → Qatar 1:1 directly, or HDFC → Finnair 1:1 → avios.com combine → British Airways → Qatar. Finnair Avios expire after 18 months, so never park them there." ], [ "Book immediately", "Lower-priced business seats from India showed up in October 2026, but they are scarce and Qatar also runs monthly 25%-off Privilege Deals, so check the price before moving points. Taxes and fees run from a few thousand rupees to about ₹24,000 (Delhi–Paris was ₹23,804). The same flight booked through British Airways costs far more in fees." ] ]
 },
 krisflyer: {
  name: "Singapore KrisFlyer",
  unit: "miles",
  feeds: [ {
   cur: "hdfc",
   a: 1,
   b: 1,
   how: "HDFC → KrisFlyer 1:1 (NetBanking route)"
  }, {
   cur: "hdfcBB",
   a: 1,
   b: 1,
   how: "Biz Black → KrisFlyer 1:1 (NetBanking route)"
  }, {
   cur: "hsbc",
   a: 1,
   b: 1,
   how: "HSBC → KrisFlyer 1:1"
  }, {
   cur: "axisOL",
   a: 1,
   b: 4,
   how: "Olympus → KrisFlyer 1:4"
  }, {
   cur: "axisRP",
   a: 5,
   b: 4,
   how: "Magnus for Burgundy → KrisFlyer 5:4"
  }, {
   cur: "axisEM",
   a: 1,
   b: 2,
   how: "Atlas → KrisFlyer 1:2"
  }, {
   cur: "axisHZ",
   a: 1,
   b: 1,
   how: "Horizon → KrisFlyer 1:1"
  }, {
   cur: "axisM",
   a: 5,
   b: 2,
   how: "Magnus → KrisFlyer 5:2"
  }, {
   cur: "amex",
   a: 2,
   b: 1,
   how: "Amex → KrisFlyer 2:1"
  }, {
   cur: "amexPT",
   a: 2,
   b: 1,
   how: "Amex → KrisFlyer 2:1"
  }, {
   cur: "amexMRCC",
   a: 2,
   b: 1,
   how: "Amex → KrisFlyer 2:1"
  }, {
   cur: "amexPC",
   a: 2,
   b: 1,
   how: "Amex → KrisFlyer 2:1"
  } ],
  steps: [ [ "Search singaporeair.com", "Book Trip, Redeem flights. Saver costs fewer miles but is scarce; Advantage is easier to find." ], [ "No Saver space?", "Waitlist the Saver request, and check Spontaneous Escapes at the start of each month for travel 2–4 weeks out." ], [ "Transfer", "HDFC via NetBanking for 1:1, or HSBC 1:1. Miles land in 2–3 days and expire 36 months from credit." ], [ "Book and note the rules", "Redepositing a cancelled Saver award costs $75 ($50 Advantage); a date change costs $25–50. Cancel before departure or the miles are forfeited." ] ]
 },
 jal: {
  name: "JAL Mileage Bank",
  unit: "miles",
  feeds: [ {
   cur: "hsbc",
   a: 1,
   b: 1,
   how: "HSBC → JAL 1:1"
  }, {
   cur: "axisOL",
   a: 1,
   b: 4,
   how: "Olympus → JAL 1:4"
  }, {
   cur: "axisRP",
   a: 5,
   b: 4,
   how: "Magnus for Burgundy → JAL 5:4"
  }, {
   cur: "axisEM",
   a: 1,
   b: 2,
   how: "Atlas → JAL 1:2"
  }, {
   cur: "axisHZ",
   a: 1,
   b: 1,
   how: "Horizon → JAL 1:1"
  }, {
   cur: "axisM",
   a: 5,
   b: 2,
   how: "Magnus → JAL 5:2"
  } ],
  steps: [ [ "Open the account today", "JAL needs the account to be 60 days old before any redemption." ], [ "Search jal.co.jp", "JAL's own flights search online. For partner awards (Qatar, Cathay, BA), find the seat on the partner's site, then call JAL to book." ], [ "Transfer", "HSBC 1:1 or Axis 5:4; allow up to 10 days from Axis." ], [ "Know the rules", "Awards cannot be changed, only cancelled for about ¥3,100. Miles expire 36 months after credit; activity does not extend them." ] ]
 },
 asiamiles: {
  name: "Cathay Asia Miles",
  unit: "miles",
  feeds: [ {
   cur: "hdfc",
   a: 2,
   b: 1,
   how: "HDFC → Asia Miles 2:1 (wait for a 25% bonus)"
  }, {
   cur: "axisOL",
   a: 1,
   b: 2,
   how: "Olympus → Asia Miles 1:2"
  }, {
   cur: "amex",
   a: 2,
   b: 1,
   how: "Amex → Asia Miles 2:1"
  }, {
   cur: "amexPT",
   a: 2,
   b: 1,
   how: "Amex → Asia Miles 2:1"
  }, {
   cur: "amexMRCC",
   a: 2,
   b: 1,
   how: "Amex → Asia Miles 2:1"
  }, {
   cur: "amexPC",
   a: 2,
   b: 1,
   how: "Amex → Asia Miles 2:1"
  }, {
   cur: "axisRP",
   a: 5,
   b: 2,
   how: "Magnus for Burgundy → Asia Miles 5:2"
  }, {
   cur: "axisHZ",
   a: 2,
   b: 1,
   how: "Horizon → Asia Miles 2:1"
  }, {
   cur: "axisM",
   a: 5,
   b: 1,
   how: "Magnus → Asia Miles 5:1"
  } ],
  steps: [ [ "Search cathaypacific.com", "Distance-based chart, so prices are predictable." ], [ "Use the free stopover", "Round-trip awards allow a free Hong Kong stopover of up to 14 days." ], [ "Transfer", "Hold HDFC transfers until a 25% bonus runs; it has run once or twice a year." ], [ "Book", "Fuel surcharges on Cathay are lower than on British Airways Avios for the same route." ] ]
 },
 airindia: {
  name: "Air India Maharaja Club",
  unit: "points",
  feeds: [ {
   cur: "icici",
   a: 1,
   b: 1,
   how: "EPM or Times Black → Air India 1:1"
  }, {
   cur: "hsbc",
   a: 1,
   b: 1,
   how: "HSBC → Air India 1:1"
  }, {
   cur: "axisOL",
   a: 1,
   b: 4,
   how: "Olympus → Air India 1:4"
  }, {
   cur: "axisRP",
   a: 5,
   b: 4,
   how: "Magnus for Burgundy → Air India 5:4"
  }, {
   cur: "axisEM",
   a: 1,
   b: 2,
   how: "Atlas → Air India 1:2"
  }, {
   cur: "axisHZ",
   a: 1,
   b: 1,
   how: "Horizon → Air India 1:1"
  }, {
   cur: "axisM",
   a: 5,
   b: 2,
   how: "Magnus → Air India 5:2"
  }, {
   cur: "hdfc",
   a: 2,
   b: 1,
   how: "HDFC → Air India 2:1"
  } ],
  steps: [ [ "Price it first", "airindia.com, logged in, Points calculator. Value fares need planning; Prime fares cost more but open in peak season." ], [ "Partners too", "Air India points book Star Alliance partners such as Lufthansa and Singapore; check the calculator for that exact flight." ], [ "Transfer", "ICICI 1:1 lands within 5 working days; HSBC 1:1 in a few days; Axis in about a day." ], [ "Book, or top up with cash", "Cash + Points covers a small shortfall. Elite members cancel free within a window (Gold 7 days); others pay 25%." ] ]
 },
 flyingblue: {
  name: "Air France-KLM Flying Blue",
  unit: "miles",
  feeds: [ {
   cur: "hdfc",
   a: 1,
   b: 1,
   how: "HDFC → Flying Blue 1:1"
  }, {
   cur: "hsbc",
   a: 1,
   b: 1,
   how: "HSBC → Flying Blue 1:1"
  }, {
   cur: "axisOL",
   a: 1,
   b: 4,
   how: "Olympus → Flying Blue 1:4"
  }, {
   cur: "axisRP",
   a: 5,
   b: 4,
   how: "Magnus for Burgundy → Flying Blue 5:4"
  }, {
   cur: "axisEM",
   a: 1,
   b: 2,
   how: "Atlas → Flying Blue 1:2"
  }, {
   cur: "axisHZ",
   a: 1,
   b: 1,
   how: "Horizon → Flying Blue 1:1"
  }, {
   cur: "axisM",
   a: 5,
   b: 2,
   how: "Magnus → Flying Blue 5:2"
  } ],
  steps: [ [ "Check Promo Rewards", "Flying Blue publishes discounted routes each month; pricing is otherwise dynamic." ], [ "Watch the taxes", "Air France and KLM add carrier charges on awards; compare the cash part with Qatar's." ], [ "Transfer", "HDFC or HSBC 1:1." ], [ "Book on flyingblue.com", "Redemptions on SkyTeam partners also work." ] ]
 }
}, DESTS = [ {
 id: "me",
 name: "Middle East",
 opts: [ {
  prog: "qatar",
  lo: 26e3,
  hi: 42500,
  cabin: "Business to Doha; low-price seats seen at 26,000 in Oct 2026 (scarce), usually 35,000+"
 } ]
}, {
 id: "sea",
 name: "Singapore, South-east Asia",
 opts: [ {
  prog: "krisflyer",
  lo: 45e3,
  hi: 47500,
  cabin: "Business Saver (Singapore 45,000; Malaysia or Indonesia 47,500)"
 }, {
  prog: "asiamiles",
  lo: 37500,
  hi: 45e3,
  cabin: "Business via Hong Kong"
 } ]
}, {
 id: "japan",
 name: "Japan",
 opts: [ {
  prog: "jal",
  lo: 4e4,
  hi: 4e4,
  cabin: "Business on JAL from Delhi or Bengaluru (premium economy 25,000, economy 17,500); fuel surcharge from about US$238"
 } ]
}, {
 id: "hk",
 name: "Hong Kong",
 opts: [ {
  prog: "asiamiles",
  lo: 33e3,
  hi: 33e3,
  cabin: "Business on Cathay (economy 13,000), since the May 2026 repricing"
 } ]
}, {
 id: "europe",
 name: "Europe",
 opts: [ {
  prog: "qatar",
  lo: 55e3,
  hi: 85e3,
  cabin: "Business via Doha; Delhi–Paris seen at 55,000 in Oct 2026 (scarce), usually 75,000+"
 }, {
  prog: "airindia",
  lo: null,
  hi: null,
  cabin: "Business, dynamic Value and Prime fares"
 }, {
  prog: "flyingblue",
  lo: null,
  hi: null,
  cabin: "Business, dynamic; Promo Rewards monthly"
 } ],
 note: "Greece and southern Europe via Doha: about 75,000–85,000 Avios in business."
}, {
 id: "maldives",
 name: "Maldives",
 opts: [ {
  prog: "qatar",
  lo: 75e3,
  hi: 8e4,
  cabin: "Business via Doha"
 } ]
}, {
 id: "aus",
 name: "Australia",
 opts: [ {
  prog: "krisflyer",
  lo: 75e3,
  hi: 1e5,
  cabin: "Business Saver via Singapore (Perth 75,000; Sydney or Melbourne 100,000)"
 }, {
  prog: "asiamiles",
  lo: 75e3,
  hi: 9e4,
  cabin: "Business via Hong Kong"
 }, {
  prog: "qatar",
  lo: 8e4,
  hi: 8e4,
  cabin: "Business via Doha; low-price seats seen at 80,000 in Oct 2026, often more"
 } ]
}, {
 id: "usa",
 name: "North America",
 opts: [ {
  prog: "qatar",
  lo: 8e4,
  hi: 9e4,
  cabin: "Business via Doha; low-price seats seen at 80,000 in Oct 2026"
 } ]
} ], STATUS = [ {
 t: "ALL Accor+ Explorer, ₹23,199 a year (repriced 1 Oct 2026)",
 d: "30 status nights on joining, so instant Gold; two Stay Plus free nights; 15% off rooms; 30% off food at Accor restaurants in Asia-Pacific and UAE. Two Stay Plus nights worth about ₹11,600 or more each recover the fee."
}, {
 t: "Marriott Gold or Platinum challenge",
 d: "Call Marriott to register: 8 paid nights in 3 months for Gold, 16 for Platinum. Award nights and card night credits do not count. Once every 3 years."
}, {
 t: "HDFC Marriott Bonvoy card, ₹3,000 + GST",
 d: "Silver status, 10 elite night credits and a free night award up to 15,000 points after one ₹500 spend; more free nights at ₹6L, ₹9L and ₹15L of yearly spend."
}, {
 t: "ITC Gold by status match",
 d: "Free when ITC runs a match: upload Gold or Platinum from Accor, Marriott or Hilton. Gold brings breakfast, upgrades and 25% bonus Green Points."
}, {
 t: "Marriott × JAL, linked since 14 Jul 2026",
 d: "Link the accounts for FLY ON status points: 5,000 for Silver up to 20,000 for Platinum. No flight needed."
}, {
 t: "Accor Platinum → Qatar Gold",
 d: "Link accounts and take one paid Qatar flight for oneworld Sapphire. 2026 may be the final year of this match."
}, {
 t: "Accor Gold → Qatar Silver",
 d: "Same route one tier down: link ALL Accor and Privilege Club, then fly Qatar once (reported tier; Qatar's page confirms Silver or Gold after the first flight)."
}, {
 t: "Marriott Platinum → KrisFlyer Elite Silver",
 d: "Platinum, Titanium and Ambassador members get Elite Silver for 12 months on registering. Four paid Singapore Airlines flights within 6 months lift it to Elite Gold (Star Alliance Gold). Marriott Gold: two flights for Elite Silver."
}, {
 t: "Marriott Titanium → United Silver and Aeroplan 25K",
 d: "Titanium and Ambassador members can link for United Premier Silver, and for Air Canada Aeroplan 25K status. Both are free; register on Marriott's partner pages."
} ], LIVE = [ {
 when: "To 31 Jan 2027",
 t: "Visa Power Travel: up to 10.5% back abroad",
 d: "Register your Visa cards at visapowertravel.com before you fly. 0.5% on in-person spends and ATM withdrawals abroad, plus 10% when you tap with the card in Google Pay or Samsung Pay (tapping the plastic does not count). ₹10,000 once after 20 purchases totalling ₹1 lakh; ₹12,000 on ₹1.2 lakh+ of online overseas education fees. Every country counts from 1 Oct; partner offers such as Klook and Grab ended 30 Sep. Capped at ₹50,000 per card. All of it stacks on your card's own points.",
 tag: "Visa"
}, {
 when: "To 31 Dec 2026",
 t: "Free GHA DISCOVERY status with a Mastercard",
 d: "World Elite Mastercard gets Titanium, World gets Platinum, Platinum or Titanium Mastercard gets Gold, valid to the end of 2027. Claim through Mastercard Priceless Specials, then use it at GHA hotels such as The Leela, Kempinski and Anantara.",
 tag: "Status"
}, {
 when: "To 31 Jan 2027",
 t: "HSBC RuPay Cashback: no forex markup",
 d: "HSBC's page: 0% forex markup until 31 January 2027, plus 5% cashback (up to ₹15,000 a calendar month) on international card-machine spends to the same date. After that, expect the usual 3.5% + GST markup unless HSBC extends it.",
 tag: "HSBC"
}, {
 when: "Since 1 Oct 2026",
 t: "BOB Eterna lounge gate is now ₹75,000",
 d: "Unlimited domestic lounges need ₹75,000 of spend in the previous calendar quarter (was ₹40,000). The lifetime-free offer ended on 30 June.",
 tag: "BOB"
}, {
 when: "Ongoing",
 t: "Uber rides earn 4% Flipkart SuperCoins",
 d: "Link Uber once in the Flipkart app (SuperCoins zone). Up to 150 coins a ride, on top of whatever your card earns.",
 tag: "Stack"
}, {
 when: "To 31 Mar 2027",
 t: "SmartBuy 10X hotels and 5X flights",
 d: "Infinia, Diners Black and Biz Black. Infinia's pool is 15,000 bonus points a month; spend it on hotels first.",
 tag: "HDFC"
}, {
 when: "Ongoing",
 t: "iShop 12X hotels and 6X flights on EPM",
 d: "Bonus pool 18,000 a month and 10,000 a day. Croma (₹1L) and Tata CLiQ (₹30k) vouchers at 6X with no fee.",
 tag: "ICICI"
}, {
 when: "Ongoing",
 t: "TravelOne 1:1 to Qatar Avios and Accor",
 d: "The cleanest route into Qsuites from an open-market card: no Finnair hop and no 18-month clock.",
 tag: "HSBC"
}, {
 when: "Since 26 Jul 2026",
 t: "HSBC Live+ adds 10% on utilities",
 d: "Inside the shared ₹1,200 monthly cap. The best home for your electricity bill.",
 tag: "HSBC"
}, {
 when: "To 31 Dec 2026",
 t: "HSBC Premier: 12X hotels, 6X flights",
 d: "36 and 18 points per ₹100 on Travel with Points, inside an 18,000-point monthly bonus cap. At ₹2 a point at Accor, hotels return about 72%.",
 tag: "HSBC"
}, {
 when: "Since 1 Oct 2026",
 t: "ALL Accor+ Explorer at ₹23,199",
 d: "Instant Gold plus two Stay Plus nights. India remains one of the cheapest markets for it.",
 tag: "Accor"
}, {
 when: "22–23 Sep 2026",
 t: "Axis partner reshuffle",
 d: "Accor and Cathay join Group A at half ratio; Miles & More and Hilton join Group B; Air India, Flying Blue and Qantas move to Group A; ITC and Marriott are gone.",
 tag: "Axis"
}, {
 when: "Monthly",
 t: "KrisFlyer Spontaneous Escapes",
 d: "About 30% off Saver awards for travel 2–4 weeks out. Check at the start of each month.",
 tag: "Airline"
}, {
 when: "Seasonal",
 t: "JAL award sales",
 d: "Up to 30% off award prices on selected routes, recently from Delhi and Bengaluru.",
 tag: "Airline"
}, {
 when: "Since 14 Jul 2026",
 t: "Marriott and JAL status link",
 d: "Free FLY ON points for linking; Platinum gets 20,000, about 40% of the way to JAL Sapphire.",
 tag: "Status"
}, {
 when: "From April 2026",
 t: "Air India status is easier",
 d: "Silver at 20 flights, Gold at 45, Platinum at 60. Gold maps to Star Alliance Gold lounges.",
 tag: "Status"
} ], DEAD = [ {
 t: "Visa Power Travel partner bonus (Klook, Grab)",
 d: "The extra 10% at Visa partner merchants ended on 30 Sep 2026. The Tap to Pay bonus continues to 31 Jan 2027."
}, {
 t: "Axis forex campaign and Klook via TopCashback stacks",
 d: "The Axis MakeMyTrip-voucher forex campaign ran to 30 June 2026 and the Klook partner bonus has ended; posts still circulating describe expired offers."
}, {
 t: "Amazon Pay vouchers on SmartBuy",
 d: "The accelerated Amazon e-voucher route has been removed from this planner. Where voucher portals still offer a card-paid route, check the exact item and payment-mode fee first; iShop lists a 2.5% card-processing fee on select vouchers, while NetBanking has no such fee."
}, {
 t: "iShop voucher fees",
 d: "Amazon Pay, Swiggy, Tanishq and Kalyan vouchers earn base only. Current iShop FAQ lists a 2.5% card-processing fee on select Amazon e-Pay, Flipkart and Swiggy Money vouchers; NetBanking has no such fee. Compare the exact voucher, payment mode and terms."
}, {
 t: "Amex Reward Multiplier and new Amex cards",
 d: "The portal closed on 30 Sep 2026 and Amex paused new applications in August. Credit Card points stop pooling on 15 Nov; Charge Cards are not affected."
}, {
 t: "Axis gift cards and tolls",
 d: "Earn nothing and no longer count toward milestones or fee waivers (28 Aug 2026)."
}, {
 t: "Rent by card",
 d: "Platform fees of 1–2% + GST plus HDFC's 1% wipe out the earn on almost every card. SBI and select ICICI cards stopped rent rewards in April."
}, {
 t: "Tata Neu 5% using another card",
 d: "Closed on 1 May 2026; the 5% needs the Tata Neu card itself."
}, {
 t: "HDFC to Turkish and Avianca at 1:1",
 d: "Both moved to 2:1 in January 2026."
}, {
 t: "Amex to Etihad",
 d: "Partner removed on 30 June 2026."
}, {
 t: "Axis to Avios, Qatar and Accor at the full ratio",
 d: "These partners now move at half the standard ratio on every Axis card: 5:2 on Burgundy, 5:1 on Magnus."
}, {
 t: "Amex Platinum Travel ₹1.9L milestone",
 d: "Removed on 10 Sep 2026; ₹7L now pays only a ₹20,000 Taj voucher, and new applications are paused."
} ], WELCOME = [ {
 t: "HDFC Marriott Bonvoy",
 d: "₹3,000 + GST. One ₹500 spend in 90 days brings a free night award (up to 15,000 points, worth roughly ₹7,000–13,000 depending on the hotel) and Silver status."
}, {
 t: "IndusInd Avios Visa Infinite",
 d: "₹10,000 + GST. 20,000 Avios on paying the joining fee, no spend condition; 5,000 on renewal."
}, {
 t: "BOB Etihad Guest Premium",
 d: "₹5,000 + GST. 15,000 Etihad miles across ₹50,000 of spend in 60 days; Silver on first use, Gold after a purchase on etihad.com."
} ], OFFER_PRESETS = [ {
 id: "apay",
 label: "Amazon Pay voucher on SmartBuy",
 card: "infinia",
 pts: 3.33,
 fee: 3.5,
 gst: 1,
 fixed: 0,
 disc: 0,
 spend: 1e4,
 cap: 0,
 fb: 3.33
}, {
 id: "croma",
 label: "Croma voucher on iShop",
 card: "epm",
 pts: 18,
 fee: 0,
 gst: 0,
 fixed: 0,
 disc: 0,
 spend: 5e4,
 cap: 18e3,
 fb: 3.33
}, {
 id: "sbhotel",
 label: "Hotel on SmartBuy",
 card: "infinia",
 pts: 33.33,
 fee: 0,
 gst: 0,
 fixed: 0,
 disc: 0,
 spend: 4e4,
 cap: 15e3,
 fb: 3.33
}, {
 id: "twpflight",
 label: "Domestic flight on Travel with Points",
 card: "travelone",
 pts: 16,
 fee: 0,
 gst: 0,
 fixed: 300,
 disc: 0,
 spend: 6e3,
 cap: 18e3,
 fb: 16.67
}, {
 id: "rent",
 label: "Rent via HSBC Premier (illustration)",
 card: "premier",
 pts: 3,
 fee: 2,
 gst: 1,
 fixed: 0,
 disc: 0,
 spend: 5e4,
 cap: 0,
 fb: 0
}, {
 id: "tax",
 label: "Income tax by card",
 card: "infinia",
 pts: 0,
 fee: .85,
 gst: 1,
 fixed: 0,
 disc: 0,
 spend: 1e5,
 cap: 0,
 fb: 0
} ], BASE_R = {
 emeralde: 4,
 aurum: 4,
 pioneerheritage: 1,
 primus: 1,
 infinia: 3.33,
 dcb: 3.33,
 bizblack: 3.33,
 regalia: 2.5,
 epm: 3,
 timesblack: 2,
 travelone: 2,
 premier: 3,
 m4b: 6,
 magnus: 6,
 reserve: 7.5,
 olympus: 1,
 horizon: 2,
 atlas: 2,
 tataneu: 1.5,
 scapia: 10,
 marriott: 1.33,
 amexpt: 2,
 amexplat: 2.5,
 amexmrcc: 2,
 amexgold: 2,
 marquee: 9,
 aviosind: 1.5,
 mayura: 3.33
}, PHASES = [ {
 id: "setup",
 t: "Set up once, this week",
 items: [ [ "Export three months of statements", "Average them by category and enter the figures in Build. Real numbers beat estimates." ], [ "Write down each card's statement date", "HDFC milestones run on the statement cycle; SmartBuy, HSBC and Axis caps on the calendar month." ], [ "Create every loyalty account now", "KrisFlyer, Finnair Plus, British Airways, Qatar Privilege Club, ALL Accor, Marriott Bonvoy, Air India, Flying Blue, and JAL (60-day rule)." ], [ "Link them to your bank transfer pages", "SmartBuy Miles Transfer, HSBC Rewards, ICICI Air India transfer, Axis Travel EDGE. Linking takes minutes; do it before you need it." ], [ "Apply for the gap-filler card Build suggests", "One application per bank every six months keeps your credit file clean." ], [ "Install the airport and fuel apps", "Adani OneApp (Mumbai and other Adani airports), HOI for Delhi, Hyderabad and Goa, Priority Pass, and HP Pay if you use HPCL." ], [ "Move electricity off the Amazon Pay voucher", "On HDFC and ICICI the voucher route now loses money: pay the biller directly, or use Live+ at 10% within its cap." ] ]
}, {
 id: "monthly",
 t: "Every month, on the 1st (15 minutes)",
 items: [ [ "Book the month's hotels through the best portal first", "iShop 36% on EPM until its pool, then SmartBuy 33.3% until ₹50,000 of bookings." ], [ "Then flights", "iShop 18%, SmartBuy 16.7%, Travel with Points 16% less the per-leg fee. Split big iShop bookings across two days." ], [ "Buy only vouchers you will use", "SmartBuy: the first ₹22,500 a month earns 16.7% on Infinia. iShop: Croma and Tata CLiQ carry no fee." ], [ "Fill category caps in order", "Swiggy card to ₹15,000 of Swiggy, Live+ to ₹12,000 of food and bills, then your base card." ], [ "Check last month's bonus points landed", "Raise a ticket the same week if a 5X or 10X credit is missing." ] ]
}, {
 id: "quarterly",
 t: "Every quarter",
 items: [ [ "Review balances against expiry", "Note any batch within six months of expiring and plan a redemption." ], [ "Check spend-gated lounge access", "Gates count settled spend in the previous month or quarter; refunds do not count." ], [ "Track progress to milestones and waivers", "Use Milestones; pull forward real spend such as insurance or school fees if you are close." ] ]
}, {
 id: "yearly",
 t: "Every year",
 items: [ [ "Two months before each card anniversary, check the waiver", "TravelOne ₹8L, Infinia and EPM ₹10L, Magnus ₹25L, Burgundy ₹30L. Decide to keep, downgrade or close." ], [ "Infinia retention by 31 March 2027", "₹18 lakh of spend in FY 2026-27 including add-ons, or ₹50 lakh relationship value with HDFC." ], [ "Re-run Build", "Banks changed something material every quarter of 2026. Your best stack may have changed too." ], [ "Use any Marriott free night award", "Each award expires 12 months after it is issued." ], [ "Plan Axis transfers around 1 January", "Group A caps reset each calendar year: 1 lakh points on Magnus, 2 lakh on Burgundy. Move points before 31 December if you are under the cap." ] ]
}, {
 id: "redeem",
 t: "Before every redemption",
 items: [ [ "Find the seat or room first", "Search the airline or hotel site for award space on your exact dates." ], [ "Check the cash taxes and fuel surcharge", "Some airlines add a large cash surcharge to award tickets; compare it with the cash fare before transferring." ], [ "Check for a transfer bonus", "Look on the receiving programme's own promotions page, not just your bank's." ], [ "Transfer the exact amount", "Transfers are one-way and permanent. Note the expected arrival time." ], [ "Book as soon as the points land", "Award space can vanish; if it does, check partners on the same alliance." ], [ "Calendar the cancellation rules", "Change and cancel fees and deadlines differ by programme; see Change or cancel an award in Vybe Pro." ] ]
} ], DEADLINES = [ {"date": "2026-12-01", "t": "SBI Card: 1% fee on big transport and fuel spends", "d": "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000. Split large rail or bus bookings, or use another card for them."}, {
 date: "2026-12-31",
 t: "HSBC Travel with Points 12X hotels and 6X flights end",
 d: "The offer is listed to 31 Dec 2026. Book stays you are sure of before then; travel values for HSBC cards drop after it unless renewed."
}, {
 date: "2026-11-15",
 t: "Amex Credit Card points stop pooling",
 d: "From 15 Nov, points on Platinum Travel, MRCC, SmartEarn and Platinum Reserve stay on each card; Charge Cards are not affected. Use or transfer a Credit Card's points before closing it."
}, {
 date: "2026-10-31",
 t: "HDFC voucher-cap window ends",
 d: "Check whether the 3,000-point monthly voucher cap is renewed for November before your next voucher run."
}, {
 date: "2027-03-31",
 t: "SmartBuy 5X flights and 10X hotels listed until",
 d: "Book stays you are sure of; watch for the 2027 terms."
}, {
 date: "2026-12-31",
 t: "HSBC Travel with Points 12X hotels and 6X flights listed until",
 d: "Most of HSBC Premier's edge comes from this offer. Re-run Build when HSBC publishes the 2027 terms."
}, {
 date: "2027-01-01",
 t: "Axis transfer caps and Accor status nights reset",
 d: "Split large Axis transfers across the year boundary."
}, {
 date: "2027-03-31",
 t: "Infinia retention test closes",
 d: "₹18 lakh of spend in FY 2026-27 including add-ons, or ₹50 lakh relationship value with HDFC."
} ], COVER = [ [ "infinia", "Air accident cover up to ₹3 crore; overseas emergency hospitalisation up to ₹50 lakh; credit shield up to ₹9 lakh" ], [ "m4b", "Lost or delayed baggage and documents up to $500; purchase protection up to ₹2 lakh; credit shield up to ₹5 lakh" ], [ "premier", "International travel insurance with accident cover, plus missed connections, delayed or lost baggage and lost passport" ], [ "amexplat", "Air accident cover ₹5 crore; overseas medical up to $50,000 for the first 7 days of a trip; purchase protection for 90 days" ] ], CLOSE_TIPS = [ "Ask to close through any channel the bank offers. Once your dues are paid, the RBI gives it 7 working days; after that it owes you ₹500 for each day of delay.", "Use or transfer the points first. Some banks wipe the balance the day the card closes.", "Lounge memberships issued with the card (Priority Pass and similar) stop within days of closing.", "A Marriott free night award already issued stays valid for its 12 months even if you close the card.", "Hotel status from the card lapses at the next renewal you skip; status earned from real stays is unaffected.", "Cover usually applies only when the ticket or stay was paid with that card, so book travel on the card you rely on for insurance." ], TIPS = {
 car: "Car dealers usually accept a card for the booking amount or part of the price, and many add a 1–2% fee. Ask the dealer first, and check that the reward beats the fee.",
 rent: "Rent rankings show rewards before platform fees. HSBC Premier can earn 3 points per ₹100 on eligible rent inside a shared ₹1 lakh/month special-category limit. Axis Magnus for Burgundy may earn on cumulative rent only up to ₹50,000/month, but it charges a 1% + GST issuer fee per rent transaction and the rent does not count toward its annual-fee waiver; this is not fully net-ranked here. Burgundy Private – The One Card has a separate ₹1 lakh/month rent cap, but its ₹5 crore relationship test and conditional ₹1 lakh fee need to be included before considering it. Use the offer evaluator with your actual total platform fee and point value; confirm MCC eligibility and remaining cap first.",
 jewel: "Choose the actual brand or item type first. Titan SBI’s Tanishq voucher and Tata Neu’s 5% route are restricted value; Tanishq is excluded from the separate NeuPass 5%. Gold schemes, coins, EMI and unrecognized merchant IDs can earn differently or nothing.",
 samsung: "Use for a Samsung eStore/Shop App purchase only. As this is an online channel, compare Samsung Axis Signature with eligible online cashback cards. Amazon and Flipkart do not qualify for Samsung Axis Signature’s 10% cashback. Its annual cap is spread across a typical month here.",
 samsungStore: "Use only at a participating physical Samsung terminal; keep its required POS slip and invoice. This row uses offline reward rules for other cards, not online cashback rates.",
 phonepe: "Use only for eligible payments made inside the PhonePe app. Do not enter the same payment again under UPI, shopping, bills or insurance. Generic RuPay UPI payments are not PhonePe app spends.",
 ppUtilities: "Only use this row if the utility bill was paid in the PhonePe app. PhonePe SBI Select Black shares a 2,000-point cap across its eligible PhonePe app spend; other cards use their normal utility rules if eligible.",
 ppInsurance: "Only use this row for insurance paid in the PhonePe app. PhonePe SBI Select Black has a separate 500-point cap; ordinary insurance paid elsewhere is excluded on that card.",
 flights: "Compare the portal fare with the airline's own price; portals add convenience fees. EPM's 10,000-a-day iShop cap means splitting big bookings. TravelOne's portal charges ₹300 a domestic leg and ₹700 an international one.",
 hotels: "Portal and OTA rates usually forfeit hotel elite benefits and hotel points. Compare with the direct rate before booking.",
 rail: "IRCTC SBI Card earns only on eligible IRCTC bookings; card class, booking channel and convenience fees matter. Other card rules use an ordinary-spend estimate and can be excluded by the issuer.",
 intl: "Always pay in local currency: dynamic currency conversion costs 2–3.5% on Axis cards and 2% on EPM. HSBC Premier charges 0.99% + GST; Scapia and every IDFC FIRST credit card (since September 2026) charge nothing. Tax collected at source can apply to forex and debit card spends above a yearly threshold; check the current rule before a large trip. The Pay tab compares cash and card options abroad.",
 amazon: "Amazon Pay vouchers no longer earn the SmartBuy accelerator. Amazon e-Pay vouchers on iShop have a 2.5% card processing fee on select card-paid purchases; NetBanking avoids it. Amazon Shopping vouchers still earn 5X on SmartBuy inside the voucher cap.",
 flipkart: "Flipkart SBI and Flipkart Axis both pay 7.5% on Myntra and 5% on Flipkart, each with ₹4,000-a-quarter caps, so two cards double the capped spend. A Myntra order with any gold or silver item loses the SmartBuy bonus. Current iShop FAQ lists a 2.5% processing fee for card-paid Flipkart vouchers.",
 online: "On iShop, Tata CLiQ (₹30k) and Croma (₹1L) vouchers carry no fee. Select Amazon e-Pay, Flipkart and Swiggy Money vouchers have a 2.5% processing fee when paid by card; NetBanking avoids that fee. HSBC Live+ pays 10% on non-marketplace shopping inside its shared cap.",
 electronics: "Croma vouchers on iShop earn 18% on EPM; the SmartBuy Apple store pays 16.7% inside Infinia's pool. Stack the bank's instant discount, and confirm an EMI conversion keeps the points.",
 swiggy: "Swiggy BLCK (₹1,000) pays 10% on Swiggy, Instamart and Dineout up to ₹1,500 a month; ORNGE (₹500) pays 5% inside a ₹1,500 cap shared with online. Orders under ₹249 earn only 1%. Old Swiggy HDFC holders are being moved to one of the two. Swiggy Money vouchers on SmartBuy earn the voucher multiplier on Infinia and Regalia Gold.",
 zomato: "Eternal SBI (from 22 Oct 2026) takes 10% off Zomato, District and Bistro up to ₹2,000 a month, and 5% off other Blinkit orders. Live+ pays 10% on Zomato and quick commerce inside its ₹1,200 shared cap; RuPay Cashback 10% inside ₹400. Zepto is not an Eternal partner.",
 dining: "EazyDiner IndusInd takes 25% off when you pay through PayEazy at participating restaurants (₹1,000 a bill, ₹2,000 a month, ₹5,000 after ₹30,000 other spend the month before). Live+ pays 10% inside its shared cap. Dineout through Swiggy counts as Swiggy.",
 grocery: "Infinia's grocery points stop at ₹60,000 a month; EPM's at 1,000 points a cycle.",
 utilities: "HDFC utility reward value is shown before any surcharge. A fee may apply when an individual bill crosses the threshold; the monthly total cannot tell us the bill size or net return.",
 telecom: "Infinia caps telecom at ₹60,000 a month. Amazon Pay ICICI pays 2% on recharges through Amazon Pay.",
 insurance: "Infinia allows ₹1.5L a day and ₹3L a month of premiums at 3.33%. TravelOne, Scapia, SBI Cashback and most Axis cards earn nothing here.",
 education: "Pay on the institution's own site or card machine; third-party apps trigger HDFC's 1% fee.",
 fuel: "Match the card to the pump brand. The fuel table shows reward points separately from surcharge waivers; IDFC FIRST Power+ may charge a 1% fuel fee after ₹30,000 in a statement cycle. Station IDs, transaction sizes and dates matter.",
 upi: "Only RuPay credit cards work on UPI. Kiwi pays per full ₹100 through its own app; Tata Neu pays 1.5% only through its own UPI ID; Scapia only on ₹500+.",
 offline: "Your base card does the work: HSBC Premier earns 3 points per ₹100 (about ₹2 each at Accor), Infinia 3.33%, Olympus 4 airline miles per ₹100 if you hold it, and Magnus 35 points per ₹200 once a month passes ₹1.5 lakh.",
 govt: "The tax portal adds about 0.7–1% plus GST. Only Biz Black (16.6% up to about ₹56,800 a cycle) and HSBC Premier (inside its ₹1L bucket) clearly beat it."
}, SOURCES = [ [ "HDFC SmartBuy 10X hotels offer", "https://www.hdfc.bank.in/ps/offers/yatra-10x-reward-points-on-hotel-booking-912648" ], [ "Axis Magnus terms, 20 Jun 2025 revision", "https://www.axis.bank.in/docs/default-source/default-document-library/credit-card-tnc/terms-and-conditions-for-magnus-credit-card.pdf" ], [ "Axis Magnus for Burgundy FAQ", "https://www.axis.bank.in/docs/default-source/magnus-card/magnus-credit-card-for-burgundy-faq.pdf" ], [ "Axis schedule of charges, 17 Sep 2026", "https://www.axis.bank.in/docs/default-source/default-document-library/credit-card/sosc-credit-cards.pdf" ], [ "HSBC Premier card and rewards", "https://www.hsbc.co.in/credit-cards/products/premier/rewards/" ], [ "HSBC Travel with Points, to 31 Dec 2026", "https://www.hsbc.co.in/premier/offers/special-offers/travel-with-points-most-rewarding-travel-companion-in-partnership-with-hoppers-31-12-2026/" ], [ "ICICI Times Black reward terms", "https://static.timesblack.com/static/reward-points-tncs.pdf" ], [ "Amex Platinum Travel milestones from 10 Sep 2026", "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/" ], [ "HDFC Marriott Bonvoy terms, 28 Sep 2026", "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/marriott-bonvoy-credit/terms-and-condition.pdf" ], [ "IDFC FIRST Mayura", "https://idfcfirst.bank.in/credit-card/metal-credit-card/mayura" ], [ "HDFC BizBlack milestone benefit", "https://www.hdfc.bank.in/content/dam/hdfcbankpws/BIZ/BizBlack_Credit_Card_Milestone_Benefit.pdf" ], [ "Axis Cashback product and current features", "https://www.axis.bank.in/cards/credit-card/cashback-credit-card" ], [ "Axis Cashback cardmember terms", "https://www.axis.bank.in/docs/default-source/default-document-library/axis-bank-cashback-credit-card-tnc.pdf?sfvrsn=d015df26_3" ], [ "PhonePe SBI SELECT BLACK reward revision, effective 1 Jul 2026", "https://www.sbicard.com/sbi-card-en/assets/docs/pdf/ekit-tncs/PhonePe-Black-pdf-27Apr2026.pdf" ], [ "Samsung Axis Signature terms", "https://www.axis.bank.in/docs/default-source/default-document-library/credit-cards/tnc-for-samsung-signature.pdf?sfvrsn=c7d860d1_7" ], [ "Titan SBI Card terms", "https://www.sbicard.com/sbi-card-en/assets/docs/pdf/personal/cards/TnCforTitan.pdf" ] ], AIRPORT_LOUNGES = [ {
 code: "BOM",
 city: "Mumbai",
 l: [ [ "Adani Lounge", "T1 domestic" ], [ "Travel Club", "T2 domestic" ], [ "Adani East Lounge", "T2 international" ] ],
 one: !0
}, {
 code: "DEL",
 city: "Delhi",
 l: [ [ "Encalm Lounge", "T1 domestic" ], [ "Encalm Lounge", "T3 domestic" ], [ "Encalm Lounge", "T3 international" ] ],
 one: !0
}, {
 code: "BLR",
 city: "Bengaluru",
 l: [ [ "080 Domestic Lounge", "T1 domestic" ], [ "080 International Lounge", "T2 international" ] ],
 one: !0
}, {
 code: "HYD",
 city: "Hyderabad",
 l: [ [ "Encalm Lounge", "domestic" ], [ "Encalm Lounge", "international" ] ],
 one: !0
}, {
 code: "MAA",
 city: "Chennai",
 l: [ [ "Travel Club Lounge", "T1 domestic" ], [ "Travel Club Lounge", "T2 international" ] ],
 one: !1
}, {
 code: "CCU",
 city: "Kolkata",
 l: [ [ "Travel Club Lounge", "domestic" ], [ "Travel Club Lounge", "international" ] ],
 one: !1
}, {
 code: "AMD",
 city: "Ahmedabad",
 l: [ [ "The Lounge", "T1 domestic" ] ],
 one: !0
}, {
 code: "PNQ",
 city: "Pune",
 l: [ [ "Elysian Lounge", "domestic" ] ],
 one: !1
}, {
 code: "JAI",
 city: "Jaipur",
 l: [],
 one: !0
}, {
 code: "LKO",
 city: "Lucknow",
 l: [],
 one: !0
}, {
 code: "GAU",
 city: "Guwahati",
 l: [],
 one: !0
}, {
 code: "TRV",
 city: "Thiruvananthapuram",
 l: [],
 one: !0
}, {
 code: "IXE",
 city: "Mangaluru",
 l: [],
 one: !0
}, {
 code: "NMI",
 city: "Navi Mumbai",
 l: [],
 one: !0
} ], LOUNGES = [ {"card": "aviosind", "dom": "2 a quarter", "intl": "2 a quarter", "guest": "None", "rule": "No spend condition published; also 2 meet-and-greets a year"}, {"card": "millennia", "dom": "Up to 4 a year (one per quarter with ₹1L spend, taken instead of the ₹1,000 voucher)", "intl": "None", "guest": "None", "rule": "₹1L spend in the quarter"}, {"card": "amexpt", "dom": "2 a quarter", "intl": "None", "guest": "None", "rule": "From 1 Oct 2026: ₹70,000 spend in Jul–Sep 2026 for Oct–Dec, then ₹1L in the previous quarter"}, {"card": "krisflyersbi", "dom": "4 a year, 1 a quarter", "intl": "4 a year, 1 a quarter (Priority Pass)", "guest": "None", "rule": "No spend condition published"}, {"card": "amexpr", "dom": "Participating lounges in India (Amex gives no count)", "intl": "2 a year (Priority Pass)", "guest": "None", "rule": "Centurion Lounges in Delhi and Mumbai are not included"}, {
 card: "infinia",
 dom: "Unlimited",
 intl: "Unlimited (Priority Pass)",
 guest: "None",
 rule: "No spend needed; add-ons unlimited too"
}, {
 card: "dcb",
 dom: "Unlimited",
 intl: "Unlimited",
 guest: "None",
 rule: "No spend needed"
}, {
 card: "bizblack",
 dom: "Unlimited",
 intl: "Unlimited",
 guest: "None",
 rule: "No spend needed"
}, {
 card: "epm",
 dom: "Unlimited",
 intl: "Unlimited (Priority Pass)",
 guest: "None",
 rule: "No spend needed; add-on cards from age 12"
}, {
 card: "premier",
 dom: "Unlimited",
 intl: "Unlimited (LoungeKey)",
 guest: "8 a year",
 rule: "No spend needed"
}, {
 card: "timesblack",
 dom: "Unlimited",
 intl: "Unlimited (Priority Pass)",
 guest: "None",
 rule: "No spend needed"
}, {
 card: "amexplat",
 dom: "Unlimited",
 intl: "Unlimited (Priority Pass and Centurion)",
 guest: "Priority Pass guests",
 rule: "Closed to new applicants"
}, {
 card: "reserve",
 dom: "Unlimited",
 intl: "Unlimited",
 guest: "12 domestic and 12 international a year",
 rule: "Invite only"
}, {
 card: "olympus",
 dom: "Unlimited",
 intl: "Unlimited",
 guest: "10 domestic and 10 international a year",
 rule: "Invite only"
}, {
 card: "primus",
 dom: "Unlimited",
 intl: "Unlimited (Priority Pass)",
 guest: "12 a year",
 rule: "Invite only; Priority Pass no longer works at Indian domestic lounges from 28 Aug 2026"
}, {
 card: "emeralde",
 dom: "Unlimited",
 intl: "Unlimited (Priority Pass)",
 guest: "None",
 rule: "No spend needed; primary card only"
}, {
 card: "pioneerheritage",
 dom: "Unlimited",
 intl: "Unlimited",
 guest: "Paid, about $27–35 a visit",
 rule: "Pioneer relationship"
}, {
 card: "aurum",
 dom: "4 a quarter",
 intl: "Unlimited (DreamFolks)",
 guest: "1 a quarter",
 rule: "No spend needed"
}, {
 card: "m4b",
 dom: "Unlimited",
 intl: "Unlimited",
 guest: "4 domestic and 4 international a year",
 rule: "Burgundy relationship"
}, {
 card: "magnus",
 dom: "Unlimited",
 intl: "Unlimited",
 guest: "4 international a year",
 rule: "Check current spend condition"
}, {
 card: "marquee",
 dom: "6 a quarter",
 intl: "Unlimited",
 guest: "2 domestic a quarter, 4 international a year",
 rule: "No spend needed"
}, {
 card: "atlas",
 dom: "8, 12 or 18 a year by tier",
 intl: "4, 6 or 12 a year by tier",
 guest: "Shared with primary",
 rule: "Closed to new applicants"
}, {
 card: "marriott",
 dom: "12 a year",
 intl: "12 a year",
 guest: "None",
 rule: "No spend needed"
}, {
 card: "travelone",
 dom: "6 a year",
 intl: "4 a year",
 guest: "None",
 rule: "No spend needed"
}, {
 card: "mayura",
 dom: "4 a quarter",
 intl: "4 a quarter",
 guest: "1 a quarter, shared",
 rule: "Check spend condition"
}, {
 card: "scultimate",
 dom: "4 a quarter",
 intl: "None",
 guest: "None",
 rule: "No spend needed"
}, {
 card: "bizpower",
 dom: "2 a quarter",
 intl: "None",
 guest: "None",
 rule: "₹75,000 spend in the previous quarter"
}, {
 card: "kiwineon",
 dom: "1 at each yearly spend milestone",
 intl: "None",
 guest: "None",
 rule: "Unlocks at ₹50,000, ₹1L and ₹1.5L a year"
}, {
 card: "regalia",
 dom: "3 a quarter",
 intl: "6 a year (Priority Pass)",
 guest: "None",
 rule: "₹60,000 spend in the previous quarter for domestic"
}, {
 card: "tataneu",
 dom: "2 a quarter",
 intl: "4 a year",
 guest: "None",
 rule: "₹50,000 spend a quarter"
}, {
 card: "liveplus",
 dom: "2 a year",
 intl: "1 a year",
 guest: "None",
 rule: "No spend needed"
}, {
 card: "eterna",
 dom: "Unlimited",
 intl: "None",
 guest: "None",
 rule: "₹75,000 spend in the previous calendar quarter (from 1 Oct 2026); primary card only"
}, {
 card: "scapia",
 dom: "Unlimited",
 intl: "Pay-per-use",
 guest: "None",
 rule: "₹20,000 spend a month"
} ], MOVIES = [ [ "BOB Eterna", "BOGO on District up to ₹250 a month", "From the BOBCARD page", "eterna" ], [ "Any Visa Infinite card", "BOGO on District up to ₹300", "As listed on District, Nov 2026", null ], [ "AU Zenith+", "BOGO on BookMyShow up to ₹500", "As listed on BookMyShow, Nov 2026", "zenithplus" ], [ "Axis My Zone", "BOGO on District up to ₹200", "As listed on District, Nov 2026", "myzone" ], [ "ICICI Emeralde Private Metal", "BOGO up to ₹750, 2 a month", "Needs ₹25,000 of spend the previous quarter", "epm" ], [ "HSBC Premier", "BOGO on movies and events up to ₹750, 2 a month", "", "premier" ], [ "HSBC TravelOne", "BOGO on District up to ₹200, 2 a month", "", "travelone" ], [ "HSBC Live+", "BOGO on Saturdays up to ₹250", "", "liveplus" ], [ "YES Marquee", "BOGO up to ₹800 a ticket, 3 a month", "", "marquee" ], [ "Axis Olympus", "BOGO up to ₹650 movies, ₹1,000 non-movies, 2 a month", "", "olympus" ], [ "Axis Reserve and Burgundy Private", "BOGO up to ₹500 movies, ₹1,000 non-movies, 5 a month", "", "reserve" ], [ "IDFC FIRST Mayura", "BOGO up to ₹500, 2 a month", "", "mayura" ], [ "Amex Platinum Charge", "BOGO up to ₹500, 2 a month, plus popcorn", "", "amexplat" ], [ "SBI AURUM", "Tickets worth ₹1,000 a month, up to ₹500 a booking", "", "aurum" ], [ "ICICI Emeralde", "BOGO up to ₹750, 4 a month", "Needs ₹25,000 of spend the previous quarter", "emeralde" ], [ "IDFC FIRST Private", "BOGO up to ₹750, 2 a month, movies, events and F&B", "", null ], [ "IndusInd Tiger", "BOGO up to ₹500, once in six months", "", null ] ], REDEEM = {
 rblFuel: [ [ "Eligible IndianOil fuel redemption", "", "0.50", "Restricted to the eligible IndianOil redemption route; check outlet and voucher terms" ] ],
 bpcl: [ [ "Eligible BPCL fuel redemption", "", "0.25", "4 points = ₹1 at participating BPCL outlets; surcharge waiver is separate" ] ],
 axisFuel: [ [ "EDGE Miles redemption", "", "1.00", "1 EDGE Mile = ₹1 per Axis IndianOil Premium terms; registered-pump earn eligibility still applies" ] ],
 idfcFuel: [ [ "IDFC FIRST Rewards redemption", "", "0.25", "1 Reward Point = ₹0.25; Happy Coins are separate" ] ],
 titanVoucher: [ [ "Titan / Tanishq brand voucher", "", "1.00", "Face value only when you can use the restricted voucher; not cash" ] ],
 phonepeRP: [ [ "Eligible PhonePe / statement redemption", "", "1.00", "Issuer states 1 Reward Point = ₹1; verify cash redemption and current catalogue terms" ] ],
 hdfcBB: [ [ "SmartBuy flights and hotels", "1:1", "1.0", "HDFC's published value" ], [ "KrisFlyer", "1:1", "1.6", "Reported as Biz Black's only transfer partner; check your SmartBuy account", "0.9" ] ],
 hdfc: [ [ "Finnair, then Qatar or BA Avios", "1:1", "2.0", "Qsuites and partner business class", "1.0" ], [ "KrisFlyer", "1:1", "1.8", "Singapore business class; NetBanking route", "0.9" ], [ "Apple products on SmartBuy", "1:1", "1.0", "Infinia; one Apple product a calendar quarter" ], [ "Tanishq vouchers on SmartBuy", "1:1", "1.0", "Infinia; up to 50,000 points a calendar quarter" ], [ "SmartBuy flights and hotels", "1:1", "1.0", "Up to 70% of a booking" ], [ "ALL Accor", "2:1", "1.0", "Fixed €40 per 2,000 Accor points" ], [ "Marriott Bonvoy", "2:1", "0.35", "Rarely worth it" ], [ "Vouchers and products on SmartBuy", "", "0.5", "" ], [ "Cashback", "", "0.3", "Avoid" ] ],
 hdfcRG: [ [ "ALL Accor", "2:1", "1.0", "" ], [ "KrisFlyer, Flying Blue or Finnair", "2:1", "0.9", "Two HDFC points make one mile", "0.5" ], [ "Regalia Gold catalogue", "", "0.65", "Gold-tier catalogue on SmartBuy" ], [ "SmartBuy flights and hotels", "", "0.5", "Up to 70% of a booking" ], [ "Vouchers and products on SmartBuy", "", "0.35", "" ], [ "Cashback", "", "0.2", "Avoid" ] ],
 hsbc: [ [ "Qatar Avios", "1:1", "2.0", "Qsuites can reach ₹3–5 a point", "1.0" ], [ "ALL Accor", "1:1", "2.0", "Fixed value, any Accor hotel" ], [ "KrisFlyer", "1:1", "1.8", "", "0.9" ], [ "Marriott Bonvoy", "1:1", "0.7", "" ], [ "Travel with Points in the HSBC app (flights, hotels)", "1:1", "1.0", "Can pay the whole booking" ], [ "Cash or vouchers", "", "0.25", "Avoid" ] ],
 icici: [ [ "Air India Maharaja Club", "1:1", "1.5", "EPM and Times Black", "1.0" ], [ "Flights, hotels and luxury brand vouchers on the catalogue", "1:1", "1.0", "Up to ₹1; Tanishq and Apple not confirmed" ], [ "iShop flights, hotels and vouchers", "1:1", "1.0", "" ], [ "Statement credit", "", "0.4", "Capped at 50,000 points a cycle" ] ],
 axisRP: [ [ "KrisFlyer, Air India or JAL", "5:4", "1.45", "Group A cap 2 lakh points a year", "0.72" ], [ "Accor, Qatar, BA, Finnair", "5:2", "0.8", "Half ratio since Sep 2026", "0.4" ], [ "Travel EDGE bookings, vouchers or cash", "", "0.2", "Transfers are where Magnus points earn" ] ],
 axisM: [ [ "KrisFlyer or Air India", "5:2", "0.72", "Group A cap 1 lakh points a year", "0.36" ], [ "Travel EDGE bookings, vouchers or cash", "", "0.2", "" ] ],
 axisEM: [ [ "KrisFlyer, JAL or Air India", "1:2", "3.6", "Group A cap 30,000 miles a year", "1.8" ], [ "ALL Accor", "2:1", "1.0", "Half ratio since Sep 2026" ], [ "Travel EDGE bookings", "", "1.0", "" ] ],
 axisOL: [ [ "KrisFlyer, Qatar or JAL", "1:4", "7.2", "Olympus earns 1 point per ₹100", "3.6" ], [ "Cash", "", "0.2", "Avoid" ] ],
 axisHZ: [ [ "Air India or KrisFlyer", "1:1", "1.5", "", "0.9" ], [ "Travel EDGE bookings", "", "1.0", "" ] ],
 amexPT: [ [ "Postcard Hotels vouchers", "", "0.5", "20,000 points for ₹10,000; advance booking, availability" ], [ "Taj vouchers", "", "0.4", "12,500 points for ₹5,000" ], [ "Air India vouchers", "", "0.3", "20,000 points for ₹6,000" ], [ "Airline partners", "2:1", "0.8", "Potential, business class" ] ],
 amexMRCC: [ [ "24 Karat Gold Collection: Taj", "", "0.58", "24,000 points for ₹14,000" ], [ "18 Karat Gold Collection: Taj", "", "0.5", "18,000 points for ₹9,000" ], [ "Qatar or BA Avios", "2:1", "0.8", "Potential, business class" ] ],
 amexPC: [ [ "Marriott Bonvoy", "1:1", "0.6", "Estimate" ], [ "Qatar or BA Avios", "2:1", "0.8", "Potential, business class" ] ],
 amex: [ [ "24 Karat Gold Collection: Taj", "", "0.58", "24,000 points for ₹14,000" ], [ "Marriott Bonvoy", "1:1", "0.7", "Wait for a 30% bonus" ], [ "Qatar or BA Avios", "2:1", "1.0", "", "0.5" ], [ "18 Karat Gold Collection: Taj", "", "0.5", "18,000 points for ₹9,000" ], [ "Statement credit", "", "0.3", "Avoid" ] ],
 icici_tb: [],
 avios: [ [ "Qatar or BA flights", "", "2.5", "Book 361 days out for Qsuites", "1.2" ] ],
 marriott: [ [ "Free night awards", "", "0.7", "Top up the 15,000-point certificate" ], [ "Airline transfer (60,000 to 25,000)", "3:1.25", "0.6", "" ] ],
 neu: [ [ "Tata brands (Tanishq, Croma, BigBasket)", "", "1.0", "" ] ],
 yes: [ [ "YES Rewardz flights and hotels", "", "0.25", "" ] ],
 idfc: [ [ "Flights and hotels in the IDFC app", "", "0.5", "Mayura only" ], [ "Catalogue or vouchers", "", "0.25", "₹99 + GST a redemption" ] ], idfcStd: [ [ "Travel, catalogue or vouchers in the IDFC app", "", "0.25", "₹99 + GST a redemption" ] ],
 au1: [ [ "Statement credit or travel (AU FAQ: ₹1 a point for Zenith+)", "", "1.00", "₹99 + GST a redemption" ], [ "Gift cards and vouchers", "", "0.2", "Avoid" ] ],
 bobRP: [ [ "Vouchers in the BOBCARD catalogue", "4:1", "0.25", "About ₹0.25 a point" ], [ "Statement credit", "", "under 0.25", "Lower than vouchers" ] ],
 auPts: [ [ "AU rewards catalogue", "", "0.25", "Estimate" ] ],
 rbl: [ [ "Flights and hotels on RBL Rewards", "", "0.25", "₹99 + GST per redemption day" ], [ "Other catalogue", "", "0.05", "Avoid" ] ],
 scapia: [ [ "Scapia app travel", "", "0.2", "" ] ],
 phonepeHdfcRP: [ [ "Statement credit", "", "1.00", "1 point = ₹1" ] ],
 bobRP: [ [ "BOBCARD rewards catalogue or statement", "", "0.25", "1 point = ₹0.25" ] ],
 scRP: [ [ "Statement or catalogue", "", "1.00", "1 point = ₹1" ] ],
 kotakAM: [ [ "Kotak Unbox travel", "", "1.00", "" ], [ "Air India (1:1)", "1:1", "1.2", "Best on Air India awards" ], [ "Vouchers", "", "0.50", "Avoid" ] ],
 etihad: [ [ "Etihad Guest award flights", "", "1.0", "Estimate" ] ],
 iocFP: [ [ "Free IndianOil fuel via XtraRewards", "", "0.96", "1 point = 96 paise" ], [ "Statement or catalogue", "", "0.20", "Avoid" ] ],
 hdfcFreedomCP: [ [ "Statement credit", "", "0.15", "Minimum 3,334 CashPoints; ₹50 fee" ], [ "Catalogue", "", "0.15", "₹99 + tax per redemption" ] ],
 hdfcBizCP: [ [ "Business catalogue", "", "0.30", "Up to ₹0.30" ], [ "SmartBuy flights and hotels", "", "0.25", "Up to 50% of a booking" ], [ "Statement credit", "", "0.20", "Minimum 2,500 CashPoints" ] ],
 sbiRP: [ [ "Statement credit or vouchers", "4:1", "0.25", "Statement credit capped at 60,000 points a month from April 2026" ] ],
 axisEdge: [ [ "EDGE Rewards catalogue or vouchers", "", "0.20", "₹99 fee per redemption" ] ],
 iciciStd: [ [ "ICICI Rewards catalogue or statement credit", "", "0.25", "Estimate; ICICI does not publish a value. ₹99 + GST per redemption" ] ],
 axisBP: [ [ "Accor ALL", "5:4", "1.6", "Accor's Axis partner page; €40 per 2,000 ALL points" ], [ "KrisFlyer, Air India or JAL", "5:4", "1.28", "Group A cap 3 lakh points a year", "0.6" ], [ "Travel EDGE", "", "0.2", "" ] ],
 axisPR: [ [ "Travel EDGE flights and hotels", "", "1.00", "₹1 a Mile" ], [ "Accor ALL", "1:5", "10", "Listed on Accor's Axis partner page; €40 per 2,000 ALL points; caps unpublished" ] ],
 indusRP: [ [ "Cash credit", "", "1.00", "Up to 30,000 points a month" ], [ "KrisFlyer", "2:1", "0.8", "Up to 10,000 points a month; worth less than cash" ] ],
 mmtCash: [ [ "MakeMyTrip bookings", "", "1.00", "Only on MakeMyTrip; cannot be cashed out" ] ],
 irctcSbiRP: [ [ "IRCTC train tickets", "", "1.00", "Only on IRCTC bookings" ], [ "Statement credit", "4:1", "0.25", "Avoid" ] ]
}, PROGRAMS = [ {
 id: "accor",
 name: "ALL Accor",
 unit: "points",
 v: 2,
 how: "2,000 points take €40 off any Accor stay; move to Iberia 1:1 for Avios when a premium seat is confirmed"
}, {
 id: "marriott",
 name: "Marriott Bonvoy",
 unit: "points",
 v: .6,
 vb: .8,
 how: "Free nights at ₹0.6–1.5 a point; book 5 award nights and the 5th is free, no status needed; ITC hotels via Marriott often price well" }, {
 id: "airindia",
 name: "Air India Maharaja Club",
 unit: "points",
 v: 1,
 vb: 1.3,
 how: "Domestic awards from 1,500 points; business to Europe or USA 25–45% cheaper since April 2026"
}, {
 id: "krisflyer",
 name: "Singapore KrisFlyer",
 unit: "miles",
 v: 1,
 vb: 1.6,
 how: "Business to Singapore 45,000 miles one-way from Delhi or Mumbai; a return Saver adds a free Singapore stopover of up to 30 days; watch Spontaneous Escapes" }, {
 id: "avios",
 name: "Avios (Qatar, BA, Iberia, Finnair)",
 unit: "Avios",
 v: 1,
 vb: 1.8,
 how: "Qsuites India–Europe about 80,000 one-way; move Finnair Avios out within 18 months"
}, {
 id: "itc",
 name: "Club ITC",
 unit: "points",
 v: .7,
 how: "ITC stays and dining; 5,000 a quarter to Marriott at 2:3"
}, {
 id: "ihg",
 name: "IHG One Rewards",
 unit: "points",
 v: .4,
 vb: .5,
 how: "Award nights; fourth night free"
} ], TRAVEL_SITES = [ "mmt", "goibibo", "cleartrip", "yatra", "easemytrip", "ixigo", "agoda", "bookingcom" ], MERCHANTS = [ [ "mmt", "MakeMyTrip", [ "make my trip", "mmt" ], "hotels" ], [ "goibibo", "Goibibo", [], "hotels" ], [ "cleartrip", "Cleartrip", [], "flights" ], [ "yatra", "Yatra", [], "flights" ], [ "easemytrip", "EaseMyTrip", [ "ease my trip" ], "flights" ], [ "ixigo", "ixigo", [], "flights" ], [ "agoda", "Agoda", [], "hotels" ], [ "bookingcom", "Booking.com", [ "booking com", "booking" ], "hotels" ], [ "indigo", "IndiGo", [ "6e", "indigo airlines" ], "flights" ], [ "airindia", "Air India", [ "air india airline" ], "flights" ], [ "airindiaexpress", "Air India Express", [ "ai express" ], "flights" ], [ "akasa", "Akasa Air", [ "akasa" ], "flights" ], [ "spicejet", "SpiceJet", [], "flights" ], [ "emirates", "Emirates", [], "flights" ], [ "qatarairways", "Qatar Airways", [ "qatar" ], "flights" ], [ "singaporeair", "Singapore Airlines", [ "sia", "singapore airlines" ], "flights" ], [ "britishairways", "British Airways", [ "ba" ], "flights" ], [ "irctc", "IRCTC train tickets", [ "indian railways", "train ticket", "railways" ], "rail" ], [ "marriott", "Marriott hotel (JW, Westin, Sheraton, W, Courtyard and others)", [ "jw marriott", "westin", "sheraton", "courtyard", "st regis", "ritz carlton", "fairfield", "four points", "renaissance", "le meridien", "aloft", "w hotel" ], "hotels" ], [ "taj", "Taj, Vivanta or Ginger (IHCL)", [ "ihcl", "vivanta", "ginger", "seleqtions" ], "hotels" ], [ "itc", "ITC Hotels", [ "itc hotel", "welcomhotel", "fortune hotel" ], "hotels" ], [ "accor", "Accor hotel (Novotel, Pullman, Ibis, Sofitel and others)", [ "novotel", "pullman", "ibis", "sofitel", "fairmont", "mercure", "raffles" ], "hotels" ], [ "hyatt", "Hyatt", [ "grand hyatt", "park hyatt", "andaz" ], "hotels" ], [ "hilton", "Hilton", [ "conrad", "doubletree", "hampton" ], "hotels" ], [ "ihg", "IHG hotel (Holiday Inn, InterContinental, Crowne Plaza)", [ "holiday inn", "intercontinental", "crowne plaza" ], "hotels" ], [ "oberoi", "Oberoi or Trident", [ "trident" ], "hotels" ], [ "radisson", "Radisson", [], "hotels" ], [ "lemontree", "Lemon Tree", [ "lemon tree" ], "hotels" ], [ "oyo", "OYO", [], "hotels" ], [ "airbnb", "Airbnb", [], "hotels" ], [ "amazon", "Amazon", [ "amazon.in", "amazon india" ], "amazon" ], [ "flipkart", "Flipkart", [], "flipkart" ], [ "myntra", "Myntra", [], "flipkart" ], [ "ajio", "AJIO", [], "online" ], [ "nykaa", "Nykaa", [], "online" ], [ "tatacliq", "Tata CLiQ", [ "tata cliq", "cliq" ], "online" ], [ "meesho", "Meesho", [], "online" ], [ "mands", "Marks & Spencer", [ "m&s", "marks and spencer", "marks spencer" ], "online" ], [ "firstcry", "FirstCry", [ "first cry" ], "online" ], [ "lenskart", "Lenskart", [], "online" ], [ "bookmyshow", "BookMyShow", [ "bms", "book my show" ], "online" ], [ "igp", "IGP", [ "indian gifts portal" ], "online" ], [ "croma", "Croma", [], "electronics" ], [ "reliancedigital", "Reliance Digital", [], "electronics" ], [ "vijaysales", "Vijay Sales", [ "vijay sales" ], "electronics" ], [ "apple", "Apple Store", [ "apple", "iphone" ], "electronics" ], [ "samsung", "Samsung eStore or Shop app", [ "samsung shop", "samsung store online" ], "samsung" ], [ "tanishq", "Tanishq", [], "jewel", {
 jBrand: "tanishq"
} ], [ "caratlane", "CaratLane", [ "carat lane" ], "jewel", {
 jBrand: "mia"
} ], [ "mia", "Mia by Tanishq", [ "mia" ], "jewel", {
 jBrand: "mia"
} ], [ "zoya", "Zoya", [], "jewel", {
 jBrand: "mia"
} ], [ "kalyan", "Kalyan Jewellers", [ "kalyan" ], "jewel", {
 jBrand: "other"
} ], [ "malabar", "Malabar Gold", [ "malabar" ], "jewel", {
 jBrand: "other"
} ], [ "joyalukkas", "Joyalukkas", [], "jewel", {
 jBrand: "other"
} ], [ "swiggy", "Swiggy food delivery", [ "swiggy food" ], "swiggy" ], [ "instamart", "Swiggy Instamart", [ "instamart" ], "swiggy" ], [ "dineout", "Swiggy Dineout", [ "dineout" ], "swiggy" ], [ "zomato", "Zomato food delivery", [ "zomato food" ], "zomato" ], [ "blinkit", "Blinkit", [ "grofers" ], "zomato" ], [ "zepto", "Zepto", [], "zomato" ], [ "dominos", "Domino's", [ "dominos pizza", "domino" ], "dining" ], [ "mcdonalds", "McDonald's", [ "mcd", "mcdonald" ], "dining" ], [ "starbucks", "Starbucks", [], "dining" ], [ "cardealer", "Car dealer (Maruti, Tata, Mahindra, Hyundai and others)", [ "car showroom", "maruti", "nexa", "arena", "tata motors", "mahindra", "hyundai", "kia", "toyota", "honda cars", "skoda", "mg motor", "car purchase" ], "car" ], [ "restaurant", "A restaurant (dine-in)", [ "cafe", "bar", "pub" ], "dining" ], [ "eazydiner", "EazyDiner PayEazy restaurant", [ "payeazy", "eazy diner" ], "dining" ], [ "district", "Restaurant bill paid in District (Zomato)", [ "district app", "zomato district" ], "dining" ], [ "bigbasket", "BigBasket", [ "big basket", "bb" ], "grocery" ], [ "dmart", "DMart", [ "d mart", "avenue supermarts" ], "grocery" ], [ "reliancesmart", "Reliance Smart or Smart Bazaar", [ "smart bazaar", "reliance fresh", "reliance smart point" ], "grocery" ], [ "jiomart", "JioMart", [ "jio mart" ], "grocery" ], [ "naturesbasket", "Nature's Basket", [ "natures basket" ], "grocery" ], [ "spencers", "Spencer's", [ "spencers" ], "grocery" ], [ "moreretail", "More supermarket", [ "more supermarket", "more megastore" ], "grocery" ], [ "metro", "Metro Cash & Carry", [ "metro cash and carry" ], "grocery" ], [ "reliancemarket", "Reliance Market (cash and carry)", [], "grocery" ], [ "walmart", "Walmart Best Price", [ "best price" ], "grocery" ], [ "airtel", "Airtel mobile, broadband or DTH", [ "airtel postpaid", "airtel prepaid", "airtel xstream", "airtel dth" ], "telecom" ], [ "jio", "Jio mobile or JioFiber", [ "jiofiber", "reliance jio" ], "telecom" ], [ "vi", "Vi (Vodafone Idea)", [ "vodafone", "idea" ], "telecom" ], [ "bsnl", "BSNL", [], "telecom" ], [ "tataplay", "Tata Play DTH", [ "tata sky", "tataplay" ], "telecom" ], [ "electricity", "Electricity bill", [ "adani electricity", "tata power", "bescom", "msedcl", "best electricity", "torrent power", "bses" ], "utilities" ], [ "gasbill", "Piped gas bill", [ "mahanagar gas", "igl", "mgl" ], "utilities" ], [ "waterbill", "Water bill", [], "utilities" ], [ "insurance", "Insurance premium", [ "lic", "hdfc life", "icici lombard", "star health", "policy premium" ], "insurance" ], [ "rentpay", "Rent through a rent platform", [ "cred rent", "nobroker", "housing rent", "rent payment" ], "rent" ], [ "schoolfees", "School or college fees", [ "tuition", "fees", "university" ], "education" ], [ "incometax", "Income tax or GST payment", [ "tax", "gst", "advance tax" ], "govt" ], [ "indianoil", "IndianOil petrol pump", [ "iocl", "indian oil" ], "fuel", {
 pump: "iocl"
} ], [ "bpcl", "Bharat Petroleum pump", [ "bharat petroleum", "bpcl" ], "fuel", {
 pump: "bpcl"
} ], [ "hpcl", "HP petrol pump", [ "hindustan petroleum", "hp petrol", "hpcl" ], "fuel", {
 pump: "hpcl"
} ], [ "shell", "Shell petrol pump", [], "fuel", {
 pump: "unknown"
} ], [ "nayara", "Nayara petrol pump", [ "essar" ], "fuel", {
 pump: "unknown"
} ], [ "petrolpump", "Any petrol pump", [ "petrol", "diesel", "fuel", "petrol pump", "fuel station", "cng" ], "fuel", {
 pump: "unknown"
} ], [ "amazonpay", "Amazon Pay balance or gift card", [ "amazon pay", "amazon pay balance", "amazon pay gift card", "amazon pay voucher" ], "amazon" ], [ "nps", "NPS contribution", [ "nps", "national pension", "national pension system" ], "govt" ], [ "upishop", "UPI payment at a shop", [ "upi", "scan and pay", "qr payment" ], "upi" ], [ "challan", "Traffic challan or government fee", [ "challan", "e challan", "echallan", "traffic fine", "government", "govt", "government fee" ], "govt" ], [ "uber", "Uber", [], "transport" ], [ "ola", "Ola", [], "transport" ], [ "rapido", "Rapido", [], "transport" ], [ "apollo247", "Apollo 24|7 app", [ "apollo 247", "apollo24x7" ], "medical" ], [ "apollopharmacy", "Apollo Pharmacy store", [ "apollo pharmacy" ], "medical" ], [ "netmeds", "Netmeds", [], "medical" ], [ "tata1mg", "Tata 1mg", [ "1mg" ], "medical" ], [ "pharmeasy", "PharmEasy", [], "medical" ], [ "hospital", "Hospital or clinic", [ "doctor", "clinic" ], "medical" ], [ "pharmacy", "Pharmacy or chemist", [ "chemist", "medical store", "medicines", "medicine" ], "medical" ], [ "netflix", "Netflix", [], "subscriptions" ], [ "spotify", "Spotify", [], "subscriptions" ], [ "youtube", "YouTube Premium", [ "youtube premium" ], "subscriptions" ], [ "hotstar", "JioHotstar", [ "hotstar", "disney hotstar" ], "subscriptions" ] ];

MERCHANTS.push([ "hm", "H&M", [ "h and m", "handm" ], "offline" ], [ "zara", "Zara", [], "offline" ], [ "uniqlo", "Uniqlo", [], "offline" ], [ "nike", "Nike", [], "offline" ], [ "adidas", "Adidas", [], "offline" ], [ "puma", "Puma", [], "offline" ], [ "levis", "Levi's", [ "levis", "levi" ], "offline" ], [ "biba", "Biba", [], "offline" ], [ "trends", "Reliance Trends", [ "trends" ], "offline" ], [ "westside", "Westside", [], "offline" ], [ "pantaloons", "Pantaloons", [], "offline" ], [ "lifestyle", "Lifestyle stores", [ "lifestyle" ], "offline" ], [ "shoppersstop", "Shoppers Stop", [ "shoppers stop" ], "offline" ], [ "maxfashion", "Max Fashion", [ "max" ], "offline" ], [ "decathlon", "Decathlon", [], "offline" ], [ "bata", "Bata", [], "offline" ], [ "ikea", "IKEA", [], "offline" ], [ "pepperfry", "Pepperfry", [], "online" ], [ "urbanladder", "Urban Ladder", [ "urban ladder" ], "online" ], [ "amazonfresh", "Amazon Fresh", [ "amazon fresh" ], "amazon" ], [ "kfc", "KFC", [], "dining" ], [ "pizzahut", "Pizza Hut", [ "pizza hut" ], "dining" ], [ "burgerking", "Burger King", [ "burger king" ], "dining" ], [ "subway", "Subway", [], "dining" ], [ "costa", "Costa Coffee", [ "costa" ], "dining" ], [ "barbequenation", "Barbeque Nation", [ "bbq nation", "barbeque nation" ], "dining" ], [ "haldirams", "Haldiram's", [ "haldiram" ], "dining" ], [ "eatsure", "EatSure", [ "eat sure" ], "online" ], [ "pvr", "PVR INOX", [ "pvr", "inox", "pvr inox" ], "online" ], [ "cinepolis", "Cinépolis", [ "cinepolis" ], "online" ], [ "ticketnew", "TicketNew", [ "ticket new" ], "online" ], [ "sonyliv", "SonyLIV", [ "sony liv" ], "subscriptions" ], [ "zee5", "ZEE5", [ "zee 5" ], "subscriptions" ], [ "cultfit", "Cult.fit", [ "cult", "cultfit", "cure fit" ], "online" ], [ "redbus", "redBus", [ "red bus" ], "transport" ], [ "abhibus", "AbhiBus", [ "abhi bus" ], "transport" ], [ "klook", "Klook", [], "online" ], [ "mumbaimetro", "Mumbai Metro", [ "metro card", "mumbai one" ], "transport" ], [ "lufthansa", "Lufthansa", [], "flights" ], [ "etihad", "Etihad Airways", [ "etihad" ], "flights" ], [ "cathay", "Cathay Pacific", [ "cathay" ], "flights" ], [ "turkish", "Turkish Airlines", [ "turkish" ], "flights" ], [ "thai", "Thai Airways", [ "thai airways" ], "flights" ], [ "treebo", "Treebo", [], "hotels" ], [ "fabhotels", "FabHotels", [ "fab hotels" ], "hotels" ], [ "actfibernet", "ACT Fibernet", [ "act broadband" ], "telecom" ], [ "excitel", "Excitel", [], "telecom" ], [ "lpg", "LPG cylinder (Indane, Bharatgas, HP Gas)", [ "indane", "bharatgas", "hp gas", "gas cylinder" ], "utilities" ], [ "passport", "Passport Seva fees", [ "passport" ], "govt" ], [ "vfs", "VFS Global visa fees", [ "vfs", "visa fees" ], "govt" ], [ "stampduty", "Stamp duty and property registration", [ "stamp duty", "property registration" ], "govt" ], [ "apollohospital", "Apollo Hospitals", [ "apollo hospital" ], "medical" ], [ "fortis", "Fortis Hospital", [ "fortis" ], "medical" ], [ "manipal", "Manipal Hospitals", [ "manipal" ], "medical" ], [ "narayana", "Narayana Health", [ "narayana" ], "medical" ], [ "lalpath", "Dr Lal PathLabs", [ "lal path labs", "lal pathlabs" ], "medical" ], [ "metropolis", "Metropolis Labs", [ "metropolis" ], "medical" ], [ "practo", "Practo", [], "medical" ], [ "aakash", "Aakash Institute", [ "aakash" ], "education" ], [ "senco", "Senco Gold", [ "senco" ], "jewel", {
 jBrand: "other"
} ], [ "png", "PNG Jewellers", [ "p n gadgil", "png" ], "jewel", {
 jBrand: "other"
} ], [ "bhima", "Bhima Jewellers", [ "bhima" ], "jewel", {
 jBrand: "other"
} ]);

const MER_GROUPS = [ [ "all", "All" ], [ "shop", "Shopping" ], [ "groc", "Groceries" ], [ "food", "Food" ], [ "fash", "Fashion" ], [ "fly", "Flights" ], [ "stay", "Hotels" ], [ "travel", "Travel and cabs" ], [ "fun", "Entertainment" ], [ "bills", "Bills" ], [ "gov", "Government and tax" ], [ "health", "Health and education" ], [ "jewel", "Jewellery" ], [ "fuel", "Fuel" ] ], MER_GROUP = (() => {
 const e = {
  flights: "fly",
  hotels: "stay",
  rail: "travel",
  transport: "travel",
  amazon: "shop",
  flipkart: "shop",
  online: "shop",
  electronics: "shop",
  samsung: "shop",
  offline: "shop",
  car: "shop",
  jewel: "jewel",
  swiggy: "food",
  zomato: "food",
  dining: "food",
  grocery: "groc",
  telecom: "bills",
  utilities: "bills",
  insurance: "bills",
  rent: "bills",
  education: "health",
  medical: "health",
  govt: "gov",
  fuel: "fuel",
  subscriptions: "fun"
 }, a = {};
 return MERCHANTS.forEach((n => {
  a[n[0]] = e[n[3]] || "shop";
 })), TRAVEL_SITES.forEach((e => {
  a[e] = "travel";
 })), [ "myntra", "ajio", "hm", "zara", "uniqlo", "nike", "adidas", "puma", "levis", "biba", "trends", "westside", "pantaloons", "lifestyle", "shoppersstop", "maxfashion", "bata", "mands" ].forEach((e => {
  a[e] = "fash";
 })), [ "instamart", "zepto", "blinkit", "amazonfresh" ].forEach((e => {
  a[e] = "groc";
 })), [ "bookmyshow", "pvr", "cinepolis", "ticketnew", "district", "cultfit", "klook" ].forEach((e => {
  a[e] = "fun";
 })), [ "lenskart", "tata1mg", "netmeds", "pharmeasy", "apollo247" ].forEach((e => {
  a[e] = "health";
 })), [ "irctc", "uber", "ola", "rapido" ].forEach((e => {
  a[e] = "travel";
 })), a;
})(), MER_POPULAR = {
 all: [ "amazon", "flipkart", "swiggy", "zomato", "blinkit", "bigbasket", "myntra", "uber", "bookmyshow", "airtel", "mmt", "airindia" ],
 shop: [ "amazon", "flipkart", "croma", "tatacliq", "nykaa", "reliancedigital", "apple", "ikea" ],
 groc: [ "bigbasket", "blinkit", "zepto", "instamart", "dmart", "jiomart", "amazonfresh", "reliancesmart" ],
 food: [ "swiggy", "zomato", "mcdonalds", "kfc", "dominos", "starbucks", "pizzahut", "barbequenation" ],
 fash: [ "myntra", "ajio", "hm", "zara", "nike", "puma", "westside", "levis" ],
 fly: [ "airindia", "indigo", "akasa", "airindiaexpress", "emirates", "qatarairways", "singaporeair", "lufthansa" ],
 stay: [ "taj", "marriott", "itc", "accor", "hyatt", "oberoi", "radisson", "ihg" ],
 travel: [ "mmt", "cleartrip", "irctc", "uber", "ola", "redbus", "easemytrip", "rapido" ],
 fun: [ "bookmyshow", "pvr", "district", "cinepolis", "netflix", "hotstar", "spotify", "cultfit" ],
 bills: [ "airtel", "jio", "electricity", "tataplay", "insurance", "lpg", "actfibernet", "vi" ],
 gov: [ "incometax", "passport", "vfs", "stampduty" ],
 health: [ "apollohospital", "lalpath", "lenskart", "fortis", "apollo247", "tata1mg", "schoolfees", "practo" ],
 jewel: [ "tanishq", "caratlane", "kalyan", "malabar", "joyalukkas", "senco", "png", "bhima" ],
 fuel: [ "indianoil", "hpcl", "bpcl", "shell", "nayara" ]
}, VPLAT = {
 sb: {
  name: "HDFC SmartBuy",
  short: "SmartBuy",
  url: "https://offers.smartbuy.hdfcbank.com/",
  re: /SmartBuy/,
  how: "Buy the brand voucher on SmartBuy with your HDFC card, then pay the merchant with the voucher.",
  cap: "Voucher bonus is capped at 3,000 points a month on Infinia, Diners Black and Regalia Gold, and 1,000 on most other HDFC cards (from 1 Jul 2026); after that vouchers earn base points."
 },
 is: {
  name: "ICICI iShop",
  short: "iShop",
  url: "https://www.icici.bank.in/ishop",
  re: /iShop/,
  how: "Buy the voucher on iShop with your ICICI card, then pay the merchant with it.",
  cap: "Monthly limits: Amazon ₹12,000, Flipkart ₹12,000, Tata CLiQ ₹30,000, Croma ₹1 lakh, BigBasket and Blinkit ₹2,000. Amazon, Flipkart and Swiggy vouchers paid by card carry a 2.5% fee (none through NetBanking)."
 },
 sw: {
  name: "Amex ShopWise",
  short: "ShopWise",
  url: "https://www.americanexpress.com/in/",
  re: /ShopWise/,
  how: "Buy the voucher on ShopWise with your Amex card, then pay the merchant with it.",
  cap: "For existing Amex cardholders; Amex has paused new applications."
 },
 gy: {
  name: "GyFTR",
  short: "GyFTR",
  url: "https://www.gyftr.com/",
  re: null,
  how: "Buy the voucher at a discount on GyFTR with any card, then pay the merchant with it. You earn the discount plus your card's normal points on what you pay.",
  cap: "Discounts change daily; check the price at checkout."
 }
}, VOUCHER_AT = {
 amazon: {
  sb: 1,
  is: 1,
  sw: 1
 },
 flipkart: {
  sb: 1,
  is: 1,
  sw: 1
 },
 myntra: {
  sb: 1,
  gy: 2
 },
 swiggy: {
  sb: 1,
  is: 1,
  sw: 1
 },
 instamart: {
  sb: 1
 },
 zomato: {
  sb: 1,
  sw: 1,
  gy: 1
 },
 blinkit: {
  sb: 1,
  is: 1
 },
 zepto: {
  sb: 1,
  gy: 4
 },
 bigbasket: {
  sb: 1,
  is: 1,
  gy: 3
 },
 tatacliq: {
  is: 1
 },
 croma: {
  is: 1,
  sb: "check",
  gy: 2
 },
 jiomart: {
  gy: 4
 },
 ajio: {
  sb: "check",
  gy: 5
 },
 westside: {
  sb: "check",
  gy: 2
 },
 hotstar: {
  gy: 7
 },
 sonyliv: {
  gy: 35
 },
 zee5: {
  gy: 23
 },
 eatsure: {
  gy: 12
 },
 barbequenation: {
  sb: "check",
  gy: 5
 },
 mmt: {
  sb: "check",
  gy: 6.5
 },
 cleartrip: {
  sb: "check",
  gy: 6.5
 },
 klook: {
  gy: 8
 },
 nykaa: {
  sb: "check",
  gy: 6.5
 },
 decathlon: {
  sb: "check",
  gy: 4
 },
 reliancedigital: {
  sb: "check"
 },
 pvr: {
  sb: "check"
 },
 bookmyshow: {
  sb: "check"
 },
 uber: {
  sb: "check"
 },
 lifestyle: {
  sb: "check"
 },
 pantaloons: {
  sb: "check"
 },
 shoppersstop: {
  sb: "check"
 },
 hm: {
  sb: "check"
 },
 levis: {
  sb: "check"
 },
 puma: {
  sb: "check"
 },
 nike: {
  sb: "check"
 },
 adidas: {
  sb: "check"
 },
 starbucks: {
  sb: "check"
 },
 dominos: {
  sb: "check"
 },
 kfc: {
  sb: "check"
 },
 pizzahut: {
  sb: "check"
 },
 burgerking: {
  sb: "check"
 },
 lenskart: {
  sb: "check"
 },
 taj: {
  sb: "check"
 },
 apollopharmacy: {
  sb: "check"
 }
};

MERCHANTS.push([ "allensolly", "Allen Solly", [], "offline" ], [ "vanheusen", "Van Heusen", [], "offline" ], [ "louisphilippe", "Louis Philippe", [], "offline" ], [ "peterengland", "Peter England", [], "offline" ], [ "parkavenue", "Park Avenue", [], "offline" ], [ "raymond", "The Raymond Shop", [ "raymond" ], "offline" ], [ "colorplus", "ColorPlus", [ "color plus" ], "offline" ], [ "fabindia", "Fabindia", [ "fab india" ], "offline" ], [ "manyavar", "Manyavar", [], "offline" ], [ "wforwoman", "W for Woman", [ "w woman" ], "offline" ], [ "libas", "Libas", [], "offline" ], [ "jockey", "Jockey", [], "offline" ], [ "americaneagle", "American Eagle", [], "offline" ], [ "mango", "Mango", [], "offline" ], [ "superdry", "Superdry", [], "offline" ], [ "skechers", "Skechers", [], "offline" ], [ "woodland", "Woodland", [], "offline" ], [ "wildcraft", "Wildcraft", [], "offline" ], [ "campus", "Campus shoes", [ "campus" ], "offline" ], [ "relaxo", "Relaxo", [], "offline" ], [ "liberty", "Liberty shoes", [ "liberty" ], "offline" ], [ "hushpuppies", "Hush Puppies", [], "offline" ], [ "snitch", "Snitch", [], "online" ], [ "rarerabbit", "Rare Rabbit", [], "offline" ], [ "beyoung", "Beyoung", [], "online" ], [ "vmart", "V-Mart", [ "v mart" ], "offline" ], [ "stylebaazar", "Style Baazar", [], "offline" ], [ "fastrack", "Fastrack", [], "offline" ], [ "titan", "Titan watches", [ "titan" ], "offline" ], [ "helios", "Helios watch store", [ "helios" ], "offline" ], [ "rayban", "Ray-Ban", [ "ray ban" ], "offline" ], [ "titaneyeplus", "Titan Eye+", [ "titan eye plus" ], "offline" ], [ "samsonite", "Samsonite", [], "offline" ], [ "americantourister", "American Tourister", [], "offline" ], [ "hidesign", "Hidesign", [], "offline" ], [ "charleskeith", "Charles & Keith", [ "charles and keith" ], "offline" ], [ "aldo", "Aldo", [], "offline" ], [ "stevemadden", "Steve Madden", [], "offline" ], [ "coach", "Coach", [], "offline" ], [ "michaelkors", "Michael Kors", [], "offline" ], [ "hugoboss", "Hugo Boss", [], "offline" ], [ "tumi", "Tumi", [], "offline" ], [ "victoriassecret", "Victoria's Secret", [ "victorias secret" ], "offline" ], [ "birkenstock", "Birkenstock", [], "offline" ], [ "kalki", "Kalki Fashion", [ "kalki" ], "offline" ], [ "bathbody", "Bath & Body Works", [ "bath and body works" ], "offline" ], [ "mac", "M·A·C cosmetics", [ "mac cosmetics", "mac" ], "offline" ], [ "bobbibrown", "Bobbi Brown", [], "offline" ], [ "inglot", "Inglot", [], "offline" ], [ "kama", "Kama Ayurveda", [], "offline" ], [ "healthglow", "Health & Glow", [ "health and glow" ], "offline" ], [ "foxtale", "Foxtale", [], "online" ], [ "himalaya", "Himalaya Wellness", [ "himalaya" ], "offline" ], [ "organicindia", "Organic India", [], "online" ], [ "bodyshop", "The Body Shop", [ "body shop" ], "offline" ], [ "lakmesalon", "Lakmé Salon", [ "lakme salon", "lakme" ], "offline" ], [ "homecentre", "Home Centre", [ "home center" ], "offline" ], [ "wakefit", "Wakefit", [], "online" ], [ "duroflex", "Duroflex", [], "offline" ], [ "prestige", "Prestige kitchen", [ "prestige" ], "offline" ], [ "wonderchef", "Wonderchef", [], "online" ], [ "cello", "Cello", [], "online" ], [ "philips", "Philips", [], "online" ], [ "nestasia", "Nestasia", [], "online" ], [ "chumbak", "Chumbak", [], "offline" ], [ "dailyobjects", "DailyObjects", [ "daily objects" ], "online" ], [ "fnp", "Ferns N Petals", [ "fnp", "ferns and petals" ], "online" ], [ "archies", "Archies", [], "offline" ], [ "floweraura", "Flower Aura", [], "online" ], [ "hamleys", "Hamleys", [], "offline" ], [ "mothercare", "Mothercare", [], "offline" ], [ "crossword", "Crossword bookstore", [ "crossword" ], "offline" ], [ "lego", "LEGO store", [ "lego" ], "offline" ], [ "boat", "boAt", [ "boat audio" ], "online" ], [ "noise", "Noise", [], "online" ], [ "skullcandy", "Skullcandy", [], "online" ], [ "absolutebbq", "Absolute Barbecues", [ "abs", "absolute barbeque" ], "dining" ], [ "mainlandchina", "Mainland China", [], "dining" ], [ "ohcalcutta", "Oh! Calcutta", [ "oh calcutta" ], "dining" ], [ "baskin", "Baskin Robbins", [], "dining" ], [ "ccd", "Café Coffee Day", [ "ccd", "cafe coffee day" ], "dining" ], [ "timhortons", "Tim Hortons", [], "dining" ], [ "wowmomo", "Wow! Momo", [ "wow momo" ], "dining" ], [ "behrouz", "Behrouz Biryani", [], "online" ], [ "faasos", "Faasos", [], "online" ], [ "tgif", "TGI Fridays", [ "tgif" ], "dining" ], [ "bikanervala", "Bikanervala", [], "dining" ], [ "farzi", "Farzi Café", [ "farzi cafe" ], "dining" ], [ "milkbasket", "Milkbasket", [], "grocery" ], [ "ratnadeep", "Ratnadeep supermarket", [ "ratnadeep" ], "grocery" ], [ "zoomcar", "Zoomcar", [], "transport" ], [ "cordelia", "Cordelia Cruises", [ "cordelia" ], "online" ], [ "sterling", "Sterling Holidays", [], "hotels" ], [ "lohono", "Lohono Stays", [], "hotels" ], [ "timezone", "Timezone (gaming)", [ "timezone" ], "offline" ], [ "gaana", "Gaana", [], "subscriptions" ], [ "hoichoi", "Hoichoi", [], "subscriptions" ], [ "lionsgate", "Lionsgate Play", [], "subscriptions" ], [ "shemaroo", "ShemarooMe", [ "shemaroo" ], "subscriptions" ], [ "amazonprime", "Amazon Prime membership", [ "prime membership" ], "subscriptions" ], [ "apollodiag", "Apollo Diagnostics", [], "medical" ], [ "healthians", "Healthians", [], "medical" ], [ "mediwheel", "Mediwheel health checks", [ "mediwheel" ], "medical" ], [ "fitpass", "FITPASS", [ "fit pass" ], "online" ]), 
MER_GROUPS.splice(5, 0, [ "beauty", "Beauty" ], [ "home", "Home and gifts" ]), [ "allensolly", "vanheusen", "louisphilippe", "peterengland", "parkavenue", "raymond", "colorplus", "fabindia", "manyavar", "wforwoman", "libas", "jockey", "americaneagle", "mango", "superdry", "skechers", "woodland", "wildcraft", "campus", "relaxo", "liberty", "hushpuppies", "snitch", "rarerabbit", "beyoung", "vmart", "stylebaazar", "fastrack", "titan", "helios", "rayban", "titaneyeplus", "samsonite", "americantourister", "hidesign", "charleskeith", "aldo", "stevemadden", "coach", "michaelkors", "hugoboss", "tumi", "victoriassecret", "birkenstock", "kalki", "decathlon" ].forEach((e => {
 MER_GROUP[e] = "fash";
})), [ "bathbody", "mac", "bobbibrown", "inglot", "kama", "healthglow", "foxtale", "himalaya", "organicindia", "bodyshop", "lakmesalon", "nykaa" ].forEach((e => {
 MER_GROUP[e] = "beauty";
})), [ "homecentre", "wakefit", "duroflex", "prestige", "wonderchef", "cello", "philips", "nestasia", "chumbak", "dailyobjects", "fnp", "archies", "floweraura", "hamleys", "mothercare", "crossword", "lego", "ikea", "pepperfry", "urbanladder", "igp", "firstcry" ].forEach((e => {
 MER_GROUP[e] = "home";
})), [ "absolutebbq", "mainlandchina", "ohcalcutta", "baskin", "ccd", "timhortons", "wowmomo", "behrouz", "faasos", "tgif", "bikanervala", "farzi" ].forEach((e => {
 MER_GROUP[e] = "food";
})), [ "milkbasket", "ratnadeep" ].forEach((e => {
 MER_GROUP[e] = "groc";
})), [ "boat", "noise", "skullcandy" ].forEach((e => {
 MER_GROUP[e] = "shop";
})), [ "zoomcar", "cordelia" ].forEach((e => {
 MER_GROUP[e] = "travel";
})), [ "sterling", "lohono" ].forEach((e => {
 MER_GROUP[e] = "stay";
})), [ "timezone", "gaana", "hoichoi", "lionsgate", "shemaroo", "amazonprime" ].forEach((e => {
 MER_GROUP[e] = "fun";
})), [ "apollodiag", "healthians", "mediwheel", "fitpass" ].forEach((e => {
 MER_GROUP[e] = "health";
})), MER_POPULAR.beauty = [ "nykaa", "healthglow", "bathbody", "mac", "bodyshop", "lakmesalon", "kama", "foxtale" ], 
MER_POPULAR.home = [ "ikea", "homecentre", "pepperfry", "wakefit", "urbanladder", "fnp", "igp", "hamleys" ], 
MER_POPULAR.fash = [ "myntra", "ajio", "westside", "pantaloons", "shoppersstop", "lifestyle", "levis", "puma" ], 
MER_POPULAR.food = [ "swiggy", "zomato", "dominos", "mcdonalds", "kfc", "starbucks", "pizzahut", "barbequenation" ], 
VPLAT.sb = {
 name: "HDFC SmartBuy vouchers",
 short: "SmartBuy",
 url: "https://www.gyftr.com/instantvouchers",
 re: /SmartBuy/,
 how: "Buy the brand voucher in SmartBuy's voucher store with your HDFC card, then pay the merchant with the voucher.",
 cap: "Accelerated voucher points stop at 3,000 a month on Infinia, Diners Black and Regalia Gold and 1,000 on most other HDFC cards; after that vouchers earn base points."
}, VPLAT.is = {
 name: "ICICI iShop",
 short: "iShop",
 url: "https://www.ishoprewards.com/",
 re: /iShop/,
 how: "Buy the voucher on iShop. Paying with an ICICI card earns up to 6X points; paying by ICICI NetBanking earns iCash instead.",
 cap: "Monthly limits include Amazon ₹12,000, Flipkart ₹12,000, Tata CLiQ ₹30,000, Croma ₹1 lakh, BigBasket and Blinkit ₹2,000. Amazon, Flipkart and Swiggy vouchers paid by card carry a 2.5% fee."
}, VPLAT.sw = {
 name: "Amex ShopWise",
 short: "ShopWise",
 url: "https://www.americanexpress.com/in/",
 re: /ShopWise/,
 how: "Buy the voucher on ShopWise from the Amex app, then pay the merchant with it.",
 cap: "5X Membership Rewards on 200+ brands; a 1.5% + GST fee on some vouchers. Amex has paused new card applications."
}, VPLAT.wh = {
 name: "Woohoo",
 short: "Woohoo",
 url: "https://instantvouchers.woohoo.in/en-in/",
 re: null,
 how: "Buy the voucher at a discount on Woohoo (Pine Labs) with any card, then pay the merchant with it.",
 cap: "Discounts change; check the price at checkout."
}, delete VPLAT.gy, function() {
 const e = {
  amazon: [ 5, 1e4 ],
  amazonfresh: [ 1.5, 2e3 ],
  flipkart: [ 5, 1e4 ],
  myntra: [ 4, 1e4 ],
  swiggy: [ 2.5, 1e4 ],
  instamart: [ 2.5, 1e4 ],
  zepto: [ 2.5, 1e4 ],
  zomato: [ 1, 2e3 ],
  blinkit: [ 1, 2e3 ],
  bigbasket: [ 1.5, 2e3 ],
  milkbasket: [ 2.5, 2e3 ],
  croma: [ 2, 75e3 ],
  vijaysales: [ 1, 75e3 ],
  reliancedigital: [ 0 ],
  jiomart: [ 0 ],
  reliancesmart: [ 0 ],
  tatacliq: [ 6.5 ],
  nykaa: [ 4.5 ],
  ajio: [ 4.5 ],
  westside: [ 7.5 ],
  pantaloons: [ 6 ],
  shoppersstop: [ 9 ],
  lifestyle: [ 7.5 ],
  maxfashion: [ 7.5 ],
  levis: [ 9 ],
  puma: [ 10 ],
  skechers: [ 8 ],
  woodland: [ 10 ],
  wildcraft: [ 7.5 ],
  bata: [ 7.5 ],
  relaxo: [ 9 ],
  liberty: [ 7.5 ],
  hushpuppies: [ 7.5 ],
  campus: [ 12.5 ],
  allensolly: [ 6 ],
  vanheusen: [ 6 ],
  louisphilippe: [ 6 ],
  peterengland: [ 6 ],
  parkavenue: [ 10 ],
  colorplus: [ 10 ],
  raymond: [ 10 ],
  fabindia: [ 5 ],
  manyavar: [ 6 ],
  biba: [ 7.5 ],
  wforwoman: [ 10 ],
  libas: [ 7.5 ],
  jockey: [ 12.5 ],
  americaneagle: [ 6 ],
  mango: [ 5 ],
  mands: [ 10 ],
  snitch: [ 7.5 ],
  rarerabbit: [ 10 ],
  beyoung: [ 22.5 ],
  vmart: [ 10 ],
  stylebaazar: [ 5 ],
  fastrack: [ 7.5 ],
  titan: [ 7.5 ],
  helios: [ 5 ],
  titaneyeplus: [ 5 ],
  samsonite: [ 6 ],
  americantourister: [ 5 ],
  hidesign: [ 17.5 ],
  charleskeith: [ 15 ],
  aldo: [ 15 ],
  victoriassecret: [ 15 ],
  bathbody: [ 15 ],
  mac: [ 9 ],
  bobbibrown: [ 9 ],
  inglot: [ 15 ],
  kama: [ 12.5 ],
  healthglow: [ 9 ],
  foxtale: [ 22.5 ],
  himalaya: [ 12.5 ],
  organicindia: [ 10 ],
  homecentre: [ 7.5 ],
  ikea: [ 5 ],
  duroflex: [ 10 ],
  prestige: [ 10 ],
  wonderchef: [ 12.5 ],
  cello: [ 12.5 ],
  philips: [ 9 ],
  nestasia: [ 12.5 ],
  chumbak: [ 12.5 ],
  dailyobjects: [ 15 ],
  noise: [ 6 ],
  skullcandy: [ 12.5 ],
  dominos: [ 17.5 ],
  pizzahut: [ 9 ],
  kfc: [ 5 ],
  subway: [ 10 ],
  starbucks: [ 7.5 ],
  costa: [ 7.5 ],
  barbequenation: [ 5 ],
  absolutebbq: [ 9 ],
  mainlandchina: [ 12.5 ],
  ohcalcutta: [ 12.5 ],
  baskin: [ 17.5 ],
  timhortons: [ 7.5 ],
  wowmomo: [ 9 ],
  behrouz: [ 9 ],
  faasos: [ 9 ],
  eatsure: [ 9 ],
  tgif: [ 7.5 ],
  farzi: [ 15 ],
  eazydiner: [ 17.5 ],
  mmt: [ 5 ],
  cleartrip: [ 5 ],
  easemytrip: [ 7.5 ],
  yatra: [ 7.5 ],
  ixigo: [ 7.5 ],
  klook: [ 7.5 ],
  zoomcar: [ 10 ],
  ola: [ 7.5 ],
  uber: [ 1.5 ],
  cordelia: [ 12.5 ],
  fabhotels: [ 12.5 ],
  itc: [ 7.5 ],
  taj: [ 12.5 ],
  lohono: [ 12.5 ],
  airindia: [ 5 ],
  pvr: [ 15 ],
  cinepolis: [ 12.5 ],
  timezone: [ 12.5 ],
  hotstar: [ 7.5 ],
  sonyliv: [ 20 ],
  zee5: [ 22.5 ],
  gaana: [ 15 ],
  hoichoi: [ 17.5 ],
  lionsgate: [ 22.5 ],
  shemaroo: [ 32.5 ],
  amazonprime: [ 10 ],
  apollopharmacy: [ 9 ],
  netmeds: [ 15 ],
  apollodiag: [ 12.5 ],
  healthians: [ 17.5 ],
  mediwheel: [ 22.5 ],
  fitpass: [ 22.5 ],
  lenskart: [ 9 ],
  fnp: [ 17.5 ],
  igp: [ 17.5 ],
  archies: [ 15 ],
  floweraura: [ 15 ],
  spencers: [ 3.5 ],
  crossword: [ 7.5 ],
  kalki: [ 12.5 ],
  lego: [ 4 ],
  decathlon: [ 3.5 ],
  apple: [ 2.5 ]
 }, a = {
  absolutebbq: [ 6, 4.5 ],
  airindia: [ 6, 1.5 ],
  ajio: [ 6, 1.75 ],
  aldo: [ 6, 9.75 ],
  allensolly: [ 6, 1 ],
  amazonfresh: [ 6, 1.5 ],
  amazonprime: [ 6, 19 ],
  amazon: [ 6, 0 ],
  americaneagle: [ 6, 1 ],
  americantourister: [ 6, 2 ],
  apple: [ 0, 1 ],
  archies: [ 6, 9 ],
  barbequenation: [ 6, 3.25 ],
  baskin: [ 6, 8 ],
  bata: [ 6, 6.75 ],
  bathbody: [ 6, 9.75 ],
  beyoung: [ 6, 13.75 ],
  bhima: [ 0, .5 ],
  biba: [ 6, 4.5 ],
  bigbasket: [ 6, .25 ],
  bikanervala: [ 6, 8 ],
  blinkit: [ 6, .25 ],
  bobbibrown: [ 6, 5.75 ],
  bookmyshow: [ 6, 3 ],
  ccd: [ 6, 7.5 ],
  campus: [ 6, 8 ],
  cello: [ 6, 6.75 ],
  charleskeith: [ 6, 9.75 ],
  chumbak: [ 6, 8 ],
  cleartrip: [ 6, 3 ],
  coach: [ 6, 8 ],
  colorplus: [ 6, 6.5 ],
  costa: [ 6, 5 ],
  croma: [ 6, 0 ],
  cultfit: [ 6, 4.5 ],
  dailyobjects: [ 6, 8 ],
  decathlon: [ 6, 2.25 ],
  district: [ 6, 1.5 ],
  dominos: [ 6, 4.5 ],
  easemytrip: [ 6, 3.75 ],
  fabhotels: [ 6, 8 ],
  fabindia: [ 6, 4.5 ],
  fastrack: [ 6, 5 ],
  fnp: [ 6, 8 ],
  fitpass: [ 6, 13.75 ],
  flipkart: [ 6, .25 ],
  floweraura: [ 6, 9 ],
  gaana: [ 6, 8.5 ],
  hamleys: [ 6, 8 ],
  healthglow: [ 6, 4.5 ],
  helios: [ 6, 5 ],
  hidesign: [ 6, 12 ],
  himalaya: [ 6, 3.25 ],
  hoichoi: [ 6, 10.25 ],
  hugoboss: [ 6, 8 ],
  hushpuppies: [ 6, 6.75 ],
  igp: [ 6, 10 ],
  ikea: [ 6, 1.5 ],
  inglot: [ 6, 9.75 ],
  itc: [ 6, 5.25 ],
  ixigo: [ 6, 4.5 ],
  jockey: [ 6, 8 ],
  joyalukkas: [ 0, 1 ],
  kalyan: [ 0, 1.25 ],
  kama: [ 6, 8 ],
  kfc: [ 6, 2.25 ],
  lakmesalon: [ 6, 1.75 ],
  lenskart: [ 6, 5 ],
  levis: [ 6, 6 ],
  louisphilippe: [ 6, 1.25 ],
  mac: [ 6, 5.75 ],
  mainlandchina: [ 6, 8 ],
  mmt: [ 6, 3.75 ],
  mands: [ 6, 8 ],
  marriott: [ 6, 4 ],
  mia: [ 0, 1 ],
  michaelkors: [ 6, 8 ],
  mothercare: [ 6, 8 ],
  myntra: [ 6, 2.75 ],
  nykaa: [ 6, 4 ],
  organicindia: [ 6, 6.5 ],
  ohcalcutta: [ 6, 8 ],
  pantaloons: [ 6, 8 ],
  parkavenue: [ 6, 6.5 ],
  pepperfry: [ 6, 5.25 ],
  peterengland: [ 6, 1.25 ],
  pizzahut: [ 6, 4.75 ],
  prestige: [ 6, 6 ],
  samsonite: [ 6, 2 ],
  skechers: [ 6, 6 ],
  skullcandy: [ 6, 8 ],
  starbucks: [ 6, 2 ],
  subway: [ 6, 5.75 ],
  swiggy: [ 0, 3 ],
  taj: [ 6, 2.75 ],
  tanishq: [ 0, 1 ],
  tatacliq: [ 6, 3.25 ],
  tgif: [ 6, 5 ],
  bodyshop: [ 6, 1.75 ],
  raymond: [ 6, 6.5 ],
  timezone: [ 6, 8 ],
  titan: [ 6, 5 ],
  trends: [ 6, 8 ],
  uber: [ 6, 1 ],
  urbanladder: [ 6, 5.25 ],
  vanheusen: [ 6, 1.25 ],
  victoriassecret: [ 6, 9.75 ],
  vijaysales: [ 6, 0 ],
  wakefit: [ 6, 1 ],
  wildcraft: [ 6, 4.5 ],
  wonderchef: [ 6, 8 ],
  woodland: [ 6, 6.5 ],
  wowmomo: [ 6, 5.75 ],
  yatra: [ 6, 1.75 ],
  zee5: [ 6, 13.75 ],
  wforwoman: [ 6, 6.25 ],
  vmart: [ 6, 1.5 ],
  superdry: [ 6, 8 ],
  stevemadden: [ 6, 8 ],
  tumi: [ 6, 8 ],
  birkenstock: [ 6, 5.75 ],
  bodycraft: [ 6, 3.25 ],
  firstcry: null
 }, n = {
  marriott: 2,
  cinepolis: 22,
  firstcry: 1,
  lakmesalon: 3,
  healthglow: 5,
  rayban: 3,
  birkenstock: 5,
  ccd: 7,
  pepperfry: 4,
  boat: 1,
  goibibo: 5,
  snitch: 1
 };
 for (const e in VOUCHER_AT) delete VOUCHER_AT[e];
 const t = Object.fromEntries(MERCHANTS.map((e => [ e[0], 1 ]))), i = e => VOUCHER_AT[e] = VOUCHER_AT[e] || {};
 for (const a in e) t[a] && (i(a).sb = {
  d: e[a][0],
  lim: e[a][1] || 0
 });
 for (const e in a) t[e] && a[e] && (i(e).is = {
  x: a[e][0],
  ic: a[e][1]
 });
 for (const e in n) t[e] && (i(e).wh = n[e]);
 [ "amazon", "flipkart", "swiggy", "zomato", "blinkit" ].forEach((e => {
  t[e] && (i(e).sw = 1);
 }));
}(), function() {
 const e = e => CARDS.find((a => a.id === e));
 e("travelone").r.hotels.push({
  r: 2,
  via: "Direct with the hotel, 2 points per ₹100"
 }), e("horizon").r.hotels.push({
  r: 2,
  via: "4 EDGE Miles per ₹200 booked direct or on other sites"
 }), e("flipkartaxis").r.swiggy.push({
  r: 1,
  via: "1% elsewhere"
 }), [ "flights", "hotels" ].forEach((a => e("scapia").r[a].push({
  r: 10,
  via: "10% in coins (₹0.20 each) when paid direct"
 })));
 const a = (a, n, t, i, r) => {
  const o = e(a), s = o && o.r[n] && o.r[n][t];
  if (!s) throw new Error("merchant tag missing: " + a + " " + n + " " + t);
  s[i] = r;
 };
 [ [ "regalia", "electronics", 0, [ "reliancedigital" ] ], [ "regalia", "online", 0, [ "myntra", "nykaa", "mands" ] ], [ "swiggy", "flights", 0, [ "cleartrip" ] ], [ "swiggy", "hotels", 0, [ "cleartrip" ] ], [ "swiggy", "swiggy", 0, [ "swiggy", "instamart", "dineout" ] ], [ "tataneu", "flights", 0, [ "airindia", "airindiaexpress" ] ], [ "tataneu", "grocery", 0, [ "bigbasket" ] ], [ "tataneu", "electronics", 0, [ "croma" ] ], [ "marriott", "hotels", 0, [ "marriott" ] ], [ "travelone", "hotels", 1, TRAVEL_SITES ], [ "amazonpay", "amazon", 0, [ "amazon" ] ], [ "flipkartaxis", "flipkart", 0, [ "myntra" ] ], [ "flipkartaxis", "flipkart", 1, [ "flipkart" ] ], [ "flipkartaxis", "flights", 0, [ "cleartrip" ] ], [ "flipkartaxis", "hotels", 0, [ "cleartrip" ] ], [ "flipkartaxis", "transport", 0, [ "uber" ] ], [ "flipkartaxis", "swiggy", 0, [ "swiggy" ] ], [ "millennia", "amazon", 0, [ "amazon" ] ], [ "millennia", "flipkart", 0, [ "flipkart", "myntra" ] ], [ "millennia", "swiggy", 0, [ "swiggy" ] ], [ "millennia", "zomato", 0, [ "zomato" ] ], [ "ace", "swiggy", 0, [ "swiggy" ] ], [ "ace", "zomato", 0, [ "zomato" ] ], [ "ace", "transport", 0, [ "ola" ] ], [ "pixelplay", "zomato", 0, [ "zomato" ] ], [ "pixelplay", "amazon", 0, [ "amazon" ] ], [ "pixelplay", "flipkart", 0, [ "flipkart" ] ], [ "pixelplay", "flights", 1, [ "mmt" ] ], [ "pixelplay", "hotels", 1, [ "mmt" ] ], [ "pixelplay", "transport", 0, [ "uber" ] ], [ "pixelplay", "grocery", 0, [ "blinkit", "reliancesmart" ] ], [ "pixelplay", "electronics", 0, [ "croma", "reliancedigital" ] ], [ "phonepeuno", "online", 0, [ "ajio" ] ], [ "phonepeuno", "transport", 0, [ "uber" ] ], [ "phonepeuno", "flipkart", 0, [ "flipkart", "myntra" ] ], [ "phonepeultimo", "online", 0, [ "ajio" ] ], [ "phonepeultimo", "transport", 0, [ "uber" ] ], [ "phonepeultimo", "flipkart", 0, [ "flipkart", "myntra" ] ], [ "paytmselect", "grocery", 0, [ "bigbasket" ] ], [ "paytmselect", "transport", 0, [ "uber" ] ], [ "paytmselect", "online", 0, [ "ajio" ] ], [ "paytmselect", "swiggy", 0, [ "swiggy" ] ], [ "hdfcfreedom", "transport", 0, [ "uber" ] ], [ "hdfcfreedom", "grocery", 0, [ "bigbasket" ] ], [ "bizgrow", "grocery", 0, [ "dmart" ] ], [ "simplyclick", "flights", 0, [ "cleartrip", "yatra" ] ], [ "simplyclick", "hotels", 0, [ "cleartrip", "yatra" ] ], [ "simplyclick", "swiggy", 0, [ "swiggy" ] ], [ "simplyclick", "online", 0, [ "myntra", "bookmyshow", "tatacliq", "apollo247", "netmeds", "igp", "dominos" ] ], [ "irctcsbi", "rail", 0, [ "irctc" ] ], [ "relianceprime", "online", 0, [ "ajio", "jiomart" ] ], [ "relianceprime", "grocery", 0, [ "reliancesmart", "jiomart" ] ], [ "relianceprime", "electronics", 0, [ "reliancedigital" ] ], [ "airtelaxis", "telecom", 0, [ "airtel" ] ], [ "airtelaxis", "zomato", 0, [ "zomato", "blinkit" ] ], [ "icicimmt", "hotels", 0, [ "mmt" ] ], [ "icicimmt", "flights", 0, [ "mmt" ] ], [ "icicimmt", "transport", 0, [ "mmt" ] ], [ "tataneu", "hotels", 0, [ "taj" ] ], [ "eternalsbi", "zomato", 0, [ "zomato", "blinkit" ] ], [ "eternalsbi", "zomato", 1, [ "blinkit" ] ], [ "eternalsbi", "dining", 0, [ "district" ] ], [ "eternalsbi", "transport", 0, [ "uber" ] ], [ "eternalsbi", "medical", 0, [ "apollo247" ] ], [ "eternalsbi", "flights", 0, [ "ixigo" ] ], [ "eternalsbi", "hotels", 0, [ "ixigo" ] ], [ "flipkartsbi", "flipkart", 0, [ "myntra" ] ], [ "flipkartsbi", "flipkart", 1, [ "flipkart" ] ], [ "flipkartsbi", "grocery", 0, [ "flipkart" ] ], [ "flipkartsbi", "flights", 0, [ "cleartrip" ] ], [ "flipkartsbi", "hotels", 0, [ "cleartrip" ] ], [ "flipkartsbi", "zomato", 0, [ "zomato" ] ], [ "flipkartsbi", "transport", 0, [ "uber" ] ], [ "flipkartsbi", "medical", 0, [ "netmeds" ] ], [ "swiggyblck", "swiggy", 0, [ "swiggy", "instamart", "dineout" ] ], [ "swiggyornge", "swiggy", 0, [ "swiggy", "instamart", "dineout" ] ], [ "eazydiner", "dining", 0, [ "eazydiner" ] ], [ "bizpower", "electronics", 0, [ "reliancedigital" ] ] ].forEach((([e, n, t, i]) => a(e, n, t, "m", i))), 
 [ [ "sbiprime", "grocery", 0 ], [ "sbielite", "grocery", 0 ], [ "bpclsbi", "grocery", 0 ] ].forEach((([e, n, t]) => a(e, n, t, "mnot", [ "metro", "reliancemarket", "walmart" ]))), 
 [ [ "tataneu", "hotels", 1 ], [ "tataneu", "online", 0 ], [ "tataneu", "dining", 0 ], [ "tataneu", "offline", 0 ], [ "tataneu", "amazon", 0 ], [ "tataneu", "flipkart", 0 ], [ "tataneu", "swiggy", 0 ], [ "tataneu", "zomato", 0 ] ].forEach((([e, n, t]) => a(e, n, t, "mnot", [ "croma", "bigbasket", "tatacliq", "tata1mg", "taj", "tanishq", "airindia", "airindiaexpress" ])));
 const n = /SmartBuy|iShop|ShopWise|Travel with Points|Travel EDGE|Rewards portal|BizDeals|voucher|app bookings|booked in Tata Neu/i, t = new Set([ "horizon|flights|0", "epm|swiggy|0", "epm|jewel|0", "timesblack|swiggy|0", "timesblack|jewel|0" ]);
 CARDS.forEach((e => {
  for (const a in e.r) (e.r[a] || []).forEach(((i, r) => {
   n.test(i.via || "") && !t.has(e.id + "|" + a + "|" + r) && (i.pt = 1);
  }));
 }));
}();

const ABROAD_CASH = [ {
 id: "idfc",
 name: "IDFC FIRST Mayura or Power+ at an ATM",
 per: 199,
 gst: 1,
 pct: 0,
 min: 0,
 mark: 0,
 int: 0,
 note: "₹199 + GST a withdrawal. No interest: Mayura for up to 45 days, FIRST Power+ until the due date. Other IDFC FIRST cards: check the terms; assume interest from day one. Zero forex markup since September 2026; IDFC has not said whether it covers ATM cash.",
 src: "https://www.idfcfirst.bank.in/finfirst-blogs/credit-card/credit-card-cash-withdrawal-concept"
}, {
 id: "niyo",
 name: "Niyo Global debit card (SBM Bank)",
 per: 423,
 gst: 1,
 pct: 0,
 min: 0,
 mark: 0,
 int: 0,
 note: "₹423 + GST a withdrawal at the Visa rate with no markup. Card payments abroad are free.",
 src: "https://sbmbank.co.in/pdf/notice-board/sbm-niyo-global-soc.pdf"
}, {
 id: "bankdebit",
 name: "Your bank's regular debit card",
 per: 125,
 gst: 1,
 pct: 0,
 min: 0,
 mark: 3.5,
 int: 0,
 note: "₹125 + GST a withdrawal plus a 3.5% currency markup at most big banks (ICICI, HDFC, Federal). A zero-markup debit card such as Niyo Global saves the 3.5%.",
 src: "https://www.icicibank.com/service-charges/schedule-charges-icici-bank-debit-card"
}, {
 id: "scapia",
 name: "Scapia Federal credit card at an ATM",
 per: 0,
 gst: 1,
 pct: 2.5,
 min: 500,
 mark: 0,
 int: 3.75,
 note: "2.5% of the amount (at least ₹500) plus GST, and interest of 3.75% a month from the day you withdraw, with no interest-free period. No forex markup.",
 src: "https://www.federal.bank.in/documents/d/guest/mitc_v11-30_04_26"
} ], ABROAD_TIPS = [ "Always choose to pay in the local currency. If a shop or ATM offers to charge you in rupees (dynamic currency conversion), say no: its rate is usually several percent worse.", "Foreign ATMs can add their own fee on top of your bank's. The ATM screen shows it before you confirm.", "Card networks convert at their own daily rate, which can sit slightly away from the rate on Google.", "Tax collected at source (TCS) can apply to debit card, forex card and remittance spends above a yearly threshold, and the rules have changed several times. Check the current rule before a large trip.", "Carry two cards on different networks (one Visa or Mastercard, plus a backup), and tell your banks you are travelling." ], DEBIT_CARDS = [ {
 name: "HDFC Millennia Debit Card",
 bank: "HDFC",
 fee: "₹500 + GST a year",
 earn: "5% back on PayZapp and SmartBuy, 2.5% on online spends, 1% offline and on wallet reloads; only transactions above ₹400 earn; 400 points a month per account (₹4,800 a year)",
 plus: "1 domestic lounge visit a quarter after ₹10,000 of spend in that quarter",
 minus: "No cashback on fuel, jewellery, insurance or credit card bill payments; 3.5% forex markup",
 src: "https://www.hdfc.bank.in/debit-cards/millennia-debit-card"
}, {
 name: "Niyo Global (SBM Bank)",
 bank: "SBM",
 fee: "Free first year; ₹423 + GST from year two unless you keep ₹5,000 on average",
 earn: "No rewards",
 plus: "No forex markup on card payments abroad (Visa rate); a separate savings account you load from your main bank",
 minus: "₹423 + GST a withdrawal at foreign ATMs",
 src: "https://sbmbank.co.in/pdf/notice-board/sbm-niyo-global-soc.pdf"
} ], AWARD_TOOLS = [ {
 name: "seats.aero",
 url: "https://seats.aero",
 what: "Award seat availability across many airline programmes; the free version shows limited dates."
}, {
 name: "point.me",
 url: "https://www.point.me",
 what: "Searches which programme prices a route cheapest in points; paid plans for full results."
}, {
 name: "PointsYeah",
 url: "https://www.pointsyeah.com",
 what: "Award flight and hotel search with alerts; free tier available."
}, {
 name: "AwardTool",
 url: "https://www.awardtool.com",
 what: "Award search across airline programmes, with a calendar view."
}, {
 name: "Qatar Airways (Avios)",
 url: "https://www.qatarairways.com",
 what: "Book with Avios on Qatar's own site, which shows more Qsuites space than partners."
}, {
 name: "Air India Maharaja Club",
 url: "https://www.airindia.com",
 what: "Price Air India and Star Alliance awards when logged in."
}, {
 name: "Singapore KrisFlyer",
 url: "https://www.singaporeair.com",
 what: "Saver and Advantage awards on Singapore Airlines."
}, {"name": "British Airways (Avios)", "url": "https://www.britishairways.com", "what": "Book Avios awards on BA and oneworld partners such as Japan Airlines, Iberia and Qatar; log in to see partner seats."}, {"name": "Air Canada Aeroplan", "url": "https://www.aircanada.com", "what": "Aeroplan awards on Air Canada and Star Alliance partners, including Air India and Lufthansa."}, {"name": "Air France-KLM Flying Blue", "url": "https://www.flyingblue.com", "what": "Flying Blue awards on Air France, KLM and SkyTeam partners; watch for monthly Promo Rewards."}, {"name": "Virgin Atlantic Flying Club", "url": "https://www.virginatlantic.com", "what": "Virgin Points awards on Virgin Atlantic and partners such as Delta and Air France-KLM."}, {"name": "Etihad Guest", "url": "https://www.etihad.com", "what": "Etihad awards from Indian cities to Abu Dhabi and beyond."}, {"name": "Turkish Miles&Smiles", "url": "https://www.turkishairlines.com", "what": "Awards on Turkish Airlines and Star Alliance partners."}, {"name": "United MileagePlus", "url": "https://www.united.com", "what": "Star Alliance awards with no fuel surcharges added by United."}, {
 name: "ALL Accor",
 url: "https://all.accor.com",
 what: "Fixed value: 2,000 points take €40 off any Accor stay, so no award search is needed."
} ], TRICKS = [ {
 g: "Abroad",
 t: "Stack Visa Power Travel on your card's own points",
 d: "Until 31 Jan 2027, a registered Visa card earns 0.5% abroad plus 10% when you tap through Google Pay or Samsung Pay, on top of the card's own points, less its markup plus 18% GST on the markup. Example on ₹1 lakh tapped abroad: a 2% markup costs ₹2,360, the card earns its usual points, and Visa adds ₹10,500. Do 20 purchases worth ₹1 lakh for the one-time ₹10,000 bonus. Spends abroad, under Best cards by category, ranks your cards after markup."
}, {
 g: "Earn more",
 t: "Pick the fuel card for the pump you actually use",
 d: "A fuel card only pays at its own brand. Indian Oil: RBL IndianOil XTRA, IndianOil Axis or IndianOil HDFC. BPCL: SBI BPCL or BPCL Octane. HPCL: IDFC FIRST Power+ or ICICI HPCL Super Saver. Set your usual pump in Settings so the planner counts the right one; driving 5 km out of the way costs more than the extra 2–3%."
}, {
 g: "Earn more",
 t: "Add-on cards carry most perks",
 d: "Add-on spends count toward the primary card's milestones and fee waiver. On Infinia and Diners Black the add-on gets unlimited lounges too; movie BOGO and sale-time instant discounts usually work on add-ons as well. Check each bank's add-on terms: some lounge and BOGO benefits are primary-only (BOB Eterna lounges, for example)."
}, {
 g: "Earn more",
 t: "HSBC Live+: groceries through quick commerce earn 10%",
 d: "Zepto, Blinkit, BigBasket and Instamart usually bill as grocery, so they earn 10% inside the ₹1,200 monthly cap; Amazon and Flipkart billed directly earn 1.5%. Gift-card merchant code 5947 earns nothing from 1 Aug 2026. Merchant codes can change; check the statement line."
}, {
 g: "Redeem well",
 t: "Find award seats before moving any points",
 d: "Award-search sites such as seats.aero scan dozens of airline programmes at once and can alert you when a seat opens. Its free plan covers the next 60 days with 5 alerts; the paid plan ($9.99 a month) searches up to a year out. Always confirm the seat on the airline's own site first: point transfers cannot be undone. Flights on points lists more tools."
}, {
 g: "Housekeeping",
 t: "Check your personalised festive offers",
 d: "HDFC sends spend-based offers from 1 November, and other banks run similar targeted bonuses. Look in NetBanking, the bank app and your email, note the spend target and end date, and only chase it if you would spend the money anyway."
}, {
 g: "Earn more",
 t: "Use the bank's own portal for travel and vouchers",
 d: "SmartBuy (HDFC), iShop (ICICI), Travel EDGE (Axis), Travel with Points (HSBC) and ShopWise (Amex) multiply points, usually 3X to 12X, inside monthly caps. My cards, then Spending bonuses, shows each cap and how much of it your spend uses."
}, {
 g: "Earn more",
 t: "Pay bills through the app that pays you",
 d: "Axis ACE pays 5% only on bills paid through Google Pay, Airtel Axis pays 25% on Airtel and 10% on other bills only inside the Airtel Thanks app, and Amazon Pay ICICI pays 2% on bills through Amazon Pay. The same bill paid elsewhere can earn nothing."
}, {
 g: "Earn more",
 t: "Time big purchases to cross a milestone",
 d: "Many cards pay a bonus at a yearly or quarterly spend level (Diners Black every quarter, TravelOne at ₹12 lakh). Check the Milestones tab before a big purchase and put it on the card that is closest to its next step."
}, {
 g: "Earn more",
 t: "Add-on cards usually count",
 d: "Spend on add-on cards for family members counts toward the primary card's milestones and fee waivers on most cards (HSBC TravelOne states it for its ₹8 lakh waiver)."
}, {
 g: "Earn more",
 t: "Split portal bookings around caps",
 d: "Caps reset monthly, and on iShop daily (10,000 points a day on EPM). A large hotel stay can be split across two months or two days so the extra points are not lost."
}, {
 g: "Avoid losses",
 t: "Check the fee before paying rent, tax or education by card",
 d: "Rent platforms and tax portals charge 1–2.5% plus GST. It only pays when the card returns more than the fee. The Spending tab shows each card's return after these fees."
}, {
 g: "Avoid losses",
 t: "Wallet loads, fuel and EMI often earn nothing",
 d: "Most cards exclude wallet loads and fuel, and converting a purchase to EMI can cancel its points. The Big purchase tool treats EMI as earning nothing for that reason."
}, {
 g: "Avoid losses",
 t: "Axis Grab Deals gives a discount, not points",
 d: "Axis gift cards earn no EDGE points and do not count toward milestones or fee waivers since 28 Aug 2026, so a Grab Deals voucher is worth only its discount. IndusInd Insta Vouchers advertises up to 10X on 200+ brands; check the multiplier and cap for your card before buying."
}, {
 g: "Avoid losses",
 t: "Fuel through Amazon Pay gift cards: check the fee first",
 d: "A popular route buys Amazon Pay gift cards on a bank portal or a quick-commerce app, adds them to Amazon Pay balance and pays for HPCL fuel through a FASTag or HP Pay. It only pays when the card earns more on the gift card than the fee: Amazon Pay vouchers no longer earn the SmartBuy bonus and carry a fee there, and iShop charges 2.5% on card-paid Amazon vouchers. A fuel card at its own pump (RBL IndianOil XTRA 7.5% up to ₹1,000 a month, BPCL Octane 6.25% up to ₹625, Power+ 5% up to ₹600) is simpler. Check the gift card and wallet terms before trying it."
}, {
 g: "Avoid losses",
 t: "Vouchers can carry a card fee",
 d: "iShop charges 2.5% on some card-paid Amazon, Flipkart and Swiggy vouchers (none through NetBanking). Amex ShopWise Amazon Pay vouchers carry 1.5% + GST. The planner subtracts these fees."
}, {
 g: "Avoid losses",
 t: "Do not pay one card's bill with another card or debit card for rewards",
 d: "Banks exclude card bill payments from rewards; HDFC says so for the Millennia debit card."
}, {
 g: "Redeem well",
 t: "Find the seat before you move points",
 d: "Transfers to airlines and hotels cannot be reversed. Search award space first (Flights tab lists search tools), then transfer."
}, {
 g: "Redeem well",
 t: "Pool points into one programme",
 d: "Several bank currencies feed the same programme: HSBC, HDFC (through Finnair) and Axis all reach Avios. The My points page adds up what you could pool."
}, {
 g: "Redeem well",
 t: "Open airline accounts early",
 d: "JAL needs the account to be 60 days old before you redeem. Since 2026 British Airways, Iberia, Aer Lingus and Vueling accounts must be 30 days old before Avios can move out to another Avios programme (the old Iberia 90-day rule no longer applies). Open them before you need them."
}, {
 g: "Earn more",
 t: "Stack a cashback site on top of your card",
 d: "Clicking through a cashback site such as CashKaro before buying on Amazon, Myntra or similar adds its payout on top of the card reward, as long as you finish in the same session and do not open another coupon site."
}, {
 g: "Earn more",
 t: "On SmartBuy, pay through PayZapp or the card button",
 d: "Use the Pay with PayZapp button or a direct card payment; guest checkouts can miss the bonus. Book on SmartBuy only if it is no more than about 10% dearer than other sites; the Accelerate tab checks this for you."
}, {
 g: "Earn more",
 t: "Big electronics: check instant discounts first",
 d: "For phones and laptops, the bank's instant discount on EMI (HDFC MyEMIShop gives up to ₹10,000) can beat points. HDFC allows one Apple product a quarter to be bought with points."
}, {
 g: "Redeem well",
 t: "Accor is the simple sure thing",
 d: "An Accor point is worth €0.02 at any Accor hotel, so HSBC points moved 1:1 are worth about ₹2 each with no award search."
}, {
 g: "Redeem well",
 t: "Avoid cash and statement credit redemptions",
 d: "They usually give ₹0.20–0.50 a point against ₹1–2 through transfers. The My points page ranks every option for each balance."
}, {
 g: "Abroad",
 t: "Pay in local currency, every time",
 d: "Refuse rupee conversion at shops and ATMs abroad. It typically costs 2–3.5% more on top of your card's own markup."
}, {
 g: "Abroad",
 t: "Keep one zero-markup card",
 d: "Scapia and all IDFC FIRST credit cards (since September 2026) charge no forex markup; most premium cards charge 2–3.5% plus GST. The Pay tab compares cash and card options abroad."
}, {
 g: "Abroad",
 t: "Never take cash on an ordinary credit card",
 d: "A credit card cash withdrawal usually costs 2.5% (at least ₹500), plus interest from the same day. IDFC FIRST credit cards are the exception, at ₹199 + GST and interest-free for up to 48 days."
}, {
 g: "Housekeeping",
 t: "Use points before they expire, and before you close a card",
 d: "HDFC points last about 3 years, TravelOne 3 years, Premier never. Some banks wipe points on the day a card closes."
}, {
 g: "Housekeeping",
 t: "Pay the full amount by the due date",
 d: "Interest of 3–3.75% a month wipes out any reward rate in this planner. Some cards (IDFC FIRST Select) also cancel points for a cycle if the minimum due is missed."
} ], REDEEM_WHERE = {
 hdfc: "HDFC Bank NetBanking or the SmartBuy site (sign in with your card), Redeem Reward Points",
 hdfcRG: "HDFC Bank NetBanking or the SmartBuy site, Redeem Reward Points",
 iocFP: "HDFC NetBanking: convert to IndianOil XtraRewards, then redeem at the pump",
 bobRP: "BOBCARD One app, Rewards",
 scRP: "SC Mobile app, Rewards",
 kotakAM: "Kotak app, Kotak Unbox",
 etihad: "Etihad Guest app or etihad.com",
 hdfcFreedomCP: "HDFC Bank NetBanking, Cards, Redeem Reward Points",
 hdfcBizCP: "HDFC Bank NetBanking or SmartBuy BizDeals, Redeem Reward Points",
 phonepeHdfcRP: "HDFC Bank NetBanking or MyCards, Redeem Reward Points",
 neu: "Tata Neu app: NeuCoins apply at checkout on Tata brands",
 marriott: "Marriott Bonvoy app or marriott.com",
 icici: "ICICI iMobile or NetBanking, Rewards",
 iciciStd: "ICICI iMobile or NetBanking, Rewards",
 mmtCash: "MakeMyTrip app or site: myCash applies at checkout",
 hsbc: "HSBC India app or NetBanking, Rewards",
 axisRP: "Axis Mobile app or Travel EDGE, Rewards",
 axisM: "Axis Mobile app or Travel EDGE, Rewards",
 axisOL: "Axis Mobile app or Travel EDGE, Rewards",
 axisHZ: "Axis Mobile app or Travel EDGE, Rewards",
 axisEM: "Axis Mobile app or Travel EDGE, Rewards",
 axisPR: "Axis Mobile app or Travel EDGE, Rewards",
 indusRP: "IndusInd Bank app, Rewards",
 axisEdge: "Axis Mobile app, EDGE Rewards",
 axisFuel: "Axis Mobile app, EDGE Rewards",
 amexPT: "Amex India app, Membership Rewards (Platinum Collection)",
 amexPC: "Amex India app, Membership Rewards",
 amex: "Amex India app, Membership Rewards",
 amexMRCC: "Amex India app, Membership Rewards",
 hdfcBB: "HDFC Bank NetBanking or the SmartBuy site, Redeem Reward Points",
 axisBP: "Axis Mobile app or Travel EDGE, Rewards",
 sbiRP: "SBI Card app or sbicard.com, Rewards",
 irctcSbiRP: "IRCTC site or app at payment, or the SBI Card app for statement credit",
 bpcl: "At a participating BPCL outlet, or the SBI Card app",
 phonepeRP: "PhonePe app or SBI Card app, Rewards",
 titanVoucher: "SBI Card app, Rewards: Titan vouchers",
 yes: "YES Bank app, YES Rewardz",
 idfc: "IDFC FIRST Bank app, Rewards",
 idfcFuel: "IDFC FIRST Bank app, Rewards",
 au1: "AU Bank app, Rewards",
 bobRP: "BOBCARD One app, Rewards",
 auPts: "AU Bank app, Rewards",
 rbl: "RBL Bank MyCard app, RBL Rewards",
 rblFuel: "RBL Bank MyCard app, Rewards: IndianOil fuel",
 scapia: "Scapia app",
 avios: "Qatar Airways or British Airways account (your Avios land there)"
}, REF = {
 travelone: "https://bitli.in/Oep52LS",
 liveplus: "https://bitli.in/41eNNh1",
 regalia: "https://bitli.in/rvj6x4h",
 dcb: "https://bitli.in/2P0m8a5",
 marriott: "https://bitli.in/s7Gufpv",
 millennia: "https://bitli.in/eUS4Bs0",
 tataneu: "https://bitli.in/rZBiTm8",
 pixelplay: "https://bitli.in/dcZbGv3",
 pixelgo: "https://bitli.in/CV1njWb",
 bizblack: "https://bitli.in/hh4cmfb",
 bizgrow: "https://bitli.in/YYPSLWr",
 sbicb: "https://bitli.in/J0C7Gk5",
 simplyclick: "https://bitli.in/sbnfQgi",
 simplysave: "https://bitli.in/x1sjwmh",
 sbiprime: "https://bitli.in/9B0iUuw",
 sbielite: "https://bitli.in/jwiy1hi",
 irctcsbi: "https://bitli.in/uFwZ7wn",
 octane: "https://bitli.in/3AoEml1",
 bpclsbi: "https://bitli.in/929C7nY",
 magnus: "https://bitli.in/6QtDpPK",
 flipkartaxis: "https://bitli.in/aHhHze9",
 ace: "https://bitli.in/X0R8hSd",
 horizon: "https://bitli.in/tDjEUgs",
 airtelaxis: "https://bitli.in/gOwgqjb",
 myzone: "https://bitli.in/TxrypEA",
 axisneo: "https://bitli.in/T01Fy39",
 axisiocl: "https://bitli.in/J3zQDZt",
 axiscash: "https://bitli.in/0PxU9gW",
 samsungaxissig: "https://bitli.in/Ap5vgqo",
 mayura: "https://bitli.in/tauTDt4",
 powerplus: "https://bitli.in/Wlzs0sr",
 idfcwow: "https://bitli.in/fWaeiAn",
 rblxtra: "https://bitli.in/MUrV6W3",
 rblsafari: "https://bitli.in/lv5r04g",
 bobetihad: "https://linksredirect.com/?cid=330288&source=linkkit&url=https%3A%2F%2Fetihadguest.bobcard.in%2F",
 scapia: "https://bitli.in/Vi4S48c",
 kiwi: "https://bitli.in/87lAC5E",
 eterna: "https://bitli.in/qnx5Uv0",
 flipkartsbi: "https://bitli.in/TjsGNlF",
 swiggyornge: "https://bitli.in/sjmndWC",
 sbimiles: "https://bitli.in/0S204Mq",
 hsbcplat: "https://bitli.in/G1nN0rZ"
}, REF_NOTE = "Apply links are partner links.", CHANGES = [ {"d": "2026-12-01", "bank": "SBI", "t": "From 1 Dec 2026 SBI Card charges 1% on any single transport payment over ₹30,000 (MCC 4111, 4784, 4131), and 1% on all fuel in a billing cycle once fuel tops ₹50,000.", "src": "https://www.sbicard.com/en/most-important-terms-and-conditions.page"}, {
 d: "2027-03-31",
 bank: "HDFC",
 t: "SmartBuy pays 10X (10% on other HDFC cards) on Adani One duty free from 1 Sep 2026 to this date.",
 src: "https://offers.smartbuy.hdfc.bank.in/offer_details/smartbuy/15282"
}, {
 d: "2027-03-31",
 bank: "HDFC",
 t: "SmartBuy 5X flights and 10X hotels for Infinia and Diners Black are listed as valid to this date.",
 src: "https://offers.smartbuy.hdfcbank.com/"
}, {
 d: "2026-12-31",
 bank: "HSBC",
 t: "Travel with Points (up to 12X hotels, 6X flights on Premier) is listed as valid to this date.",
 src: "https://www.hsbc.bank.in/credit-cards/rewards/travel-rewards/"
}, {
 d: "2026-11-15",
 bank: "Amex",
 t: "Membership Rewards on Amex Credit Cards (Platinum Travel, MRCC, SmartEarn, Platinum Reserve) stop pooling; each keeps its own balance. Charge Cards are not affected.",
 src: "https://www.americanexpress.com/in/"
}, {
 d: "2026-11-01",
 bank: "Axis",
 t: "District buy-one-get-one movie offer on My Zone, SELECT and Privilege needs ₹25,000 of spend across the previous three months."
}, {
 d: "2026-09-23",
 bank: "Axis",
 t: "EDGE Miles transfer partners reported regrouped: Air India, Flying Blue and Qantas into Group A; Accor back at 2:1 on Atlas. Axis had not issued a formal notice when reported."
}, {
 d: "2026-09-18",
 bank: "IDFC FIRST",
 t: "Zero forex markup on every IDFC FIRST credit card, existing and new; points keep earning on foreign spends.",
 src: "https://www.uniindia.com/business-wire-india/idfc-first-bank-introduces-zero-forex-markup-across-all-its-credit-cards-existing-and-new-101803/184093"
}, {
 d: "2026-09-10",
 bank: "Amex",
 t: "Platinum Travel: the ₹1.9 lakh milestone no longer pays points, and ₹7 lakh pays only the Taj voucher.",
 src: "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/"
}, {
 d: "2026-09-01",
 bank: "BOBCARD",
 t: "Lifetime-free status withdrawn on Easy, Select and Premier; Eterna moves to first-year free."
}, {
 d: "2026-07-31",
 bank: "HSBC",
 t: "TravelOne fee waiver counts spend on primary and add-on cards together (₹8 lakh a card year).",
 src: "https://www.hsbc.bank.in/credit-cards/products/travelone/"
}, {
 d: "2026-07-26",
 bank: "HSBC",
 t: "Live+ adds 10% on utilities; hospitals and local transit stop earning, and spends abroad no longer get 1.5%.",
 src: "https://www.hsbc.bank.in/credit-cards/products/live-plus/"
} ], BUCKETS = [ {
 id: "shop",
 name: "Shopping",
 hint: "Amazon, Flipkart, Myntra, other sites",
 cats: {
  amazon: .35,
  flipkart: .25,
  online: .4
 }
}, {
 id: "food",
 name: "Food & groceries",
 hint: "Delivery apps, restaurants, supermarkets",
 cats: {
  swiggy: .2,
  zomato: .2,
  dining: .25,
  grocery: .35
 }
}, {
 id: "bills",
 name: "Bills & utilities",
 hint: "Electricity, mobile, broadband, insurance",
 cats: {
  utilities: .5,
  telecom: .25,
  insurance: .25
 }
}, {
 id: "travel",
 name: "Flights & travel",
 hint: "Flights, hotels, trains",
 cats: {
  flights: .5,
  hotels: .35,
  rail: .15
 }
}, {
 id: "fuel",
 name: "Fuel",
 hint: "Petrol and diesel",
 cats: {
  fuel: 1
 }
}, {
 id: "upi",
 name: "UPI on a credit card",
 hint: "Scan-and-pay with a RuPay credit card",
 cats: {
  upi: 1
 }
}, {
 id: "rent",
 name: "Rent",
 hint: "Only if you pay it by card",
 cats: {
  rent: 1
 }
}, {
 id: "other",
 name: "Other purchases",
 hint: "Shops and card machines",
 cats: {
  offline: 1
 }
} ], BUCKET_OF = {};

BUCKETS.forEach((e => Object.keys(e.cats).forEach((a => {
 BUCKET_OF[a] = e.id;
})))), (() => {
 const e = e => CARDS.find((a => a.id === e)), a = (a, n, t) => {
  const i = e(a);
  i && (i.r[n] || (i.r[n] = ((e, a) => (e.r[a] || e.r.offline || []).map((e => Object.assign({}, e))))(i, "rail" === n || "medical" === n ? "offline" : n)), 
  t.forEach((e => i.r[n].push(e))));
 }, n = {
  infinia: {
   b: 10 / 3,
   v: 5
  },
  dcb: {
   b: 10 / 3,
   v: 3
  },
  bizblack: {
   b: 10 / 3,
   v: 3
  },
  regalia: {
   b: 2.5,
   v: 5
  }
 };
 for (const e in n) {
  const {b: t, v: i} = n[e], r = e => +(t * e).toFixed(2), o = e => +(t * (e - 1)).toFixed(2);
  a(e, "rail", [ {
   r: r(3),
   via: "IRCTC trains on SmartBuy (ConfirmTkt), 3X",
   p: {
    SB: o(3)
   },
   pt: 1
  } ]), a(e, "medical", [ {
   r: r(10),
   via: "PharmEasy on SmartBuy, 10X",
   p: {
    SB: o(10)
   },
   pt: 1,
   m: [ "pharmeasy" ],
   mo: 1
  } ]), a(e, "online", [ {
   r: r(10),
   via: "IGP on SmartBuy, 10X",
   p: {
    SB: o(10)
   },
   pt: 1,
   m: [ "igp" ],
   mo: 1
  } ]), a(e, "flipkart", [ {
   r: r(5),
   via: "Myntra on SmartBuy, paid direct (not a voucher), 5X",
   p: {
    SB: o(5)
   },
   pt: 1,
   m: [ "myntra" ],
   mo: 1
  } ]), "infinia" !== e && (a(e, "electronics", [ {
   r: r(i),
   via: `Apple Imagine/Tresor on SmartBuy, ${i}X`,
   p: {
    SB: o(i)
   },
   pt: 1
  } ]), [ [ "swiggy", "Swiggy Money", 1e4 ], [ "zomato", "Zepto", 1e4 ], [ "zomato", "Zomato", 2e3 ], [ "zomato", "Blinkit", 2e3 ], [ "grocery", "BigBasket", 2e3 ] ].forEach((([n, t, s]) => a(e, n, [ {
   r: r(i),
   via: `${t} voucher on SmartBuy, ${i}X`,
   cap: s,
   p: {
    SB: o(i),
    GV: o(i)
   },
   pt: 1
  } ]))));
 }
 const t = e("regalia");
 t && t.pools.SB && (t.pools.SB.oneOffCap = 2e3), [ "dcb", "bizblack", "regalia" ].forEach((a => {
  const n = e(a);
  n && [ [ "amazon", 1e4, "Amazon Shopping voucher" ], [ "flipkart", 2e4, "Flipkart and Myntra vouchers" ] ].forEach((([e, a, t]) => (n.r[e] || []).forEach((e => {
   e.p && e.p.GV && !e.m && !e.cap && (e.cap = a, e.via = e.via.replace(/^Vouchers/, t));
  }))));
 })), [ "millennia", "pixelplay", "pixelgo", "paytmselect", "swiggy" ].forEach((n => {
  const t = e(n);
  t && "cash" === t.cur && (t.pools = t.pools || {}, t.pools.SBC = {
   cap: 1e3,
   label: "SmartBuy cashback, ₹1,000 a month (and a day)"
  }, [ [ "flights", 5, "SmartBuy flights, 5% cashback" ], [ "hotels", 5, "SmartBuy hotels, 5% cashback" ], [ "electronics", 5, "Apple Imagine/Tresor on SmartBuy, 5% cashback" ], [ "online", 5, "Brand vouchers on SmartBuy, 5% cashback" ], [ "zomato", 5, "Zepto voucher on SmartBuy, 5% cashback", 1e4 ], [ "zomato", 5, "Blinkit voucher on SmartBuy, 5% cashback", 2e3 ], [ "grocery", 5, "BigBasket voucher on SmartBuy, 5% cashback", 2e3 ] ].forEach((([e, t, i, r]) => a(n, e, [ Object.assign({
   r: t,
   via: i,
   p: {
    SBC: t
   },
   pt: 1
  }, r ? {
   cap: r
  } : {}) ]))), a(n, "rail", [ {
   r: 1,
   via: "IRCTC trains on SmartBuy, 1% cashback",
   p: {
    SBC: 1
   },
   pt: 1
  } ]), a(n, "medical", [ {
   r: 10,
   via: "PharmEasy on SmartBuy, 10% cashback",
   p: {
    SBC: 10
   },
   pt: 1,
   m: [ "pharmeasy" ],
   mo: 1
  } ]), a(n, "online", [ {
   r: 10,
   via: "IGP on SmartBuy, 10% cashback",
   p: {
    SBC: 10
   },
   pt: 1,
   m: [ "igp" ],
   mo: 1
  } ]));
 })), REDEEM.hdfcRG && (REDEEM.hdfcRG = REDEEM.hdfcRG.filter((e => !/^Cashback$/.test(e[0]))), 
 REDEEM.hdfcRG.push([ "Exclusive Gold Catalogue", "", "0.65", "Regalia Gold catalogue products" ], [ "Products and vouchers", "", "0.35", "" ], [ "Statement credit", "", "0.15", "Avoid; HDFC lists ₹0.15–0.20" ]), 
 REDEEM.hdfcRG.forEach((e => {
  /SmartBuy flights and hotels/.test(e[0]) && (e[3] = "Up to 70% of a booking; 50,000 points a month");
 })));
})(), (() => {
 const e = e => CARDS.find((a => a.id === e)), a = (e, a, n) => {
  e.r[a] || (e.r[a] = (e.r.offline || []).map((e => Object.assign({}, e)))), e.r[a].unshift(n);
 };
 [ "icicicoral", "icicirubyx", "icicisapphiro" ].forEach((n => {
  const t = e(n);
  t && (t.pools = t.pools || {}, t.pools.IS = {
   cap: 15e3,
   label: "iShop bonus pool, 15,000 points a month (8,000 a day)"
  }, [ [ "flights", 6, "iShop flights, 6X" ], [ "hotels", 12, "iShop hotels, 12X" ], [ "online", 6, "Tata CLiQ and other no-fee vouchers on iShop, 6X", 3e4 ], [ "electronics", 6, "Croma voucher on iShop, 6X, no fee", 1e5 ], [ "grocery", 6, "BigBasket voucher on iShop, 6X", 2e3 ] ].forEach((([e, n, i, r]) => a(t, e, Object.assign({
   r: 2 * n,
   via: i,
   p: {
    IS: 2 * (n - 1)
   },
   pt: 1
  }, r ? {
   cap: r
  } : {})))), t.notes = (t.notes || []).concat("iShop: 6X on flights and vouchers, 12X on hotels; bonus stops at 15,000 points a month. Amazon e-Pay, Flipkart and Swiggy vouchers carry a 2.5% card fee, so they are not used."));
 })), [ "amazonpay", "icicimmt" ].forEach((n => {
  const t = e(n);
  t && (t.pools = t.pools || {}, t.pools.ISC = {
   cap: 1100,
   label: "iShop cashback for co-branded cards, ₹1,100 a month (₹500 a day)"
  }, [ [ "flights", "iShop flights, 4% cashback" ], [ "hotels", "iShop hotels, 4% cashback" ], [ "online", "No-fee vouchers on iShop, 4% cashback", 3e4 ], [ "electronics", "Croma voucher on iShop, 4% cashback", 1e5 ], [ "grocery", "BigBasket voucher on iShop, 4% cashback", 2e3 ] ].forEach((([e, n, i]) => a(t, e, Object.assign({
   r: 4,
   via: n,
   p: {
    ISC: 4
   },
   pt: 1
  }, i ? {
   cap: i
  } : {})))), t.notes = (t.notes || []).concat("iShop gives co-branded ICICI cards 4% cashback on flights, hotels and vouchers, up to ₹1,100 a month."));
 }));
})(), (() => {
 const e = e => CARDS.find((a => a.id === e));
 [ "infinia", "dcb", "bizblack", "regalia" ].forEach((a => {
  const n = e(a);
  n && (n.notes = (n.notes || []).concat("Voucher limits on SmartBuy (GyFTR) each month: Amazon, Flipkart, Myntra, Swiggy Money and Zepto ₹10,000 each; Zomato, BigBasket and Blinkit ₹2,000 each. All voucher bonus shares one 3,000-point monthly cap inside the overall SmartBuy cap. Instead of points you can pick an instant discount (Insta Deals) with base points only."));
 }));
 const a = e("infinia");
 a && a.notes.push("HDFC's Flipkart voucher page also lists a 5% instant discount on top of 5X for Infinia, but its own savings figure counts only the points; check at checkout before relying on it.");
})(), (() => {
 const e = [ [ /Swiggy( Money)? voucher/i, [ "swiggy", "instamart", "dineout" ] ], [ /Zepto voucher/i, [ "zepto" ] ], [ /Zomato voucher/i, [ "zomato" ] ], [ /Blinkit voucher/i, [ "blinkit" ] ], [ /BigBasket voucher/i, [ "bigbasket" ] ], [ /Amazon (Shopping|e-Pay) voucher/i, [ "amazon" ] ], [ /Flipkart and Myntra vouchers/i, [ "flipkart", "myntra" ] ], [ /Flipkart voucher/i, [ "flipkart" ] ], [ /Croma voucher/i, [ "croma" ] ] ];
 CARDS.forEach((a => {
  for (const n in a.r) (a.r[n] || []).forEach((a => {
   if (!a.pt || a.m) return;
   const n = e.find((([e]) => e.test(a.via || "")));
   n && (a.m = n[1].slice());
  }));
 }));
})();


// Dated card terms: a card can carry dated: [{ from: "YYYY-MM-DD", set: { field: value } }]. Each change switches on by
// itself from that date (India time), on the server and in the browser alike, without a new release. Returns a key of the
// changes in force, which the search caches include so results worked out before a change are not reused after it.
function vmDated() {
 const d = "undefined" != typeof VM_TODAY && VM_TODAY ? VM_TODAY : new Date(Date.now() + 198e5).toISOString().slice(0, 10);
 if (vmDated.day === d) return vmDated.key;
 const on = [];
 CARDS.forEach((c => (c.dated || []).forEach((x => {
  x.from <= d && (x.done || (Object.assign(c, x.set), x.done = 1), on.push(c.id + "@" + x.from));
 }))));
 return vmDated.day = d, vmDated.key = on.join(",");
}

const AWARD_CHANGE = [ [ "Air India", "Maharaja Club", /Maharaja/, "25% of the points. Free for Platinum 2h+, Gold 7d+, Silver 30d+ before departure", "25%, paid in cash. Same free windows by tier" ], [ "Singapore Airlines", "KrisFlyer", /KrisFlyer/, "Saver USD 75; Advantage / Access USD 50", "Date: Saver USD 25, Advantage / Access free. Route or cabin USD 25 (partner flights USD 50)" ], [ "Air Canada", "Aeroplan", /Aeroplan/, "Standard CAD 150 online / 175 by phone; Economy Flex 75 / 125; Latitude free. Cancel 2h+ before departure", "Standard CAD 75 online / 100 by phone; Flex and Latitude free" ], [ "Air France-KLM", "Flying Blue", /Flying Blue/, "EUR 70 (Light: not allowed); Platinum / Ultimate free", "EUR 70 + fare difference; Platinum / Ultimate free (Light: not allowed)" ], [ "British Airways", "Club (Avios)", /British Airways/, "INR 3,220 (India departures) + INR 1,090 through the Service Centre (free for Gold). Cancel 24h+ before", "INR 3,220 (India departures) + INR 1,090 through the Service Centre (free for Gold)" ], [ "Qatar Airways", "Privilege Club", /Qatar/, "USD 25 (more than 24h) / USD 100 (3–24h); within 3h the Avios are lost. Gold / Platinum main member free", "USD 25 (more than 24h) / USD 100 (3–24h). Gold / Platinum main member free" ], [ "Etihad", "Etihad Guest (Saver, tickets from 19 Jun 2025)", /Etihad/, "Value / Comfort: 25% (more than 21d), 50% (8–21d), 75% (1–7d) of the fare; nothing back inside 24h. Deluxe: free more than 21d, else 25–75%. New 72h policy unclear", "AED 100 (more than 21d) / AED 200 (8–21d); not allowed inside 7d. Deluxe: free / AED 100 / AED 400; not inside 24h" ], [ "Cathay Pacific", "Asia Miles", /Asia Miles|Cathay/, "USD 120 or 17,000 miles; unused tickets only", "USD 50 or 7,500 miles (online)" ], [ "Emirates", "Skywards", /Emirates|Skywards/, "Saver USD 75; Flex Plus free", "Saver: first date change free, then USD 25; other changes USD 25; Flex Plus free" ], [ "Turkish Airlines", "Miles&Smiles", /Turkish/, "USD 70 international / TRY 150 domestic", "USD 70 international / TRY 150 domestic" ], [ "JAL", "Mileage Bank", /JAL/, "JPY 3,100", "Not allowed" ], [ "Qantas", "Frequent Flyer", /Qantas/, "6,000 points, 24h+ before departure", "5,000 points, 24h+ before departure" ], [ "Thai Airways", "Royal Orchid Plus", /Thai|Royal Orchid/, "Domestic USD 60; regional USD 125 / 10,000 miles; intercontinental USD 190 / 15,000 miles", "Domestic USD 16; international economy USD 85, business / first USD 120; Star Alliance USD 125" ], [ "Vietnam Airlines", "Lotusmiles", /Lotusmiles|Vietnam/, "Miles forfeited, taxes refunded; ask 3h+ before departure", "Fee not confirmed; ask 3h+ before departure" ], [ "Finnair", "Finnair Plus (Avios)", /Finnair/, "EUR 50, Avios redeposited; cancel 3h+ before departure", "EUR 50 + any new taxes and fees" ], [ "Lufthansa", "Miles & More", /Miles ?& ?More|Lufthansa/, "EUR 50 a ticket", "EUR 50 a person; date and time changes only" ], [ "Ethiopian", "ShebaMiles", /Ethiopian|Sheba/, "Domestic USD 25 / international USD 100; Platinum free; unused tickets only", "Date only: USD 20 domestic / USD 50 international. Free: Silver once, Gold twice, Platinum any" ], [ "EVA Air", "Infinity MileageLands", /EVA/, "Free online; USD 50 offline (Green); elite members waived", "Date or flight number free; route or class USD 50 (Silver and above free)" ], [ "Virgin Atlantic", "Flying Club", /Virgin/, "GBP 70 (UK departures) / USD 100 elsewhere; cancel 24h+ before departure. Inside 24h: no points or surcharges back", "GBP 70 (UK departures) / USD 100 elsewhere" ], [ "Avianca", "LifeMiles", /LifeMiles|Avianca/, "USD 50 single region / USD 200 multi-region; some awards non-refundable", "USD 210 (date changes only)" ], [ "Air Arabia", "Air Rewards (UAE)", /Air Arabia/, "Basic: no refund (credit, minimum AED 200); Value: AED 100 as credit / 300 as cash; Ultimate: free as credit / AED 200 as cash", "Basic: minimum AED 200; Value: one free (24h+); Ultimate: two free (8h+)" ], [ "Philippine Airlines", "Mabuhay Miles", /Mabuhay|Philippine/, "USD 30 a transaction", "Domestic USD 30 + PHP 1,000; international USD 40 / 50 + USD 30 reissue" ], [ "American Airlines", "AAdvantage", /AAdvantage|American/, "Free for an unused ticket; cancel before the first flight", "Free for eligible changes, plus any miles or tax difference" ], [ "Delta", "SkyMiles (US and Canada departures)", /Delta|SkyMiles/, "Non-Basic free; Basic 9,900–19,900 miles; cancel before departure", "Non-Basic free + fare difference; Basic: fee in miles by fare rules" ], [ "United", "MileagePlus", /United|MileagePlus/, "Free, miles redeposited", "Free, plus any fare or miles difference" ], [ "ANA", "Mileage Club (international and partner)", /\bANA\b/, "3,000 miles (India-issued); unused tickets; cancel before departure", "Date or flight change free; new flight: ANA 24h+ / partner 96h+, before the original departure" ] ], AWARD_CHANGE_SRC = "Programme fee terms as of November 2026; confirm with the airline before you change a ticket", AI_AWARD = {
 CCUIMF: [ 2500, 8e3, 9e3, 18e3, null ],
 CCUDAC: [ 4e3, 6e3, 7e3, 1e4, null ],
 CCUBBI: [ 4e3, 5500, 7e3, 16e3, null ],
 CCUBOM: [ 5e3, 14e3, 15e3, 25e3, null ],
 CCUDEL: [ 5e3, 12500, 13e3, 22e3, null ],
 CCUGAU: [ 5e3, 6500, null, 1e4, null ],
 CCUDIB: [ 6e3, 7500, 10500, 2e4, null ],
 CCUBLR: [ 7e3, 9500, 12e3, 2e4, null ],
 CCUPNQ: [ 9e3, null, null, null, null ],
 CCUIXC: [ 8500, 11e3, 14e3, 22e3, null ],
 CCUKTM: [ 9e3, 1e4, 12e3, 16e3, null ],
 CCUIXZ: [ 7e3, null, null, 17e3, null ],
 BOMGOX: [ 2500, 11e3, null, 15e3, null ],
 BOMPNQ: [ 3e3, 7e3, 8e3, 14e3, null ],
 BOMGOI: [ 3e3, 9500, 1e4, 15e3, null ],
 BOMHYD: [ 3500, 7500, 8e3, 14e3, null ],
 BOMBLR: [ 4e3, 12e3, 12e3, 19e3, null ],
 BOMAMD: [ 4e3, 9500, 1e4, 12e3, null ],
 BOMIDR: [ 4e3, 9e3, 1e4, 16e3, null ],
 BOMUDR: [ 4e3, 11500, 12e3, 17e3, null ],
 BOMVGA: [ 4e3, 9500, 1e4, 17e3, null ],
 BOMCJB: [ 4500, 12e3, 13e3, 19e3, null ],
 BOMVTZ: [ 6500, null, null, null, null ],
 BOMDEL: [ 5e3, 14e3, 15e3, 2e4, null ],
 BOMCCU: [ 5e3, 14e3, 15e3, 25e3, null ],
 BOMVNS: [ 5e3, 11500, 12e3, 23e3, null ],
 BOMATQ: [ 5500, 11e3, 12e3, 21e3, null ],
 BOMIXC: [ 5500, 11500, 12e3, 19e3, null ],
 BOMJDH: [ 5500, 12e3, 13e3, 2e4, null ],
 BOMCOK: [ 5500, 15e3, 16e3, 23e3, null ],
 BOMDED: [ 6e3, 14e3, 15e3, 27e3, null ],
 BOMTRV: [ 6500, 13500, 14e3, 19e3, null ],
 BOMSXR: [ 7500, 22500, 2e4, 28e3, null ],
 BOMBBI: [ 8e3, null, null, 18e3, null ],
 BOMIXZ: [ 8500, 11e3, 14e3, 22e3, null ],
 BOMCMB: [ 1e4, 25e3, 3e4, 4e4, null ],
 BOMDAC: [ 1e4, 25e3, 3e4, 4e4, null ],
 BOMIXJ: [ 1e4, 13e3, 14500, 2e4, null ],
 BOMMLE: [ 1e4, 25e3, 3e4, 4e4, null ],
 BOMMCT: [ 12e3, null, null, 5e4, null ],
 BOMAUH: [ 12e3, 3e4, null, 5e4, null ],
 BOMBKK: [ 12e3, 4e4, 45e3, 5e4, null ],
 BOMDMM: [ 12e3, 3e4, 4e4, 5e4, null ],
 BOMDOH: [ 12e3, 3e4, 4e4, 5e4, null ],
 BOMDXB: [ 12e3, 3e4, 4e4, 5e4, null ],
 BOMJED: [ 12e3, 3e4, 4e4, 5e4, null ],
 BOMMRU: [ 12e3, 3e4, 4e4, 5e4, null ],
 BOMRUH: [ 12e3, 3e4, 4e4, 5e4, null ],
 BOMSHJ: [ 12e3, 17e3, null, 5e4, null ],
 BOMSIN: [ 12e3, 4e4, 45e3, 5e4, null ],
 BOMKTM: [ 13e3, 15e3, 2e4, 26e3, null ],
 BOMKWI: [ 12e3, null, null, null, null ],
 BOMHKG: [ 24e3, 32e3, 38e3, 56e3, null ],
 BOMPVG: [ 24e3, 32e3, 38e3, 56e3, null ],
 BOMDPS: [ 25e3, 35e3, 4e4, 6e4, null ],
 BOMCDG: [ 34e3, 44e3, 55e3, 9e4, null ],
 BOMFRA: [ 35e3, 7e4, 85e3, 1e5, null ],
 BOMLHR: [ 35e3, 7e4, 85e3, 1e5, null ],
 BOMJFK: [ 4e4, 9e4, 1e5, 13e4, null ],
 BOMEWR: [ 4e4, 9e4, 1e5, 13e4, null ],
 BOMSFO: [ 4e4, 9e4, 1e5, 13e4, null ],
 BOMMEL: [ 5e4, 6e4, 7e4, 1e5, null ],
 HYDGOX: [ 2500, 8e3, null, 14e3, null ],
 HYDTIR: [ 2500, 8e3, 9e3, 11e3, null ],
 HYDBOM: [ 3500, 7500, 8e3, 14e3, null ],
 HYDBLR: [ 3500, 1e4, 1e4, 13e3, null ],
 HYDPNQ: [ 4500, null, null, 13e3, null ],
 HYDVTZ: [ 4500, null, null, 14e3, null ],
 HYDMAA: [ 4500, 5500, 8500, 18e3, null ],
 HYDDEL: [ 5e3, 13500, 14e3, 2e4, null ],
 HYDGAU: [ 7500, 1e4, 12500, 2e4, null ],
 HYDIXC: [ 8500, 11e3, 14e3, 22e3, null ],
 HYDDXB: [ 12e3, 3e4, null, 5e4, null ],
 HYDDOH: [ 2e4, 24e3, 3e4, 45e3, null ],
 HYDRUH: [ 21e3, 24e3, 26e3, 34e3, null ],
 HYDJED: [ 12e3, null, null, 5e4, null ],
 MAABLR: [ 1500, 8e3, 8e3, 14e3, null ],
 MAACJB: [ 3500, null, 9e3, 14e3, null ],
 MAAHYD: [ 4500, 5500, 8500, 18e3, null ],
 MAAAMD: [ 5e3, 7e3, 12e3, 25e3, null ],
 MAADEL: [ 6e3, 14500, 15e3, 24e3, null ],
 MAAGAU: [ 9e3, 11500, null, 22e3, null ],
 MAACMB: [ 1e4, 25e3, 3e4, 4e4, null ],
 MAAIXZ: [ 10500, 12500, 15e3, 22e3, null ],
 MAADXB: [ 12e3, 3e4, 4e4, 5e4, null ],
 MAASIN: [ 12e3, 4e4, 45e3, 5e4, null ],
 MAAKWI: [ 21e3, 24e3, 26e3, 33e3, null ],
 MAADOH: [ 23e3, 25e3, 31e3, 49e3, null ],
 DELATQ: [ 3e3, 9e3, 1e4, 12e3, null ],
 DELIXC: [ 3e3, 9e3, 1e4, 14e3, null ],
 DELAMD: [ 3500, 9e3, 1e4, 17e3, null ],
 DELLKO: [ 3500, 9500, 1e4, 12e3, null ],
 DELDED: [ 3500, 8e3, 9e3, 12e3, null ],
 DELIDR: [ 4e3, 8500, 9e3, 14e3, null ],
 DELVNS: [ 4e3, 11e3, 12e3, 14e3, null ],
 DELIXU: [ 4500, 9e3, 1e4, 2e4, null ],
 DELJDH: [ 4500, 11e3, 12e3, 14e3, null ],
 DELUDR: [ 4500, 9500, 1e4, 15e3, null ],
 DELBOM: [ 5e3, 14e3, 15e3, 2e4, null ],
 DELHYD: [ 5e3, 13500, 14e3, 2e4, null ],
 DELGOI: [ 5e3, 12500, 13e3, 25e3, null ],
 DELGOX: [ 5e3, 12500, 13e3, 25e3, null ],
 DELIXJ: [ 5e3, 12e3, null, 16e3, null ],
 DELCCU: [ 5e3, 12500, 13e3, 22e3, null ],
 DELNAG: [ 5e3, 1e4, 11e3, 2e4, null ],
 DELPAT: [ 5e3, 13e3, 14e3, 17e3, null ],
 DELPNQ: [ 6e3, 12500, 14e3, 23e3, null ],
 DELMAA: [ 6e3, 14500, 15e3, 24e3, null ],
 DELGAU: [ 6e3, 12500, 13e3, 28e3, null ],
 DELVGA: [ 6e3, 11e3, 12e3, 23e3, null ],
 DELVTZ: [ 6e3, 13e3, 14e3, 23e3, null ],
 DELBBI: [ 6500, 12500, 13e3, 19e3, null ],
 DELBLR: [ 7e3, 13500, 14e3, 25e3, null ],
 DELSXR: [ 7e3, 12500, 13e3, 14e3, null ],
 DELTRV: [ 7e3, 15e3, 16e3, 32e3, null ],
 DELCJB: [ 7500, 13500, 14e3, 25e3, null ],
 DELDIB: [ 8e3, null, null, 22e3, null ],
 DELIXL: [ 7500, 13500, 16e3, 17e3, null ],
 DELCOK: [ 8500, 14500, 15e3, 26e3, null ],
 DELCMB: [ 1e4, 25e3, 3e4, 4e4, null ],
 DELDAC: [ 1e4, 25e3, 3e4, 4e4, null ],
 DELKTM: [ 1e4, 25e3, 3e4, 4e4, null ],
 DELMLE: [ 1e4, 25e3, 3e4, 4e4, null ],
 DELIXZ: [ 1e4, 21500, 23e3, 3e4, null ],
 DELIMF: [ 1e4, null, null, 24e3, null ],
 DELBKK: [ 12e3, 4e4, 45e3, 5e4, null ],
 DELDPS: [ 12e3, 4e4, 45e3, 5e4, null ],
 DELDOH: [ 12e3, 3e4, 4e4, 5e4, null ],
 DELDXB: [ 12e3, 3e4, 4e4, 5e4, null ],
 DELSGN: [ 12e3, 4e4, 45e3, 5e4, null ],
 DELJED: [ 12e3, 3e4, 4e4, 5e4, null ],
 DELKUL: [ 12e3, 4e4, 45e3, 5e4, null ],
 DELMNL: [ 12e3, 4e4, 45e3, 5e4, null ],
 DELNBO: [ 12e3, 3e4, 4e4, 5e4, null ],
 DELHKT: [ 12e3, 4e4, 45e3, 5e4, null ],
 DELRUH: [ 12e3, 3e4, 4e4, 5e4, null ],
 DELSIN: [ 12e3, 4e4, 45e3, 5e4, null ],
 DELTIR: [ 12e3, 14e3, 17500, 28e3, null ],
 DELSHJ: [ 12e3, null, null, 5e4, null ],
 DELAUH: [ 12e3, null, null, 5e4, null ],
 DELMCT: [ 12e3, null, null, 5e4, null ],
 DELKWI: [ 17e3, 2e4, 24e3, 35e3, null ],
 DELDMM: [ 12e3, null, null, 5e4, null ],
 DELHAN: [ 3e4, null, 75e3, 9e4, null ],
 DELRGN: [ 24e3, 29500, 3e4, 33e3, null ],
 DELHKG: [ 3e4, 7e4, 75e3, 9e4, null ],
 DELMRU: [ 3e4, 36e3, 45e3, 74e3, null ],
 DELICN: [ 3e4, 7e4, 75e3, 9e4, null ],
 DELHND: [ 3e4, 7e4, 75e3, 9e4, null ],
 DELPVG: [ 3e4, 7e4, 75e3, 9e4, null ],
 DELSVO: [ 33e3, 4e4, 51e3, 85e3, null ],
 DELFRA: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELLHR: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELMXP: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELCDG: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELFCO: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELTLV: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELNRT: [ 35e3, 43e3, 54e3, 87e3, null ],
 DELVIE: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELZRH: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELAMS: [ 35e3, 7e4, 85e3, 1e5, null ],
 DELORD: [ 4e4, 9e4, 1e5, 13e4, null ],
 DELMEL: [ 4e4, 9e4, 1e5, 13e4, null ],
 DELJFK: [ 4e4, 9e4, 1e5, 13e4, null ],
 DELEWR: [ 4e4, 9e4, 1e5, 13e4, null ],
 DELSFO: [ 4e4, 9e4, 1e5, 13e4, null ],
 DELSYD: [ 4e4, 9e4, 1e5, 13e4, null ],
 DELIAD: [ 4e4, 9e4, 1e5, 13e4, null ],
 DELLGW: [ 43e3, 5e4, 67500, 12e4, null ],
 DELYYZ: [ 5e4, 1e5, 11e4, 13e4, null ],
 DELYVR: [ 5e4, 1e5, 11e4, 13e4, null ],
 DELDFW: [ 7e4, 9e4, 117500, 2e5, null ],
 DELLAX: [ 75e3, 1e5, 12e4, 18e4, null ],
 DELSEA: [ 75e3, 1e5, 12e4, 18e4, null ],
 BLRMAA: [ 1500, 8e3, null, 14e3, null ],
 BLRHYD: [ 3500, 1e4, null, 13e3, null ],
 BLRCJB: [ 7e3, null, null, null, null ],
 BLRCOK: [ 4e3, null, null, 9e3, null ],
 BLRTRV: [ 4e3, null, null, 13e3, null ],
 BLRBOM: [ 4e3, 12e3, 12e3, 19e3, null ],
 BLRPNQ: [ 5500, null, null, 14e3, null ],
 BLRAMD: [ 4500, 12500, null, 2e4, null ],
 BLRUDR: [ 5e3, 11500, 12e3, 19e3, null ],
 BLRIXC: [ 6e3, 16500, null, 24e3, null ],
 BLRDEL: [ 7e3, 13500, 14e3, 25e3, null ],
 BLRCCU: [ 5e3, null, null, 25e3, null ],
 BLRIDR: [ 7e3, null, null, 17e3, null ],
 BLRLKO: [ 6500, null, null, 2e4, null ],
 BLRVNS: [ 7500, 1e4, null, 18e3, null ],
 BLRBBI: [ 5500, null, null, 17e3, null ],
 BLRMLE: [ 8e3, 1e4, 13e3, 22e3, null ],
 BLRDED: [ 8e3, 15e3, null, 26e3, null ],
 BLRGAU: [ 1e4, null, null, 24e3, null ],
 BLRSXR: [ 10500, null, null, 21e3, null ],
 BLRIXZ: [ 7500, null, null, 19e3, null ],
 BLRSIN: [ 12e3, 4e4, 45e3, 5e4, null ],
 BLRDXB: [ 12e3, null, null, 5e4, null ],
 BLRDOH: [ 12e3, null, null, 5e4, null ],
 BLRPVG: [ 24e3, 32e3, 38e3, 56e3, null ],
 BLRLHR: [ 35e3, 7e4, 85e3, 1e5, null ],
 BLRSFO: [ 4e4, 9e4, 1e5, 13e4, null ],
 DELBHO: [ 3e3, null, 1e4, 16e3, null ],
 ATQBHX: [ 35e3, null, 85e3, 1e5, null ],
 AUHBLR: [ 12e3, null, null, 5e4, null ],
 AUHGOX: [ 12e3, null, null, null, null ],
 AUHGAU: [ 12e3, null, null, null, null ],
 AUHHYD: [ 12e3, null, null, 5e4, null ],
 AUHCNN: [ 12e3, null, null, 5e4, null ],
 AUHCOK: [ 12e3, null, null, 5e4, null ],
 AUHCCJ: [ 12e3, null, null, 5e4, null ],
 AUHNMI: [ 12e3, null, null, null, null ],
 AUHPNQ: [ 12e3, null, null, 5e4, null ],
 AUHTRV: [ 12e3, null, null, 5e4, null ],
 AUHATQ: [ 12e3, null, null, null, null ],
 IXACCU: [ 4500, null, null, 1e4, null ],
 AMDLGW: [ 35e3, null, 85e3, 1e5, null ],
 AANCCJ: [ 12e3, null, null, 5e4, null ],
 ATQLGW: [ 35e3, null, 85e3, 1e5, null ],
 ATQDXB: [ 12e3, null, null, 5e4, null ],
 ATQSHJ: [ 12e3, null, null, 5e4, null ],
 AYJDEL: [ 3e3, null, null, 13e3, null ],
 IXBBLR: [ 8e3, null, null, 24e3, null ],
 IXBDEL: [ 5500, null, null, 17e3, null ],
 IXBDIB: [ 4e3, null, null, 9e3, null ],
 IXBHYD: [ 7e3, null, null, 2e4, null ],
 IXBCCU: [ 3500, null, null, 1e4, null ],
 BAHCNN: [ 12e3, null, null, 5e4, null ],
 BAHCOK: [ 12e3, null, null, 5e4, null ],
 BAHCCJ: [ 12e3, null, null, 5e4, null ],
 BAHIXE: [ 12e3, null, null, 5e4, null ],
 BAHTRV: [ 12e3, null, null, null, null ],
 BKKBLR: [ 12e3, null, null, 5e4, null ],
 BKKCOK: [ 12e3, null, null, null, null ],
 BKKPNQ: [ 12e3, null, null, 5e4, null ],
 BKKVNS: [ 12e3, null, null, 5e4, null ],
 BKKVTZ: [ 12e3, null, null, null, null ],
 BLRGOI: [ 2500, null, null, 9e3, null ],
 BLRDMM: [ 12e3, null, null, 5e4, null ],
 BLRGOX: [ 2500, null, null, 13e3, null ],
 BLRGWL: [ 6e3, null, null, 2e4, null ],
 BLRJAI: [ 7e3, null, null, 21e3, null ],
 BLRJED: [ 12e3, null, null, 5e4, null ],
 BLRJDH: [ 7500, null, null, 2e4, null ],
 BLRCNN: [ 3500, null, null, 1e4, null ],
 BLRKTM: [ 12e3, null, null, 5e4, null ],
 BLRCCJ: [ 2e3, null, null, 8e3, null ],
 BLRKWI: [ 12e3, null, null, 5e4, null ],
 BLRIXM: [ 6500, null, null, null, null ],
 BLRIXE: [ 2500, null, null, 1e4, null ],
 BLRNAG: [ 5e3, null, null, 14e3, null ],
 BLRNMI: [ 5500, null, null, 16e3, null ],
 BLRPAT: [ 8500, null, null, 2e4, null ],
 BLRHKT: [ 12e3, null, null, null, null ],
 BLRIXR: [ 8e3, null, null, 18e3, null ],
 BLRRUH: [ 12e3, null, null, 5e4, null ],
 BLRSTV: [ 6e3, null, null, 18e3, null ],
 BLRTRZ: [ 2500, null, null, 1e4, null ],
 BLRVGA: [ 4e3, null, null, 14e3, null ],
 BLRVTZ: [ 4500, null, null, 14e3, null ],
 BHOBOM: [ 4500, null, 11e3, 16e3, null ],
 BHONMI: [ 7e3, null, null, null, null ],
 BBIIXZ: [ 8e3, null, null, null, null ],
 BBIPNQ: [ 8500, null, null, 2e4, null ],
 BHJBOM: [ 5e3, null, 11e3, 17e3, null ],
 BHJDEL: [ 5500, null, 13e3, 2e4, null ],
 BHXDEL: [ 35e3, null, 85e3, 1e5, null ],
 IXCSHJ: [ 12e3, null, null, null, null ],
 MAAPNQ: [ 5500, null, null, 17e3, null ],
 MAABOM: [ 4500, null, 13e3, 19e3, null ],
 MAACCU: [ 6500, null, null, 2e4, null ],
 MAAIXM: [ 4e3, null, 11e3, 14e3, null ],
 CPHDEL: [ 35e3, null, 85e3, 1e5, null ],
 DMMTRV: [ 12e3, null, null, 5e4, null ],
 DMMCCJ: [ 12e3, null, null, 5e4, null ],
 DELHSR: [ 5e3, null, 12e3, 2e4, null ],
 DELHWR: [ 3e3, null, 1e4, 12e3, null ],
 DELJAI: [ 2500, null, 7e3, 12e3, null ],
 DELJSA: [ 4500, null, 12e3, 14e3, null ],
 DELRPR: [ 5e3, null, 14e3, 16e3, null ],
 DELHJR: [ 4500, null, 12e3, 14e3, null ],
 DELIXE: [ 7e3, null, null, 21e3, null ],
 DELNMI: [ 5500, null, null, 18e3, null ],
 DELIXR: [ 6500, null, null, 18e3, null ],
 DELSTV: [ 6500, null, null, 14e3, null ],
 DELBDQ: [ 4e3, null, 1e4, 2e4, null ],
 DIBGAU: [ 2e3, null, null, 1e4, null ],
 DMUGAU: [ 1500, null, null, 1e4, null ],
 DOHIXE: [ 12e3, null, null, 5e4, null ],
 DOHTRV: [ 12e3, null, null, 5e4, null ],
 DOHCNN: [ 12e3, null, null, 5e4, null ],
 DOHCOK: [ 12e3, null, null, null, null ],
 DOHCCJ: [ 12e3, null, null, 5e4, null ],
 DXBGOI: [ 12e3, null, null, 5e4, null ],
 DXBGAU: [ 12e3, null, null, null, null ],
 DXBJAI: [ 12e3, null, null, 5e4, null ],
 DXBLKO: [ 12e3, null, null, 5e4, null ],
 DXBIXE: [ 12e3, null, null, 5e4, null ],
 DXBSTV: [ 12e3, null, null, 5e4, null ],
 DXBTRV: [ 12e3, null, null, 5e4, null ],
 DXBTRZ: [ 12e3, null, null, 5e4, null ],
 DXBCNN: [ 12e3, null, null, 5e4, null ],
 DXBCOK: [ 12e3, null, null, null, null ],
 DXBCCJ: [ 12e3, null, null, 5e4, null ],
 GAUJAI: [ 8e3, null, null, 22e3, null ],
 HSRBOM: [ 3e3, null, 9e3, 14e3, null ],
 HYDIXE: [ 8500, null, null, null, null ],
 HYDNMI: [ 5500, null, null, 16e3, null ],
 HYDVGA: [ 2500, null, null, 1e4, null ],
 HYDCOK: [ 6500, null, null, null, null ],
 HYDCCJ: [ 5e3, null, null, null, null ],
 HYDHKT: [ 12e3, null, null, 5e4, null ],
 IDRSHJ: [ 12e3, null, null, 5e4, null ],
 JAIBOM: [ 5e3, null, 13e3, 17e3, null ],
 JSABOM: [ 5500, null, 13e3, 2e4, null ],
 JGABOM: [ 5500, null, 13e3, 18e3, null ],
 JEDCNN: [ 12e3, null, null, 5e4, null ],
 JEDCCJ: [ 12e3, null, null, 5e4, null ],
 JEDIXE: [ 12e3, null, null, 5e4, null ],
 CNNKWI: [ 12e3, null, null, 5e4, null ],
 CNNMCT: [ 12e3, null, null, 5e4, null ],
 CNNRKT: [ 12e3, null, null, 5e4, null ],
 CNNRUH: [ 12e3, null, null, 5e4, null ],
 CNNSHJ: [ 12e3, null, null, 5e4, null ],
 CNNTRV: [ 2500, null, null, 9e3, null ],
 CNNBOM: [ 6e3, null, null, null, null ],
 COKKWI: [ 12e3, null, null, 5e4, null ],
 COKMCT: [ 12e3, null, null, 5e4, null ],
 COKPNQ: [ 6e3, null, null, 14e3, null ],
 COKRKT: [ 12e3, null, null, 5e4, null ],
 COKSLL: [ 12e3, null, null, 5e4, null ],
 COKSHJ: [ 12e3, null, null, 5e4, null ],
 CCJKWI: [ 12e3, null, null, 5e4, null ],
 CCJMCT: [ 12e3, null, null, 5e4, null ],
 CCJRKT: [ 12e3, null, null, 5e4, null ],
 CCJRUH: [ 12e3, null, null, 5e4, null ],
 CCJSLL: [ 12e3, null, null, 5e4, null ],
 CCJSHJ: [ 12e3, null, null, 5e4, null ],
 KWIIXE: [ 12e3, null, null, 5e4, null ],
 LKORKT: [ 12e3, null, null, 5e4, null ],
 LKORUH: [ 12e3, null, null, 5e4, null ],
 LKOBOM: [ 5e3, null, 12e3, 23e3, null ],
 IXEMCT: [ 12e3, null, null, 5e4, null ],
 IXERKT: [ 12e3, null, null, null, null ],
 IXETRV: [ 5e3, null, null, 17e3, null ],
 IXEBOM: [ 6500, null, null, 17e3, null ],
 BOMHND: [ 3e4, null, 75e3, 9e4, null ],
 BOMNAG: [ 4e3, null, 12e3, 16e3, null ],
 BOMPAT: [ 7e3, null, 15e3, 19e3, null ],
 BOMYYZ: [ 5e4, null, 11e4, 13e4, null ],
 BOMIXR: [ 8e3, null, null, 18e3, null ],
 BOMBDQ: [ 3500, null, 8e3, 11e3, null ],
 MCTTRV: [ 12e3, null, null, 5e4, null ],
 MCTTRZ: [ 12e3, null, null, 5e4, null ],
 SHJTRV: [ 12e3, null, null, 5e4, null ],
 SHJTRZ: [ 12e3, null, null, 5e4, null ],
 SHJVNS: [ 12e3, null, null, 5e4, null ],
 SHJVGA: [ 12e3, null, null, 5e4, null ],
 SINTRZ: [ 12e3, null, null, 5e4, null ]
}, AI_AWARD_SRC = "https://www.airindia.com/", AIRPORTS = (() => {
 const e = {};
 return "AAA-17.35,-145.51,PF,OC;AAC31.06,33.83,EG,AS;AAE36.83,7.81,DZ,AF;AAL57.09,9.85,DK,EU;AAN24.26,55.61,AE,AS;AAP-0.37,117.25,ID,AS;AAR56.3,10.62,DK,EU;AAT47.75,88.09,CN,AS;AAX-19.56,-46.96,BR,SA;AAY16.19,52.17,YE,AS;ABA53.74,91.39,RU,AS;ABB6.2,6.67,NG,AF;ABD30.37,48.23,IR,AS;ABE40.65,-75.44,US,NA;ABI32.41,-99.68,US,NA;ABJ5.26,-3.93,CI,AF;ABK6.73,44.24,ET,AF;ABL67.11,-157.86,US,NA;ABQ35.04,-106.61,US,NA;ABR45.45,-98.42,US,NA;ABS22.38,31.61,EG,AF;ABT20.3,41.64,SA,AS;ABV9.01,7.26,NG,AF;ABX-36.07,146.96,AU,OC;ABY31.53,-84.2,US,NA;ABZ57.2,-2.2,GB,EU;ACA16.76,-99.75,MX,NA;ACC5.61,-0.17,GH,AF;ACE28.95,-13.61,ES,AF;ACH47.49,9.56,CH,EU;ACI49.71,-2.21,GG,EU;ACK41.25,-70.06,US,NA;ACT31.61,-97.23,US,NA;ACV40.98,-124.11,US,NA;ACX25.08,104.96,CN,AS;ACY39.46,-74.58,US,NA;ADB38.29,27.16,TR,AS;ADD8.98,38.8,ET,AF;ADE12.83,45.03,YE,AS;ADF37.73,38.47,TR,AS;ADJ31.97,35.99,JO,AS;ADK51.88,-176.64,US,NA;ADL-34.95,138.53,AU,OC;ADQ57.75,-152.49,US,NA;ADU38.33,48.42,IR,AS;ADZ12.58,-81.71,CO,NA;AEB23.72,106.96,CN,AS;AEP-34.56,-58.42,AR,SA;AER43.45,39.96,RU,EU;AES62.56,6.11,NO,EU;AEU25.88,55.03,IR,AS;AEX31.33,-92.55,US,NA;AEY65.66,-18.07,IS,EU;AFA-34.59,-68.4,AR,SA;AFL-9.87,-56.11,BR,SA;AFZ36.17,57.6,IR,AS;AGA30.32,-9.41,MA,AF;AGH56.3,12.85,SE,EU;AGP36.68,-4.5,ES,EU;AGR27.16,77.96,IN,AS;AGS33.37,-81.96,US,NA;AGT-25.46,-54.84,PY,SA;AGU21.7,-102.32,MX,NA;AGX10.82,72.18,IN,AS;AHA22.99,83.2,IN,AS;AHB18.24,42.66,SA,AS;AHE-14.43,-146.26,PF,OC;AHO40.63,8.29,IT,EU;AHU35.18,-3.84,MA,AF;AIA42.05,-102.8,US,NA;AIN70.64,-159.99,US,NA;AJA41.92,8.8,FR,EU;AJF29.78,40.1,SA,AS;AJI39.66,43.03,TR,AS;AJL23.84,92.62,IN,AS;AJN-12.13,44.43,KM,AF;AJR65.59,19.28,SE,EU;AJU-10.98,-37.07,BR,SA;AKF24.18,23.31,LY,AF;AKJ43.67,142.45,JP,AS;AKL-37.01,174.79,NZ,OC;AKN58.68,-156.65,US,NA;AKP68.13,-151.74,US,NA;AKR7.25,5.3,NG,AF;AKU41.26,80.29,CN,AS;AKX50.25,57.2,KZ,AS;AKY20.13,92.87,MM,AS;ALA43.35,77.04,KZ,AS;ALB42.75,-73.8,US,NA;ALC38.28,-0.56,ES,EU;ALF69.98,23.37,NO,EU;ALG36.69,3.21,DZ,AF;ALH-34.94,117.81,AU,OC;ALO42.56,-92.4,US,NA;ALP36.18,37.23,SY,AS;ALS37.43,-105.87,US,NA;ALW46.09,-118.29,US,NA;AMA35.22,-101.71,US,NA;AMD23.08,72.63,IN,AS;AMH6.04,37.59,ET,AF;AMM31.72,35.99,JO,AS;AMQ-3.71,128.09,ID,AS;AMS52.31,4.76,NL,EU;AMV69.76,61.56,RU,EU;ANC61.18,-149.99,US,NA;ANF-23.45,-70.45,CL,SA;ANI61.58,-159.54,US,NA;ANR51.19,4.46,BE,EU;ANU17.14,-61.79,AG,NA;ANV62.65,-160.19,US,NA;ANX69.3,16.14,NO,EU;AOE39.81,30.52,TR,AS;AOG41.11,122.85,CN,AS;AOI43.62,13.36,IT,EU;AOJ40.73,140.69,JP,AS;AOK35.42,27.15,GR,EU;AOO40.3,-78.32,US,NA;AOR6.19,100.4,MY,AS;APL-15.11,39.28,MZ,AF;APN45.08,-83.56,US,NA;APO7.81,-76.72,CO,SA;APW-13.83,-172.01,WS,OC;AQA-21.81,-48.13,BR,SA;AQG30.58,117.05,CN,AS;AQI28.34,46.13,SA,AS;AQJ29.61,35.02,JO,AS;AQP-16.34,-71.57,PE,SA;ARC68.11,-145.58,US,NA;ARH64.6,40.72,RU,EU;ARI-18.35,-70.34,CL,SA;ARK-3.37,36.63,TZ,AF;ARM-30.53,151.62,AU,OC;ARN59.65,17.93,SE,EU;ART43.99,-76.02,US,NA;ARU-21.14,-50.42,BR,SA;ARW46.18,21.26,RO,EU;ASB37.99,58.36,TM,AS;ASD24.7,-77.8,BS,NA;ASE39.22,-106.87,US,NA;ASF46.28,48.01,RU,AS;ASI-7.97,-14.39,SH,AF;ASJ28.43,129.71,JP,AS;ASM15.29,38.91,ER,AF;ASO10.02,34.59,ET,AF;ASP-23.81,133.9,AU,OC;ASR38.77,35.5,TR,AS;ASU-25.24,-57.52,PY,SA;ASV-2.64,37.25,KE,AF;ASW23.96,32.82,EG,AF;ATC24.63,-75.67,BS,NA;ATH37.94,23.94,GR,EU;ATK70.47,-157.44,US,NA;ATL33.64,-84.43,US,NA;ATM-3.25,-52.25,BR,SA;ATQ31.71,74.8,IN,AS;ATW44.26,-88.52,US,NA;ATY44.91,-97.15,US,NA;ATZ27.05,31.01,EG,AF;AUA12.5,-70.01,AW,NA;AUC7.07,-70.74,CO,SA;AUG44.32,-69.8,US,NA;AUH24.44,54.65,AE,AS;AUQ-9.77,-139.01,PF,OC;AUR44.89,2.42,FR,EU;AUS30.2,-97.66,US,NA;AUX-7.23,-48.24,BR,SA;AVA26.26,105.87,CN,AS;AVK46.25,102.8,MN,AS;AVL35.44,-82.54,US,NA;AVN43.91,4.9,FR,EU;AVP41.34,-75.72,US,NA;AVR20.81,77.72,IN,AS;AVV-38.04,144.47,AU,OC;AWA7.1,38.4,ET,AF;AWK19.28,166.64,UM,OC;AWZ31.34,48.76,IR,AS;AXA18.2,-63.05,AI,NA;AXD40.86,25.96,GR,EU;AXF38.75,105.58,CN,AS;AXJ32.48,130.16,JP,AS;AXM4.45,-75.77,CO,SA;AXP22.44,-73.97,BS,NA;AXR-15.25,-146.62,PF,OC;AXT39.62,140.22,JP,AS;AXU14.15,38.77,ET,AF;AYJ26.75,82.16,IN,AS;AYP-13.15,-74.2,PE,SA;AYQ-25.19,130.98,AU,OC;AYT36.9,30.8,TR,AS;AZA33.31,-111.65,US,NA;AZD31.9,54.28,IR,AS;AZN40.73,72.29,UZ,AS;AZO42.23,-85.55,US,NA;AZR27.84,-0.19,DZ,AF;AZS19.27,-69.74,DO,NA;BAH26.27,50.64,BH,AS;BAL37.93,41.12,TR,AS;BAQ10.89,-74.78,CO,SA;BAR19.14,110.45,CN,AS;BAV40.56,110.0,CN,AS;BAX53.36,83.54,RU,AS;BAY47.66,23.46,RO,EU;BBA-45.92,-71.69,CL,SA;BBI20.25,85.81,IN,AS;BBK-17.83,25.17,BW,AF;BBM13.1,103.22,KH,AS;BBN3.73,115.48,MY,AS;BBO10.39,44.94,SO,AF;BBQ17.62,-61.8,AG,NA;BBU44.5,26.1,RO,EU;BCA20.37,-74.51,CU,NA;BCD10.78,123.02,PH,AS;BCH-8.49,126.4,TL,AS;BCI-23.57,145.3,AU,OC;BCM46.52,26.91,RO,EU;BCN41.3,2.08,ES,EU;BCO5.75,36.56,ET,AF;BCU10.48,9.74,NG,AF;BDA32.36,-64.68,BM,NA;BDB-24.91,152.32,AU,OC;BDH26.53,54.82,IR,AS;BDJ-3.44,114.76,ID,AS;BDL41.94,-72.69,US,NA;BDO-6.9,107.58,ID,AS;BDQ22.34,73.23,IN,AS;BDS40.66,17.95,IT,EU;BDT4.25,20.98,CD,AF;BDU69.06,18.54,NO,EU;BEB57.48,-7.36,GB,EU;BED42.47,-71.29,US,NA;BEF11.99,-83.77,NI,NA;BEG44.82,20.31,RS,EU;BEJ2.15,117.43,ID,AS;BEK28.42,79.45,IN,AS;BEL-1.38,-48.48,BR,SA;BEM32.4,-6.32,MA,AF;BEN32.1,20.27,LY,AF;BER52.36,13.5,DE,EU;BES48.45,-4.42,FR,EU;BET60.78,-161.84,US,NA;BEU-24.35,139.46,AU,OC;BEW-19.8,34.91,MZ,AF;BEY33.82,35.49,LB,AS;BFD41.8,-78.64,US,NA;BFF41.87,-103.6,US,NA;BFI47.53,-122.3,US,NA;BFJ27.27,105.47,CN,AS;BFL35.43,-119.06,US,NA;BFN-29.09,26.3,ZA,AF;BFS54.66,-6.22,GB,EU;BFV15.23,103.25,TH,AS;BFY33.17,117.06,CN,AS;BGA7.13,-73.18,CO,SA;BGC41.86,-6.71,PT,EU;BGF4.4,18.52,CF,AF;BGG38.86,40.59,TR,AS;BGI13.07,-59.49,BB,NA;BGM42.21,-75.98,US,NA;BGO60.29,5.22,NO,EU;BGR44.81,-68.83,US,NA;BGW33.26,44.23,IQ,AS;BGY45.67,9.71,IT,EU;BHB44.45,-68.36,US,NA;BHD54.62,-5.87,GB,EU;BHE-41.52,173.87,NZ,OC;BHH19.98,42.62,SA,AS;BHI-38.73,-62.17,AR,SA;BHJ23.29,69.67,IN,AS;BHK39.78,64.48,UZ,AS;BHM33.56,-86.75,US,NA;BHO23.29,77.34,IN,AS;BHQ-32.0,141.47,AU,OC;BHS-33.41,149.65,AU,OC;BHU21.75,72.19,IN,AS;BHV29.35,71.72,PK,AS;BHX52.45,-1.75,GB,EU;BHY21.54,109.29,CN,AS;BIA42.55,9.48,FR,EU;BIH37.37,-118.36,US,NA;BIK-1.19,136.11,ID,AS;BIL45.81,-108.54,US,NA;BIM25.7,-79.26,BS,NA;BIO43.3,-2.91,ES,EU;BIQ43.47,-1.52,FR,EU;BIR26.48,87.26,NP,AS;BIS46.77,-100.75,US,NA;BJA36.71,5.07,DZ,AF;BJB37.49,57.31,IR,AS;BJC39.91,-105.12,US,NA;BJF70.6,29.69,NO,EU;BJL13.34,-16.65,GM,AF;BJM-3.32,29.32,BI,AF;BJR11.61,37.32,ET,AF;BJV37.25,27.66,TR,AS;BJX20.99,-101.48,MX,NA;BJZ38.89,-6.82,ES,EU;BKG36.53,-93.2,US,NA;BKI5.93,116.05,MY,AS;BKK13.68,100.75,TH,AS;BKN39.68,54.21,TM,AS;BKO12.53,-7.95,ML,AF;BKQ-24.43,145.43,AU,OC;BKS-3.86,102.34,ID,AS;BKW37.79,-81.12,US,NA;BLA10.11,-64.69,VE,SA;BLD35.95,-114.86,US,NA;BLE60.42,15.52,SE,EU;BLI48.79,-122.54,US,NA;BLJ35.75,6.31,DZ,AF;BLL55.74,9.16,DK,EU;BLQ44.54,11.29,IT,EU;BLR13.2,77.71,IN,AS;BLV38.55,-89.84,US,NA;BLZ-15.68,34.97,MW,AF;BMA59.35,17.94,SE,EU;BME-17.95,122.23,AU,OC;BMI40.48,-88.92,US,NA;BMU-8.54,118.69,ID,AS;BMV12.67,108.12,VN,AS;BMW21.38,0.93,DZ,AF;BNA36.12,-86.68,US,NA;BND27.22,56.38,IR,AS;BNE-27.38,153.12,AU,OC;BNI6.32,5.6,NG,AF;BNK-28.83,153.56,AU,OC;BNN65.46,12.22,NO,EU;BNS8.62,-70.21,VE,SA;BNX44.94,17.3,BA,EU;BOB-16.44,-151.75,PF,OC;BOC9.34,-82.25,PA,NA;BOD44.83,-0.72,FR,EU;BOG4.7,-74.15,CO,SA;BOH50.78,-1.84,GB,EU;BOI43.56,-116.22,US,NA;BOJ42.57,27.52,BG,EU;BOM19.09,72.87,IN,AS;BON12.13,-68.27,BQ,NA;BOO67.27,14.37,NO,EU;BOR20.32,100.17,LA,AS;BOS42.36,-71.01,US,NA;BOY11.16,-4.33,BF,AF;BPE39.67,119.06,CN,AS;BPL44.9,82.3,CN,AS;BPN-1.27,116.89,ID,AS;BPS-16.44,-39.08,BR,SA;BPT29.95,-94.02,US,NA;BPX30.55,97.11,CN,AS;BPY-16.74,44.48,MG,AF;BQK31.26,-81.47,US,NA;BQL-22.91,139.9,AU,OC;BQN18.49,-67.13,PR,NA;BQS50.43,127.42,RU,AS;BQT52.11,23.9,BY,EU;BQU12.99,-61.26,VC,NA;BRC-41.15,-71.16,AR,SA;BRD46.4,-94.13,US,NA;BRE53.05,8.79,DE,EU;BRI41.14,16.76,IT,EU;BRK-30.04,145.95,AU,OC;BRL40.78,-91.13,US,NA;BRM10.04,-69.36,VE,SA;BRN46.91,7.5,CH,EU;BRO25.91,-97.43,US,NA;BRQ49.15,16.69,CZ,EU;BRR57.02,-7.44,GB,EU;BRS51.38,-2.72,GB,EU;BRU50.9,4.48,BE,EU;BRW71.29,-156.77,US,NA;BRX18.25,-71.12,DO,NA;BSA11.28,49.14,SO,AF;BSB-15.87,-47.92,BR,SA;BSC6.2,-77.39,CO,SA;BSD25.05,99.17,CN,AS;BSG1.91,9.81,GQ,AF;BSK34.79,5.74,DZ,AF;BSL47.6,7.52,FR,EU;BSO20.45,121.98,PH,AS;BSR30.55,47.66,IQ,AS;BSZ43.06,74.48,KG,AS;BTC7.71,81.68,LK,AS;BTH1.12,104.12,ID,AS;BTI70.13,-143.58,US,NA;BTJ5.53,95.42,ID,AS;BTK56.37,101.7,RU,AS;BTM45.95,-112.5,US,NA;BTR30.53,-91.15,US,NA;BTS48.17,17.21,SK,EU;BTU3.12,113.02,MY,AS;BTV44.47,-73.15,US,NA;BUA-5.42,154.67,PG,OC;BUD47.43,19.26,HU,EU;BUF42.94,-78.73,US,NA;BUN3.82,-76.99,CO,SA;BUQ-20.02,28.62,ZW,AF;BUR34.2,-118.36,US,NA;BUS41.61,41.6,GE,AS;BUX1.57,30.22,CD,AF;BUZ28.94,50.83,IR,AS;BVA49.45,2.11,FR,EU;BVB2.85,-60.69,BR,SA;BVC16.14,-22.89,CV,AF;BVE45.04,1.49,FR,EU;BVG70.87,29.03,NO,EU;BVH-12.69,-60.1,BR,SA;BVI-25.9,139.35,AU,OC;BVJ70.32,68.33,RU,AS;BWA27.5,83.41,NP,AS;BWI39.18,-76.67,US,NA;BWK43.28,16.68,HR,EU;BWN4.94,114.93,BN,AS;BWO51.86,47.75,RU,EU;BWT-41.0,145.73,AU,OC;BXH46.89,75.0,KZ,AS;BXR29.08,58.45,IR,AS;BXU8.95,125.48,PH,AS;BXY45.62,63.21,KZ,AS;BYK7.74,-5.07,CI,AF;BYM20.4,-76.62,CU,NA;BYN46.16,100.7,MN,AS;BZE17.54,-88.3,BZ,NA;BZG53.1,17.98,PL,EU;BZI39.62,27.93,TR,AS;BZL22.8,90.3,BD,AS;BZN45.78,-111.15,US,NA;BZO46.46,11.33,IT,EU;BZR43.32,3.35,FR,EU;BZV-4.25,15.25,CG,AF;BZX31.74,106.64,CN,AS;CAB-5.6,12.19,AO,AF;CAC-25.0,-53.5,BR,SA;CAE33.94,-81.12,US,NA;CAG39.25,9.05,IT,EU;CAH9.18,105.18,VN,AS;CAI30.11,31.4,EG,AF;CAJ6.23,-62.85,VE,SA;CAK40.92,-81.44,US,NA;CAL55.44,-5.69,GB,EU;CAN23.39,113.3,CN,AS;CAP19.73,-72.2,HT,NA;CAT38.72,-9.36,PT,EU;CAW-21.7,-41.3,BR,SA;CAY4.82,-52.36,GF,SA;CAZ-31.54,145.79,AU,OC;CBB-17.42,-66.18,BO,SA;CBH31.65,-2.27,DZ,AF;CBO7.16,124.21,PH,AS;CBQ4.98,8.35,NG,AF;CBR-35.31,149.2,AU,OC;CBT-12.48,13.49,AO,AF;CCC22.46,-78.33,CU,NA;CCE30.06,31.84,EG,AF;CCF43.22,2.31,FR,EU;CCJ11.14,75.96,IN,AS;CCK-12.19,96.83,CC,AS;CCP-36.77,-73.06,CL,SA;CCR37.99,-122.06,US,NA;CCS10.6,-66.99,VE,SA;CCU22.65,88.45,IN,AS;CCZ25.42,-77.88,BS,NA;CDB55.21,-162.73,US,NA;CDC37.7,-113.1,US,NA;CDE41.12,118.07,CN,AS;CDG49.01,2.55,FR,EU;CDP14.51,78.77,IN,AS;CDR42.84,-103.1,US,NA;CDT40.21,0.07,ES,EU;CDV60.49,-145.48,US,NA;CEB10.31,123.98,PH,AS;CEC41.78,-124.24,US,NA;CED-32.13,133.71,AU,OC;CEE59.27,38.02,RU,EU;CEI19.95,99.88,TH,AS;CEK55.3,61.5,RU,AS;CEN27.39,-109.83,MX,NA;CEZ37.3,-108.63,US,NA;CFE45.79,3.17,FR,EU;CFG22.15,-80.41,CU,NA;CFK36.22,1.34,DZ,AF;CFN55.04,-8.34,IE,EU;CFR49.18,-0.45,FR,EU;CFS-30.32,153.12,AU,OC;CFU39.6,19.91,GR,EU;CGB-15.65,-56.12,BR,SA;CGD28.92,111.64,CN,AS;CGH-23.63,-46.65,BR,SA;CGI37.23,-89.57,US,NA;CGK-6.13,106.66,ID,AS;CGM9.25,124.71,PH,AS;CGN50.87,7.14,DE,EU;CGO34.53,113.85,CN,AS;CGP22.25,91.81,BD,AS;CGQ44.0,125.68,CN,AS;CGR-20.47,-54.67,BR,SA;CGY8.61,124.46,PH,AS;CHA35.04,-85.2,US,NA;CHC-43.49,172.53,NZ,OC;CHG41.54,120.43,CN,AS;CHH-6.2,-77.86,PE,SA;CHM-9.15,-78.52,PE,SA;CHO38.14,-78.45,US,NA;CHQ35.53,24.15,GR,EU;CHS32.9,-80.04,US,NA;CHT-43.81,-176.47,NZ,OC;CHX9.46,-82.52,PA,NA;CIA41.8,12.6,IT,EU;CID41.88,-91.71,US,NA;CIF42.16,118.84,CN,AS;CIJ-11.04,-68.78,BO,SA;CIT42.37,69.48,KZ,AS;CIU46.24,-84.46,US,NA;CIW12.7,-61.34,VC,NA;CIX-6.79,-79.83,PE,SA;CIY37.0,14.61,IT,EU;CJA-7.14,-78.49,PE,SA;CJB11.03,77.04,IN,AS;CJC-22.5,-68.9,CL,SA;CJJ36.72,127.5,KR,AS;CJL35.89,71.8,PK,AS;CJM10.71,99.36,TH,AS;CJS31.64,-106.43,MX,NA;CJU33.51,126.49,KR,AS;CKB39.3,-80.23,US,NA;CKG29.71,106.65,CN,AS;CKH70.62,147.9,RU,AS;CKS-6.12,-50.0,BR,SA;CKY9.58,-13.61,GN,AF;CKZ40.14,26.43,TR,AS;CLD33.13,-117.28,US,NA;CLE41.41,-81.85,US,NA;CLJ46.79,23.69,RO,EU;CLL30.59,-96.36,US,NA;CLO3.54,-76.38,CO,SA;CLQ19.28,-103.58,MX,NA;CLT35.21,-80.94,US,NA;CLY42.53,8.79,FR,EU;CMA-28.03,145.62,AU,OC;CMB7.18,79.88,LK,AS;CME18.65,-91.8,MX,NA;CMF45.64,5.88,FR,EU;CMG-19.01,-57.67,BR,SA;CMH40.0,-82.89,US,NA;CMI40.04,-88.28,US,NA;CMN33.37,-7.59,MA,AF;CMU-6.02,144.97,PG,OC;CMW21.42,-77.85,CU,NA;CMX47.17,-88.49,US,NA;CNB-30.98,148.38,AU,OC;CND44.36,28.49,RO,EU;CNF-19.64,-43.97,BR,SA;CNJ-20.67,140.5,AU,OC;CNM32.34,-104.26,US,NA;CNN11.92,75.54,IN,AS;CNP70.74,-22.65,GL,NA;CNQ-27.45,-58.76,AR,SA;CNS-16.88,145.75,AU,OC;CNX18.77,98.96,TH,AS;CNY38.76,-109.75,US,NA;COD44.52,-109.02,US,NA;COK10.15,76.4,IN,AS;COO6.36,2.38,BJ,AF;COQ48.14,114.65,MN,AS;COR-31.31,-64.21,AR,SA;COS38.81,-104.7,US,NA;COU38.82,-92.22,US,NA;COV36.89,35.07,TR,AS;CPC-40.08,-71.14,AR,SA;CPD-29.04,134.72,AU,OC;CPE19.82,-90.5,MX,NA;CPH55.62,12.66,DK,EU;CPO-27.26,-70.78,CL,SA;CPR42.91,-106.46,US,NA;CPT-33.97,18.6,ZA,AF;CPV-7.27,-35.9,BR,SA;CPX18.31,-65.3,PR,NA;CQW29.47,107.69,CN,AS;CRA44.32,23.89,RO,EU;CRD-45.79,-67.46,AR,SA;CRI22.75,-74.18,BS,NA;CRK15.19,120.56,PH,AS;CRL50.46,4.46,BE,EU;CRM12.5,124.64,PH,AS;CRP27.77,-97.5,US,NA;CRV39.0,17.08,IT,EU;CRW38.37,-81.59,US,NA;CRZ38.93,63.56,TM,AS;CSG32.52,-84.94,US,NA;CSK12.4,-16.75,SN,AF;CSW22.95,-109.94,MX,NA;CSX28.19,113.22,CN,AS;CSY56.09,47.35,RU,EU;CTA37.47,15.07,IT,EU;CTC-28.59,-65.75,AR,SA;CTD7.99,-80.41,PA,NA;CTG10.44,-75.51,CO,SA;CTL-26.41,146.26,AU,OC;CTM18.5,-88.33,MX,NA;CTN-15.44,145.18,AU,OC;CTS42.77,141.69,JP,AS;CTU30.56,103.95,CN,AS;CUC7.93,-72.51,CO,SA;CUE-2.89,-78.98,EC,SA;CUF44.55,7.62,IT,EU;CUK17.74,-88.03,BZ,NA;CUL24.77,-107.48,MX,NA;CUM10.45,-64.13,VE,SA;CUN21.04,-86.87,MX,NA;CUP10.66,-63.26,VE,SA;CUQ-13.76,143.11,AU,OC;CUR12.19,-68.96,CW,NA;CUU28.7,-105.96,MX,NA;CUZ-13.54,-71.94,PE,SA;CVG39.05,-84.67,US,NA;CVM23.7,-98.96,MX,NA;CVN34.43,-103.08,US,NA;CVQ-24.88,113.67,AU,OC;CWA44.78,-89.67,US,NA;CWB-25.53,-49.18,BR,SA;CWJ23.28,99.37,CN,AS;CWL51.4,-3.34,GB,EU;CXB21.46,91.96,BD,AS;CXI1.99,-157.35,KI,OC;CXJ-29.2,-51.19,BR,SA;CXP-7.65,109.03,ID,AS;CXR12.0,109.22,VN,AS;CYA18.27,-73.79,HT,NA;CYB19.69,-79.88,KY,NA;CYC17.68,-88.04,BZ,NA;CYI23.46,120.39,TW,AS;CYO21.62,-81.55,CU,NA;CYP12.07,124.55,PH,AS;CYS41.16,-104.81,US,NA;CYX68.74,161.34,RU,AS;CYZ16.93,121.75,PH,AS;CZE11.41,-69.68,VE,SA;CZH18.38,-88.41,BZ,NA;CZL36.28,6.62,DZ,AF;CZM20.51,-86.93,MX,NA;CZS-7.6,-72.77,BR,SA;CZU9.33,-75.29,CO,SA;CZX31.92,119.78,CN,AS;DAB29.18,-81.06,US,NA;DAC23.84,90.4,BD,AS;DAD16.04,108.2,VN,AS;DAL32.84,-96.85,US,NA;DAM33.41,36.52,SY,AS;DAR-6.87,39.21,TZ,AF;DAT40.06,113.48,CN,AS;DAU-9.09,143.21,PG,OC;DAV8.39,-82.44,PA,NA;DAY39.9,-84.22,US,NA;DBB30.92,28.46,EG,AF;DBC45.51,123.02,CN,AS;DBO-32.22,148.57,AU,OC;DBQ42.4,-90.71,US,NA;DBR26.19,85.92,IN,AS;DBV42.56,18.27,HR,EU;DCA38.85,-77.04,US,NA;DCF15.34,-61.39,DM,NA;DCM43.56,2.29,FR,EU;DCY29.32,100.06,CN,AS;DDC37.76,-99.97,US,NA;DDG40.03,124.29,CN,AS;DDR28.6,86.8,CN,AS;DEA29.96,70.49,PK,AS;DEB47.49,21.62,HU,EU;DEC39.83,-88.87,US,NA;DED30.19,78.18,IN,AS;DEF32.43,48.4,IR,AS;DEL28.56,77.1,IN,AS;DEN39.86,-104.67,US,NA;DFW32.9,-97.04,US,NA;DGA16.98,-88.23,BZ,NA;DGO24.13,-104.53,MX,NA;DGT9.33,123.3,PH,AS;DHM32.16,76.26,IN,AS;DHN31.32,-85.45,US,NA;DHX-7.75,111.95,ID,AS;DIA25.26,51.57,QA,AS;DIB27.48,95.02,IN,AS;DIE-12.35,49.29,MG,AF;DIG27.79,99.68,CN,AS;DIK46.8,-102.8,US,NA;DIL-8.55,125.52,TL,AS;DIN21.4,103.01,VN,AS;DIR9.62,41.86,ET,AF;DIY37.89,40.2,TR,AS;DJE33.87,10.78,TN,AF;DJG24.29,9.46,DZ,AF;DJJ-2.58,140.52,ID,AS;DJT26.68,-80.1,US,NA;DKA13.01,7.66,NG,AF;DLA4.01,9.72,CM,AF;DLC38.97,121.54,CN,AS;DLE47.04,5.43,FR,EU;DLG59.04,-158.51,US,NA;DLH46.84,-92.2,US,NA;DLI11.75,108.37,VN,AS;DLM36.71,28.79,TR,AS;DLU25.65,100.32,CN,AS;DLZ43.61,104.37,MN,AS;DMB42.85,71.3,KZ,AS;DME55.41,37.91,RU,EU;DMK13.91,100.61,TH,AS;DMM26.47,49.8,SA,AS;DMU25.88,93.77,IN,AS;DND56.45,-3.03,GB,EU;DNH40.16,94.81,CN,AS;DNZ37.79,29.7,TR,AS;DOD-6.17,35.76,TZ,AF;DOG19.15,30.43,SD,AF;DOH25.27,51.61,QA,AS;DOL49.37,0.15,FR,EU;DOM15.55,-61.3,DM,NA;DOV39.13,-75.47,US,NA;DOY37.5,118.79,CN,AS;DPL8.6,123.34,PH,AS;DPO-41.17,146.43,AU,OC;DPS-8.75,115.17,ID,AS;DQM19.5,57.63,OM,AS;DRG66.07,-162.77,US,NA;DRO37.15,-107.75,US,NA;DRP13.11,123.68,PH,AS;DRS51.13,13.77,DE,EU;DRW-12.41,130.88,AU,OC;DSI30.4,-86.47,US,NA;DSM41.53,-93.66,US,NA;DSN39.49,109.86,CN,AS;DSO39.75,127.47,KP,AS;DSS14.67,-17.07,SN,AF;DSY10.91,103.23,KH,AS;DTM51.52,7.61,DE,EU;DTU48.44,126.13,CN,AS;DTW42.21,-83.35,US,NA;DUB53.43,-6.26,IE,EU;DUD-45.93,170.2,NZ,OC;DUE-7.4,20.82,AO,AF;DUJ41.18,-78.9,US,NA;DUM1.61,101.43,ID,AS;DUR-29.61,31.12,ZA,AF;DUS51.29,6.77,DE,EU;DUT53.9,-166.54,US,NA;DVL48.12,-98.91,US,NA;DVO7.13,125.65,PH,AS;DWC24.9,55.16,AE,AS;DWD24.45,44.12,SA,AS;DXB25.25,55.37,AE,AS;DXN28.18,77.61,IN,AS;DYG29.1,110.44,CN,AS;DYR64.73,177.74,RU,AS;DYU38.54,68.82,TJ,AS;DZA-12.81,45.28,YT,AF;DZH31.05,107.44,CN,AS;DZN47.71,67.74,KZ,AS;EAM17.61,44.42,SA,AS;EAR40.73,-99.01,US,NA;EAS43.36,-1.79,ES,EU;EAT47.4,-120.21,US,NA;EAU44.87,-91.48,US,NA;EBA42.76,10.24,IT,EU;EBB0.04,32.44,UG,AF;EBD13.15,30.23,SD,AF;EBJ55.53,8.55,DK,EU;EBL36.24,43.95,IQ,AS;ECN35.15,33.51,CY,AS;ECP30.36,-85.8,US,NA;EDI55.95,-3.37,GB,EU;EDL0.4,35.24,KE,AF;EDO39.55,27.01,TR,AS;EFL38.12,20.5,GR,AS;EGC44.83,0.52,FR,EU;EGE39.64,-106.92,US,NA;EGS65.28,-14.4,IS,EU;EGX58.18,-157.37,US,NA;EHU30.34,115.04,CN,AS;EIE58.47,92.11,RU,AS;EIN51.45,5.37,NL,EU;EIS18.45,-64.54,VG,NA;EJA7.02,-73.81,CO,SA;EJH26.2,36.48,SA,AS;EKO40.82,-115.79,US,NA;ELC-12.02,135.57,AU,OC;ELD33.22,-92.81,US,NA;ELF13.61,25.32,SD,AF;ELG30.58,2.86,DZ,AF;ELH25.48,-76.68,BS,NA;ELM42.16,-76.89,US,NA;ELP31.81,-106.38,US,NA;ELQ26.3,43.77,SA,AS;ELS-33.04,27.83,ZA,AF;ELU33.51,6.78,DZ,AF;EMA52.83,-1.33,GB,EU;EMD-23.57,148.18,AU,OC;EMK62.79,-164.49,US,NA;ENA60.57,-151.25,US,NA;ENF68.36,23.42,FI,EU;ENH30.32,109.49,CN,AS;ENO-27.23,-55.84,PY,SA;ENU6.47,7.56,NG,AF;ENY36.48,109.46,CN,AS;EOH6.22,-75.59,CO,SA;EOI59.19,-2.77,GB,EU;EPR-33.68,121.82,AU,OC;EPU58.42,24.47,EE,EU;EQS-42.91,-71.14,AR,SA;ERC39.71,39.53,TR,AS;ERF50.98,10.96,DE,EU;ERH31.95,-4.4,MA,AF;ERI42.08,-80.17,US,NA;ERL43.42,112.09,CN,AS;ERS-22.6,17.08,NA,AF;ERZ39.96,41.17,TR,AS;ESB40.13,33.0,TR,AS;ESC45.72,-87.09,US,NA;ESD48.71,-122.91,US,NA;ESL46.37,44.33,RU,EU;ESM0.98,-79.63,EC,SA;ESR-26.31,-69.77,CL,SA;ESU31.4,-9.68,MA,AF;ETM29.73,35.01,IL,AS;ETR-3.44,-80.0,EC,SA;ETZ48.98,6.25,FR,EU;EUG44.12,-123.21,US,NA;EUN27.14,-13.22,EH,AF;EUX17.5,-62.98,BQ,NA;EVE68.49,16.68,NO,EU;EVN40.15,44.4,AM,AS;EVV38.04,-87.53,US,NA;EWB41.68,-70.96,US,NA;EWN35.07,-77.04,US,NA;EWR40.69,-74.17,US,NA;EXT50.73,-3.41,GB,EU;EYK63.69,66.7,RU,EU;EYP5.32,-72.38,CO,SA;EYW24.56,-81.76,US,NA;EZE-34.82,-58.54,AR,SA;EZS38.6,39.28,TR,AS;FAE62.06,-7.28,FO,EU;FAI64.82,-147.86,US,NA;FAO37.02,-7.97,PT,EU;FAR46.92,-96.82,US,NA;FAT36.78,-119.72,US,NA;FAV-16.05,-145.66,PF,OC;FAY34.99,-78.88,US,NA;FBM-11.59,27.53,CD,AF;FCA48.31,-114.26,US,NA;FCN53.77,8.66,DE,EU;FCO41.8,12.25,IT,EU;FDF14.59,-61.0,MQ,NA;FDH47.67,9.51,DE,EU;FDU-3.31,17.38,CD,AF;FEG40.36,71.75,UZ,AS;FEN-3.85,-32.42,BR,SA;FEZ33.93,-4.98,MA,AF;FGU-15.82,-140.89,PF,OC;FIH-4.39,15.44,CD,AF;FIZ-18.18,125.56,AU,OC;FJR25.11,56.33,AE,AS;FKB48.78,8.08,DE,EU;FKI0.48,25.34,CD,AF;FKQ-2.92,132.27,ID,AS;FKS37.23,140.43,JP,AS;FLA1.59,-75.56,CO,SA;FLG35.14,-111.67,US,NA;FLL26.07,-80.15,US,NA;FLN-27.67,-48.55,BR,SA;FLO34.19,-79.72,US,NA;FLR43.81,11.2,IT,EU;FLW39.46,-31.13,PT,EU;FLZ1.56,98.89,ID,AS;FMA-26.21,-58.23,AR,SA;FMI-5.88,29.25,CD,AF;FMM47.99,10.24,DE,EU;FMO52.13,7.69,DE,EU;FNA8.62,-13.2,SL,AF;FNC32.7,-16.77,PT,EU;FNI43.76,4.42,FR,EU;FNJ39.22,125.67,KP,AS;FNT42.97,-83.74,US,NA;FOC25.93,119.67,CN,AS;FOD42.55,-94.19,US,NA;FOG41.43,15.53,IT,EU;FON10.47,-84.58,CR,NA;FOR-3.78,-38.53,BR,SA;FPO26.56,-78.7,BS,NA;FRA50.03,8.56,DE,EU;FRD48.52,-123.02,US,NA;FRL44.19,12.07,IT,EU;FRO61.58,5.02,NO,EU;FRS16.91,-89.87,GT,NA;FRW-21.16,27.47,BW,AF;FSC41.5,9.1,FR,EU;FSD43.59,-96.74,US,NA;FSM35.34,-94.37,US,NA;FSP46.76,-56.17,PM,NA;FSZ34.8,138.19,JP,AS;FTE-50.28,-72.05,AR,SA;FTU-25.04,46.96,MG,AF;FTW32.82,-97.36,US,NA;FUE28.45,-13.86,ES,AF;FUG32.88,115.73,CN,AS;FUJ32.67,128.83,JP,AS;FUK33.59,130.45,JP,AS;FUN-8.52,179.2,TV,OC;FUO23.08,113.07,CN,AS;FWA40.98,-85.19,US,NA;FYJ48.2,134.36,CN,AS;FYN46.8,89.51,CN,AS;FYU66.57,-145.25,US,NA;GAJ38.41,140.37,JP,AS;GAL64.74,-156.94,US,NA;GAM63.77,-171.73,US,NA;GAN-0.69,73.15,MV,AS;GAQ16.25,-0.01,ML,AF;GAU26.11,91.59,IN,AS;GAY24.74,84.95,IN,AS;GBB40.81,47.73,AZ,AS;GBE-24.56,25.92,BW,AF;GBJ15.87,-61.27,GP,NA;GCC44.35,-105.54,US,NA;GCH30.33,50.83,IR,AS;GCI49.44,-2.6,GG,EU;GCK37.93,-100.72,US,NA;GCM19.29,-81.36,KY,NA;GCN35.95,-112.15,US,NA;GDB21.53,80.29,IN,AS;GDE5.94,43.58,ET,AF;GDL20.52,-103.31,MX,NA;GDN54.38,18.47,PL,EU;GDQ12.52,37.43,ET,AF;GDT21.44,-71.14,TC,NA;GDV47.14,-104.81,US,NA;GDX59.91,150.72,RU,AS;GDZ44.58,38.01,RU,EU;GEA-22.26,166.47,NC,OC;GEG47.62,-117.53,US,NA;GEL-28.28,-54.17,BR,SA;GEM1.68,11.02,GQ,AF;GEO6.5,-58.25,GY,SA;GER21.83,-82.78,CU,NA;GES6.06,125.1,PH,AS;GET-28.8,114.71,AU,OC;GEV67.13,20.81,SE,EU;GFF-34.25,146.07,AU,OC;GFK47.95,-97.18,US,NA;GGG32.38,-94.71,US,NA;GGT23.56,-75.88,BS,NA;GGW48.21,-106.61,US,NA;GHA32.38,3.79,DZ,AF;GHB25.28,-76.33,BS,NA;GHV45.71,25.52,RO,EU;GIB36.15,-5.35,GI,EU;GID-3.42,29.91,BI,AF;GIG-22.81,-43.25,BR,SA;GIL35.92,74.33,PK,AS;GIS-38.66,177.98,NZ,OC;GIZ16.9,42.59,SA,AS;GJA16.45,-85.91,HN,NA;GJL36.79,5.87,DZ,AF;GJT39.13,-108.53,US,NA;GKA-6.08,145.39,PG,OC;GKN62.16,-145.45,US,NA;GLA55.87,-4.43,GB,EU;GLF8.65,-83.18,CR,NA;GLH33.48,-90.99,US,NA;GLT-23.87,151.23,AU,OC;GMA3.24,19.77,CD,AF;GMB8.13,34.56,ET,AF;GME52.53,31.02,BY,EU;GMO10.3,10.9,NG,AF;GMP37.56,126.79,KR,AS;GMQ34.42,100.3,CN,AS;GMR-23.08,-134.89,PF,OC;GNB45.36,5.33,FR,EU;GND12.0,-61.79,GD,NA;GNJ40.74,46.32,AZ,AS;GNS1.17,97.71,ID,AS;GNV29.69,-82.27,US,NA;GNY37.45,38.9,TR,AS;GOA44.41,8.84,IT,EU;GOH64.19,-51.68,GL,NA;GOI15.38,73.83,IN,AS;GOJ56.23,43.79,RU,EU;GOM-1.67,29.24,CD,AF;GOP26.74,83.45,IN,AS;GOQ36.4,94.79,CN,AS;GOT57.66,12.28,SE,EU;GOU9.33,13.37,CM,AF;GOV-12.27,136.82,AU,OC;GOX15.74,73.86,IN,AS;GPA38.15,21.43,GR,EU;GPI2.57,-77.9,CO,SA;GPS-0.45,-90.27,EC,SA;GPT30.41,-89.07,US,NA;GRB44.48,-88.13,US,NA;GRI40.97,-98.31,US,NA;GRJ-34.01,22.38,ZA,AF;GRK31.07,-97.83,US,NA;GRO41.9,2.76,ES,EU;GRQ53.12,6.58,NL,EU;GRR42.88,-85.52,US,NA;GRU-23.43,-46.47,BR,SA;GRV43.39,45.7,RU,AS;GRW39.09,-28.03,PT,EU;GRX37.19,-3.78,ES,EU;GRY66.55,-18.02,IS,EU;GRZ46.99,15.44,AT,EU;GSM26.75,55.9,IR,AS;GSO36.1,-79.94,US,NA;GSP34.9,-82.22,US,NA;GST58.43,-135.71,US,NA;GSV51.71,46.17,RU,EU;GTE-13.97,136.46,AU,OC;GTF47.48,-111.37,US,NA;GTR33.45,-88.59,US,NA;GUA14.58,-90.53,GT,NA;GUC38.53,-106.93,US,NA;GUM13.48,144.8,GU,OC;GUP35.51,-108.79,US,NA;GUR-10.31,150.33,PG,OC;GUW47.12,51.82,KZ,AS;GVA46.24,6.11,CH,EU;GVR-18.9,-41.98,BR,SA;GWD25.3,62.5,PK,AS;GWL26.29,78.23,IN,AS;GWT54.91,8.34,DE,EU;GXF15.97,48.79,YE,AS;GXG-7.75,15.29,AO,AF;GXH34.82,102.62,CN,AS;GYA-10.89,-65.38,BO,SA;GYD40.47,50.05,AZ,AS;GYE-2.16,-79.88,EC,SA;GYM27.97,-110.93,MX,NA;GYN-16.63,-49.22,BR,SA;GYS32.39,105.69,CN,AS;GYU36.08,106.22,CN,AS;GYY41.62,-87.41,US,NA;GZP36.3,32.3,TR,AS;GZT36.95,37.48,TR,AS;HAC33.11,139.79,JP,AS;HAD56.69,12.82,SE,EU;HAH-11.53,43.27,KM,AF;HAJ52.46,9.69,DE,EU;HAK19.93,110.46,CN,AS;HAM53.63,9.99,DE,EU;HAN21.22,105.81,VN,AS;HAQ6.74,73.17,MV,AS;HAS27.44,41.69,SA,AS;HAU59.35,5.21,NO,EU;HAV22.99,-82.41,CU,NA;HBA-42.84,147.51,AU,OC;HBE30.93,29.7,EG,AF;HBX15.36,75.08,IN,AS;HCJ24.8,107.71,CN,AS;HCR62.19,-159.77,US,NA;HCZ25.75,112.85,CN,AS;HDF53.88,14.15,DE,EU;HDG36.52,114.42,CN,AS;HDM34.87,48.56,IR,AS;HDN40.48,-107.22,US,NA;HDS-24.36,31.05,ZA,AF;HDY6.93,100.39,TH,AS;HEA34.21,62.23,AF,AS;HEH20.75,96.79,MM,AS;HEK50.17,127.31,CN,AS;HEL60.32,24.96,FI,EU;HER35.34,25.18,GR,EU;HET40.85,111.82,CN,AS;HFA32.81,35.04,IL,AS;HFE31.99,116.98,CN,AS;HFN64.3,-15.23,IS,EU;HFT70.68,23.67,NO,EU;HGA9.51,44.08,SO,AF;HGH30.24,120.43,CN,AS;HGI26.97,93.64,IN,AS;HGN19.3,97.98,TH,AS;HGO9.39,-5.56,CI,AF;HGR39.71,-77.73,US,NA;HGU-5.83,144.3,PG,OC;HHH32.22,-80.7,US,NA;HHN49.95,7.26,DE,EU;HHQ12.64,99.95,TH,AS;HHR33.92,-118.33,US,NA;HIA33.79,119.13,CN,AS;HIB47.38,-92.84,US,NA;HID-10.59,142.29,AU,OC;HII34.57,-114.36,US,NA;HIJ34.44,132.92,JP,AS;HIN35.09,128.07,KR,AS;HIR-9.43,160.05,SB,OC;HJJ27.44,109.7,CN,AS;HJR24.82,79.92,IN,AS;HKD41.77,140.82,JP,AS;HKG22.31,113.91,HK,AS;HKK-42.71,170.99,NZ,OC;HKN-5.46,150.41,PG,OC;HKT8.11,98.32,TH,AS;HLA-25.94,27.93,ZA,AF;HLD49.21,119.82,CN,AS;HLE-15.96,-5.65,SH,AF;HLN46.61,-111.98,US,NA;HLP-6.27,106.89,ID,AS;HLZ-37.87,175.33,NZ,OC;HMA61.03,69.09,RU,AS;HMB26.34,31.74,EG,AF;HME31.67,6.14,DZ,AF;HMI42.84,93.67,CN,AS;HMO29.09,-111.05,MX,NA;HNA39.43,141.13,JP,AS;HND35.55,139.79,JP,AS;HNL21.32,-157.93,US,OC;HNM20.8,-156.01,US,OC;HNS59.24,-135.52,US,NA;HOB32.69,-103.22,US,NA;HOF25.29,49.49,SA,AS;HOG20.79,-76.32,CU,NA;HOI-18.07,-140.95,PF,OC;HOM59.64,-151.48,US,NA;HOR38.52,-28.72,PT,EU;HOT34.48,-93.1,US,NA;HOU29.65,-95.28,US,NA;HOV62.18,6.07,NO,EU;HPA-19.78,-174.34,TO,OC;HPG31.63,110.34,CN,AS;HPH20.82,106.72,VN,AS;HPN41.07,-73.71,US,NA;HQL37.66,75.29,CN,AS;HRB45.62,126.25,CN,AS;HRE-17.93,31.09,ZW,AF;HRG27.18,33.8,EG,AF;HRI6.28,81.12,LK,AS;HRL26.23,-97.65,US,NA;HRO36.26,-93.15,US,NA;HSA43.31,68.55,KZ,AS;HSC24.98,113.42,CN,AS;HSG33.15,130.3,JP,AS;HSL65.7,-156.35,US,NA;HSN29.93,122.36,CN,AS;HSR22.38,71.04,IN,AS;HSS29.19,75.74,IN,AS;HSV34.64,-86.77,US,NA;HTA52.02,113.31,RU,AS;HTG71.98,102.49,RU,AS;HTI-20.36,148.95,AU,OC;HTN37.04,79.86,CN,AS;HTS38.37,-82.56,US,NA;HTT38.2,90.84,CN,AS;HTY36.36,36.29,TR,AS;HUH-16.69,-151.02,PF,OC;HUI16.4,107.7,VN,AS;HUN24.02,121.62,TW,AS;HUO45.49,119.41,CN,AS;HUU-9.88,-76.2,PE,SA;HUX15.78,-96.26,MX,NA;HUY53.58,-0.35,GB,EU;HUZ23.05,114.6,CN,AS;HVB-25.32,152.88,AU,OC;HVD47.95,91.63,MN,AS;HVG71.01,25.98,NO,EU;HVN41.26,-72.89,US,NA;HVR48.54,-109.76,US,NA;HWR30.75,75.63,IN,AS;HXD37.13,97.27,CN,AS;HYA41.67,-70.28,US,NA;HYD17.23,78.43,IN,AS;HYN28.56,121.43,CN,AS;HYS38.84,-99.27,US,NA;HZA35.21,115.74,CN,AS;HZG33.13,107.2,CN,AS;HZH26.32,109.15,CN,AS;IAA67.44,86.62,RU,AS;IAD38.94,-77.46,US,NA;IAG43.11,-78.95,US,NA;IAH29.98,-95.34,US,NA;IAM28.05,9.64,DZ,AF;IAN66.98,-160.44,US,NA;IAR57.56,40.16,RU,EU;IAS47.18,27.62,RO,EU;IBA7.36,3.98,NG,AF;IBE4.42,-75.13,CO,SA;IBR36.18,140.41,JP,AS;IBZ38.87,1.37,ES,EU;ICN37.47,126.45,KR,AS;ICT37.65,-97.43,US,NA;IDA43.51,-112.07,US,NA;IDR22.72,75.8,IN,AS;IEG52.14,15.8,PL,EU;IFJ66.06,-23.14,IS,EU;IFN32.76,51.88,IR,AS;IGA20.98,-73.67,BS,NA;IGD39.98,43.88,TR,AS;IGR-25.74,-54.47,AR,SA;IGT43.32,45.01,RU,AS;IGU-25.59,-54.49,BR,SA;IJK56.83,53.46,RU,AS;IKA35.42,51.15,IR,AS;IKG42.51,78.41,KG,AS;IKI33.75,129.79,JP,AS;IKS71.7,128.9,RU,AS;IKT52.27,104.4,RU,AS;IKU42.59,76.7,KG,AS;ILD41.73,0.54,ES,EU;ILG39.68,-75.61,US,NA;ILI59.75,-154.91,US,NA;ILM34.27,-77.91,US,NA;ILO10.83,122.49,PH,AS;ILP-22.59,167.46,NC,OC;ILQ-17.7,-71.34,PE,SA;ILR8.44,4.49,NG,AF;ILS13.7,-89.12,SV,NA;ILY55.68,-6.26,GB,EU;IMF24.76,93.9,IN,AS;IMP-5.53,-47.46,BR,SA;IMT45.82,-88.11,US,NA;INC38.32,106.39,CN,AS;IND39.72,-86.29,US,NA;INH-23.88,35.41,MZ,AF;INI43.34,21.86,RS,EU;INL48.57,-93.4,US,NA;INN47.26,11.34,AT,EU;INU-0.55,166.92,NR,OC;INV57.54,-4.05,GB,EU;INZ27.25,2.51,DZ,AF;IOA39.7,20.82,GR,EU;IOM54.08,-4.62,IM,EU;IOS-14.82,-39.03,BR,SA;IPC-27.17,-109.42,CL,SA;IPH4.57,101.09,MY,AS;IPI0.86,-77.67,CO,SA;IPL32.84,-115.57,US,NA;IPN-19.47,-42.49,BR,SA;IPT41.24,-76.92,US,NA;IQM38.23,85.47,CN,AS;IQN35.8,107.6,CN,AS;IQQ-20.54,-70.18,CL,SA;IQT-3.78,-73.31,PE,SA;IRG-12.79,143.3,AU,OC;IRJ-29.38,-66.8,AR,SA;IRK40.09,-92.54,US,NA;IRP2.83,27.59,CD,AF;ISA-20.67,139.49,AU,OC;ISB33.55,72.83,PK,AS;ISE37.86,30.37,TR,AS;ISG24.4,124.25,JP,AS;ISK20.12,73.91,IN,AS;ISP40.8,-73.1,US,NA;IST41.27,28.73,TR,EU;ISU35.56,45.32,IQ,AS;ITB-4.24,-56.0,BR,SA;ITH42.49,-76.46,US,NA;ITM34.78,135.44,JP,AS;ITO19.72,-155.05,US,OC;IUE-19.08,-169.92,NU,OC;IVC-46.41,168.31,NZ,OC;IVL68.61,27.41,FI,EU;IWA56.94,40.94,RU,EU;IWJ34.68,131.79,JP,AS;IWK34.15,132.25,JP,AS;IXA23.89,91.24,IN,AS;IXB26.68,88.33,IN,AS;IXC30.67,76.79,IN,AS;IXD25.44,81.73,IN,AS;IXE12.95,74.89,IN,AS;IXG15.86,74.62,IN,AS;IXI27.3,94.1,IN,AS;IXJ32.69,74.84,IN,AS;IXK21.32,70.27,IN,AS;IXL34.14,77.55,IN,AS;IXM9.83,78.09,IN,AS;IXP32.23,75.63,IN,AS;IXR23.31,85.32,IN,AS;IXS24.91,92.98,IN,AS;IXU19.86,75.4,IN,AS;IXY23.11,70.1,IN,AS;IXZ11.64,92.73,IN,AS;IZA-21.51,-43.17,BR,SA;IZO35.41,132.89,JP,AS;IZT16.45,-95.09,MX,NA;JAC43.61,-110.74,US,NA;JAE-5.59,-78.77,PE,SA;JAF9.79,80.07,LK,AS;JAI26.82,75.81,IN,AS;JAN32.31,-90.08,US,NA;JAU-11.78,-75.47,PE,SA;JAV69.24,-51.06,GL,NA;JAX30.49,-81.69,US,NA;JBQ18.57,-69.99,DO,NA;JBR35.83,-90.65,US,NA;JCL48.95,14.43,CZ,EU;JDF-21.79,-43.39,BR,SA;JDH26.25,73.05,IN,AS;JDZ29.34,117.18,CN,AS;JED21.68,39.16,SA,AS;JEE18.66,-74.17,HT,NA;JEG68.72,-52.78,GL,NA;JER49.21,-2.2,JE,EU;JFK40.64,-73.78,US,NA;JGA22.47,70.01,IN,AS;JGD50.37,124.12,CN,AS;JGN39.86,98.34,CN,AS;JGS26.86,114.74,CN,AS;JHB1.64,103.67,MY,AS;JHG21.97,100.76,CN,AS;JHM20.96,-156.67,US,OC;JHS66.95,-53.73,GL,NA;JIB11.55,43.16,DJ,AF;JIC38.54,102.35,CN,AS;JIJ9.33,42.91,ET,AF;JIM7.67,36.82,ET,AF;JIQ29.51,108.83,CN,AS;JJD-2.91,-40.36,BR,SA;JJN24.8,118.59,CN,AS;JJU60.76,-46.07,GL,NA;JKG57.76,14.07,SE,EU;JKH38.34,26.14,GR,EU;JKR26.71,85.92,NP,AS;JLN37.15,-94.5,US,NA;JLR23.18,80.05,IN,AS;JMJ22.42,99.78,CN,AS;JMK37.44,25.35,GR,EU;JMS46.93,-98.68,US,NA;JMU46.84,130.46,CN,AS;JNB-26.14,28.25,ZA,AF;JNG35.65,116.74,CN,AS;JNH30.7,120.66,CN,AS;JNU58.35,-134.57,US,NA;JNZ40.94,121.28,CN,AS;JOE62.66,29.62,FI,EU;JOG-7.79,110.43,ID,AS;JOI-26.22,-48.8,BR,SA;JOL6.05,121.01,PH,AS;JOS9.64,8.87,NG,AF;JPA-7.15,-34.95,BR,SA;JRH26.73,94.18,IN,AS;JRO-3.43,37.07,TZ,AF;JSA26.89,70.86,IN,AS;JSH35.22,26.1,GR,EU;JSI39.18,23.5,GR,EU;JSJ47.11,132.66,CN,AS;JSR23.18,89.16,BD,AS;JST40.32,-78.83,US,NA;JTC-22.16,-49.07,BR,SA;JTR36.4,25.48,GR,EU;JUB4.87,31.6,SS,AF;JUJ-24.39,-65.1,AR,SA;JUL-15.47,-70.16,PE,SA;JUZ28.97,118.9,CN,AS;JXA45.29,131.19,CN,AS;JYV62.4,25.68,FI,EU;JZH32.85,103.68,CN,AS;KAB-16.52,28.89,ZW,AF;KAC37.02,41.19,SY,AS;KAD10.7,7.32,NG,AF;KAI5.18,-59.49,GY,SA;KAJ64.29,27.69,FI,EU;KAN12.05,8.52,NG,AF;KAO65.99,29.24,FI,EU;KAT-35.07,173.29,NZ,OC;KAW10.05,98.54,MM,AS;KBL34.57,69.21,AF,AS;KBR6.17,102.29,MY,AS;KBV8.1,98.99,TH,AS;KCH1.49,110.35,MY,AS;KCM37.54,36.95,TR,AS;KCT5.99,80.32,LK,AS;KCY56.18,92.55,RU,AS;KCZ33.55,133.67,JP,AS;KDH31.51,65.85,AF,AS;KDL58.99,22.83,EE,EU;KDM0.49,73.0,MV,AS;KDO1.86,73.52,MV,AS;KDU35.34,75.54,PK,AS;KEF63.99,-22.61,IS,EU;KEJ55.27,86.11,RU,AS;KEM65.78,24.58,FI,EU;KEP28.1,81.67,NP,AS;KER30.27,56.95,IR,AS;KET21.3,99.64,MM,AS;KFS41.31,33.8,TR,AS;KGA-5.9,22.47,CD,AF;KGC-35.71,137.52,AU,OC;KGD54.89,20.6,RU,EU;KGF49.67,73.33,KZ,AS;KGI-30.79,121.46,AU,OC;KGL-1.97,30.14,RW,AF;KGP62.19,74.53,RU,AS;KGS36.79,27.09,GR,AS;KGT30.14,101.74,CN,AS;KHD33.44,48.28,IR,AS;KHG39.54,76.02,CN,AS;KHH22.58,120.35,TW,AS;KHI24.91,67.16,PK,AS;KHK29.26,50.32,IR,AS;KHN28.86,115.9,CN,AS;KHS26.17,56.24,OM,AS;KHT33.28,69.81,AF,AS;KHV48.53,135.19,RU,AS;KHX-0.72,29.7,UG,AF;KIH26.53,53.98,IR,AS;KIJ37.95,139.11,JP,AS;KIK35.47,44.35,IQ,AS;KIM-28.81,24.76,ZA,AF;KIN17.94,-76.79,JM,NA;KIR52.18,-9.52,IE,EU;KIS-0.09,34.73,KE,AF;KIX34.43,135.24,JP,AS;KJA56.18,92.49,RU,AS;KJB15.72,78.17,IN,AS;KJH26.97,107.99,CN,AS;KJI48.22,87.0,CN,AS;KJT-6.65,108.17,ID,AS;KKC16.47,102.78,TH,AS;KKE-35.26,173.91,NZ,OC;KKJ33.85,131.04,JP,AS;KKN69.73,29.89,NO,EU;KKR-15.66,-146.88,PF,OC;KKS33.9,51.58,IR,AS;KKW-5.04,18.79,CD,AF;KKX28.32,129.93,JP,AS;KLH16.66,74.29,IN,AS;KLO11.68,122.38,PH,AS;KLR56.69,16.29,SE,EU;KLU46.64,14.34,AT,EU;KLV50.2,12.91,CZ,EU;KLW55.58,-133.08,US,NA;KLX37.07,22.03,GR,EU;KMA-7.96,145.77,PG,OC;KMC27.9,45.53,SA,AS;KME-2.46,28.91,RW,AF;KMG25.11,102.94,CN,AS;KMI31.88,131.45,JP,AS;KMJ32.84,130.85,JP,AS;KMQ36.39,136.41,JP,AS;KMS6.71,-1.59,GH,AF;KMW57.8,41.02,RU,EU;KND-2.92,25.92,CD,AF;KNG-3.64,133.7,ID,AS;KNH24.43,118.36,TW,AS;KNO3.64,98.87,ID,AS;KNQ-21.05,164.84,NC,OC;KNS-39.88,143.88,AU,OC;KNU26.4,80.41,IN,AS;KNX-15.78,128.71,AU,OC;KOA19.74,-156.05,US,OC;KOE-10.17,123.67,ID,AS;KOI58.96,-2.91,GB,EU;KOJ31.8,130.72,JP,AS;KOK63.72,23.14,FI,EU;KOP17.38,104.64,TH,AS;KOS10.57,103.63,KH,AS;KOV53.33,69.59,KZ,AS;KPO35.99,129.42,KR,AS;KPW67.85,166.14,RU,AS;KQH26.59,74.81,IN,AS;KQT37.87,68.86,TJ,AS;KRF63.05,17.77,SE,EU;KRK50.08,19.78,PL,EU;KRL41.61,86.14,CN,AS;KRN67.82,20.34,SE,EU;KRO55.48,65.42,RU,AS;KRP56.3,9.1,DK,EU;KRR45.03,39.17,RU,EU;KRS58.2,8.09,NO,EU;KRT15.59,32.55,SD,AF;KRW40.06,53.01,TM,AS;KSA5.36,162.96,FM,OC;KSC48.66,21.24,SK,EU;KSD59.44,13.34,SE,EU;KSF51.42,9.39,DE,EU;KSH34.35,47.16,IR,AS;KSL15.39,36.33,SD,AF;KSN53.21,63.55,KZ,AS;KSU63.11,7.82,NO,EU;KSY40.56,43.12,TR,AS;KSZ61.24,46.7,RU,EU;KTA-20.71,116.77,AU,OC;KTD25.94,131.33,JP,AS;KTG-1.82,109.96,ID,AS;KTI11.36,104.92,KH,AS;KTM27.7,85.36,NP,AS;KTN55.36,-131.71,US,NA;KTP17.99,-76.82,JM,NA;KTT67.7,24.85,FI,EU;KTW50.48,19.08,PL,EU;KUA3.78,103.21,MY,AS;KUF53.5,50.16,RU,EU;KUH43.04,144.19,JP,AS;KUL2.75,101.71,MY,AS;KUM30.39,130.66,JP,AS;KUN54.96,24.09,LT,EU;KUO63.01,27.8,FI,EU;KUS65.57,-37.12,GL,NA;KUT42.18,42.49,GE,AS;KUU31.88,77.15,IN,AS;KUV35.9,126.62,KR,AS;KVA40.91,24.62,GR,EU;KVG-2.58,150.81,PG,OC;KVO43.82,20.59,RS,EU;KVX58.5,49.35,RU,EU;KWA8.72,167.73,MH,OC;KWE26.54,106.8,CN,AS;KWI29.22,47.97,KW,AS;KWJ35.12,126.81,KR,AS;KWL25.22,110.04,CN,AS;KWM-15.49,141.75,AU,OC;KWZ-10.77,25.51,CD,AF;KXB-4.34,121.52,ID,AS;KXK50.41,136.93,RU,AS;KYA37.98,32.56,TR,AS;KYD22.03,121.54,TW,AS;KYP19.43,93.53,MM,AS;KYS14.48,-11.4,ML,AF;KYZ51.67,94.4,RU,AS;KZI40.29,21.84,GR,EU;KZN55.61,49.28,RU,AS;KZO44.71,65.59,KZ,AS;KZR39.11,30.13,TR,AS;LAD-8.86,13.23,AO,AF;LAE-6.57,146.73,PG,OC;LAF40.41,-86.94,US,NA;LAJ-27.78,-50.28,BR,SA;LAL27.99,-82.02,US,NA;LAN42.78,-84.59,US,NA;LAO18.18,120.53,PH,AS;LAP24.07,-110.36,MX,NA;LAQ32.79,21.95,LY,AF;LAR41.31,-105.68,US,NA;LAS36.08,-115.15,US,NA;LAU-2.25,40.91,KE,AF;LAW34.57,-98.42,US,NA;LAX33.94,-118.41,US,NA;LBA53.87,-1.66,GB,EU;LBB33.66,-101.82,US,NA;LBC53.81,10.72,DE,EU;LBD40.22,69.69,TJ,AS;LBE40.28,-79.4,US,NA;LBF41.13,-100.68,US,NA;LBL37.04,-100.96,US,NA;LBS-16.47,179.34,FJ,OC;LBU5.3,115.25,MY,AS;LBV0.46,9.41,GA,AF;LCA34.88,33.62,CY,AS;LCE15.74,-86.85,HN,NA;LCG43.3,-8.38,ES,EU;LCH30.13,-93.22,US,NA;LCJ51.72,19.4,PL,EU;LCK39.81,-82.93,US,NA;LCX25.68,116.75,CN,AS;LCY51.51,0.06,GB,EU;LDB-23.33,-51.13,BR,SA;LDE43.18,-0.01,FR,EU;LDS47.75,129.02,CN,AS;LDU5.03,118.32,MY,AS;LDX5.48,-54.03,GF,SA;LDY55.04,-7.16,GB,EU;LEA-22.24,114.09,AU,OC;LEB43.63,-72.3,US,NA;LED59.8,30.26,RU,EU;LEI36.84,-2.37,ES,EU;LEJ51.42,12.23,DE,EU;LEN42.59,-5.65,ES,EU;LER-27.84,120.7,AU,OC;LET-4.19,-69.94,CO,SA;LEU42.34,1.41,ES,EU;LEX38.04,-84.61,US,NA;LFM27.37,53.19,IR,AS;LFQ36.13,111.64,CN,AS;LFT30.21,-91.99,US,NA;LFW6.17,1.25,TG,AF;LGA40.78,-73.87,US,NA;LGB33.82,-118.15,US,NA;LGG50.64,5.44,BE,EU;LGI23.18,-75.09,BS,NA;LGK6.33,99.73,MY,AS;LGW51.15,-0.19,GB,EU;LHE31.52,74.4,PK,AS;LHG-29.45,147.98,AU,OC;LHL39.88,46.36,AZ,AS;LHR51.47,-0.46,GB,EU;LHS-46.54,-68.97,AR,SA;LHW36.52,103.62,CN,AS;LIF-20.77,167.24,NC,OC;LIG45.86,1.18,FR,EU;LIH21.97,-159.34,US,OC;LIL50.57,3.1,FR,EU;LIM-12.02,-77.11,PE,SA;LIN45.45,9.28,IT,EU;LIO9.96,-83.02,CR,NA;LIR10.59,-85.54,CR,NA;LIS38.78,-9.14,PT,EU;LIT34.73,-92.22,US,NA;LIW19.69,97.21,MM,AS;LJG26.68,100.24,CN,AS;LJU46.22,14.46,SI,EU;LKL70.07,24.97,NO,EU;LKN68.15,13.61,NO,EU;LKO26.76,80.89,IN,AS;LLA65.54,22.12,SE,EU;LLF26.34,111.61,CN,AS;LLV37.68,111.14,CN,AS;LLW-13.79,33.78,MW,AF;LMM25.69,-109.08,MX,NA;LMN4.81,115.01,MY,AS;LMP35.5,12.62,IT,EU;LNJ23.74,100.03,CN,AS;LNK40.84,-96.76,US,NA;LNL33.79,105.79,CN,AS;LNO-28.88,121.32,AU,OC;LNS40.12,-76.3,US,NA;LNY20.79,-156.95,US,OC;LNZ48.24,14.19,AT,EU;LOE17.44,101.72,TH,AS;LOO33.76,2.93,DZ,AF;LOP-8.76,116.28,ID,AS;LOS6.58,3.32,NG,AF;LPA27.93,-15.39,ES,AF;LPB-16.51,-68.19,BO,SA;LPF26.61,104.98,CN,AS;LPI58.4,15.68,SE,EU;LPL53.33,-2.85,GB,EU;LPP61.04,28.14,FI,EU;LPQ19.9,102.17,LA,AS;LPT18.27,99.5,TH,AS;LRD27.54,-99.46,US,NA;LRE-23.43,144.28,AU,OC;LRH46.18,-1.2,FR,EU;LRM18.45,-68.91,DO,NA;LRR27.67,54.38,IR,AS;LRU32.29,-106.92,US,NA;LSC-29.92,-71.2,CL,SA;LSE43.88,-91.26,US,NA;LSG29.44,103.75,CN,AS;LSH22.98,97.75,MM,AS;LSI59.88,-1.3,GB,EU;LSP11.78,-70.15,VE,SA;LSR3.39,97.86,ID,AS;LST-41.54,147.21,AU,OC;LSY-28.83,153.26,AU,OC;LTD30.15,9.7,LY,AF;LTI46.38,96.22,MN,AS;LTK35.4,35.95,SY,AS;LTM3.37,-59.79,GY,SA;LTN51.87,-0.37,GB,EU;LTO25.99,-111.35,MX,NA;LTU18.41,76.46,IN,AS;LTX-0.91,-78.62,EC,SA;LUA27.69,86.73,NP,AS;LUD-26.69,15.24,NA,AF;LUG46.0,8.91,CH,EU;LUK39.1,-84.42,US,NA;LUM24.4,98.53,CN,AS;LUN-15.33,28.45,ZM,AF;LUQ-33.27,-66.36,AR,SA;LUR68.88,-166.11,US,NA;LUV-5.76,132.76,ID,AS;LUX49.63,6.21,LU,EU;LUZ51.24,22.71,PL,EU;LVI-17.82,25.82,ZM,AF;LWB37.86,-80.4,US,NA;LWN40.75,43.86,AM,AS;LWS46.37,-117.01,US,NA;LXA29.3,90.91,CN,AS;LXR25.67,32.71,EG,AF;LYA34.74,112.39,CN,AS;LYC64.55,18.72,SE,EU;LYG34.41,119.18,CN,AS;LYH37.33,-79.2,US,NA;LYI35.05,118.41,CN,AS;LYP31.36,73.0,PK,AS;LYR78.25,15.47,NO,EU;LYS45.73,5.09,FR,EU;LZG31.5,106.03,CN,AS;LZH24.21,109.39,CN,AS;LZN26.16,119.96,TW,AS;LZO29.03,105.47,CN,AS;LZY29.3,94.34,CN,AS;MAA12.99,80.17,IN,AS;MAB-5.37,-49.14,BR,SA;MAD40.49,-3.57,ES,EU;MAF31.94,-102.2,US,NA;MAG-5.21,145.79,PG,OC;MAH39.86,4.22,ES,EU;MAJ7.07,171.27,MH,OC;MAK9.56,31.65,SS,AF;MAM25.77,-97.53,MX,NA;MAN53.35,-2.28,GB,EU;MAO-3.04,-60.05,BR,SA;MAQ16.7,98.55,TH,AS;MAR10.56,-71.73,VE,SA;MAS-2.06,147.42,PG,OC;MAU-16.43,-152.24,PF,OC;MAZ18.26,-67.15,PR,NA;MBA-4.03,39.59,KE,AF;MBD-25.8,25.55,ZA,AF;MBE44.3,143.4,JP,AS;MBI-8.92,33.27,TZ,AF;MBJ18.5,-77.91,JM,NA;MBS43.53,-84.08,US,NA;MBT12.37,123.63,PH,AS;MBW-37.98,145.1,AU,OC;MBX46.48,15.69,SI,EU;MCE37.28,-120.51,US,NA;MCG62.95,-155.61,US,NA;MCI39.3,-94.71,US,NA;MCK40.21,-100.59,US,NA;MCN32.69,-83.65,US,NA;MCO28.43,-81.31,US,NA;MCP0.05,-51.07,BR,SA;MCT23.6,58.29,OM,AS;MCW43.16,-93.33,US,NA;MCX42.82,47.65,RU,AS;MCY-26.59,153.08,AU,OC;MCZ-9.51,-35.79,BR,SA;MDC1.55,124.93,ID,AS;MDE6.16,-75.42,CO,SA;MDG44.53,129.57,CN,AS;MDI7.7,8.61,NG,AF;MDK0.02,18.29,CD,AF;MDL21.7,95.98,MM,AS;MDQ-37.93,-57.57,AR,SA;MDT40.19,-76.76,US,NA;MDU-6.15,143.66,PG,OC;MDW41.79,-87.75,US,NA;MDZ-32.83,-68.79,AR,SA;MEB-37.73,144.9,AU,OC;MEC-0.95,-80.68,EC,SA;MED24.55,39.71,SA,AS;MEE-21.48,168.04,NC,OC;MEG-9.53,16.31,AO,AF;MEH71.03,27.83,NO,EU;MEI32.33,-88.75,US,NA;MEL-37.67,144.84,AU,OC;MEM35.04,-89.98,US,NA;MEQ4.04,96.25,ID,AS;MEX19.44,-99.07,MX,NA;MFE26.18,-98.24,US,NA;MFK26.22,120.0,TW,AS;MFM22.15,113.59,MO,AS;MFR42.37,-122.87,US,NA;MFU-13.26,31.94,ZM,AF;MGA12.14,-86.17,NI,NA;MGB-37.74,140.78,AU,OC;MGC41.7,-86.82,US,NA;MGF-23.48,-52.02,BR,SA;MGH-30.86,30.34,ZA,AF;MGM32.3,-86.39,US,NA;MGQ2.01,45.3,SO,AF;MGW39.64,-79.92,US,NA;MGZ12.44,98.62,MM,AS;MHD36.23,59.64,IR,AS;MHG49.47,8.51,DE,EU;MHH26.51,-77.08,BS,NA;MHK39.14,-96.67,US,NA;MHQ60.12,19.9,FI,EU;MHT42.93,-71.44,US,NA;MHU-37.05,147.33,AU,OC;MIA25.8,-80.29,US,NA;MID20.93,-89.65,MX,NA;MIG31.43,104.74,CN,AS;MII-22.2,-49.93,BR,SA;MIM-36.91,149.9,AU,OC;MIR35.76,10.75,TN,AF;MIU11.85,13.08,NG,AF;MJF65.78,13.21,NO,EU;MJI32.89,13.29,LY,AF;MJK-25.9,113.58,AU,OC;MJM-6.12,23.57,CD,AF;MJN-15.67,46.35,MG,AF;MJT39.06,26.6,GR,EU;MJZ62.53,114.04,RU,AS;MKE42.95,-87.9,US,NA;MKG43.17,-86.24,US,NA;MKK21.15,-157.1,US,OC;MKL35.6,-88.92,US,NA;MKM2.88,112.04,MY,AS;MKP-16.58,-143.66,PF,OC;MKQ-8.52,140.42,ID,AS;MKR-26.61,118.55,AU,OC;MKU0.58,12.89,GA,AF;MKW-0.89,134.05,ID,AS;MKY-21.17,149.18,AU,OC;MKZ2.27,102.25,MY,AS;MLA35.85,14.49,MT,EU;MLB28.1,-80.64,US,NA;MLE4.19,73.53,MV,AS;MLG-7.93,112.71,ID,AS;MLI41.45,-90.51,US,NA;MLM19.85,-101.03,MX,NA;MLN35.28,-2.96,ES,AF;MLU32.51,-92.04,US,NA;MLW6.29,-10.76,LR,AF;MLX38.44,38.09,TR,AS;MMB43.88,144.16,JP,AS;MMD25.85,131.26,JP,AS;MME54.51,-1.43,GB,EU;MMG-28.12,117.84,AU,OC;MMH37.63,-118.84,US,NA;MMJ36.17,137.92,JP,AS;MMK68.78,32.75,RU,EU;MMO15.16,-23.21,CV,AF;MMX55.54,13.38,SE,EU;MMY24.78,125.29,JP,AS;MNC-14.49,40.71,MZ,AF;MNG-12.06,134.23,AU,OC;MNI16.79,-62.19,MS,NA;MNJ-21.2,48.36,MG,AF;MNL14.51,121.02,PH,AS;MNX-5.81,-61.28,BR,SA;MOB30.69,-88.24,US,NA;MOC-16.71,-43.82,BR,SA;MOG20.52,99.26,MM,AS;MOL62.74,7.26,NO,EU;MOQ-20.28,44.32,MG,AF;MOT48.26,-101.28,US,NA;MOV-22.06,148.08,AU,OC;MOZ-17.49,-149.76,PF,OC;MPA-17.63,24.18,NA,AF;MPH11.92,121.95,PH,AS;MPL43.58,3.96,FR,EU;MPM-25.92,32.57,MZ,AF;MPN-51.82,-58.45,FK,SA;MPY3.66,-54.04,GF,SA;MQF53.39,58.76,RU,AS;MQJ66.45,143.26,RU,AS;MQL-34.23,142.09,AU,OC;MQM37.22,40.63,TR,AS;MQN66.36,14.3,NO,EU;MQP-25.38,31.11,ZA,AF;MQS12.89,-61.18,VC,NA;MQT46.35,-87.4,US,NA;MQX13.47,39.53,ET,AF;MRE-1.4,35.01,KE,AF;MRI61.21,-149.84,US,NA;MRS43.44,5.21,FR,EU;MRU-20.43,57.68,MU,AF;MRV44.23,43.08,RU,EU;MRX30.56,49.15,IR,AS;MRY36.59,-121.84,US,NA;MRZ-29.5,149.85,AU,OC;MSJ40.7,141.37,JP,AS;MSL34.75,-87.61,US,NA;MSN43.14,-89.34,US,NA;MSO46.92,-114.09,US,NA;MSP44.88,-93.22,US,NA;MSQ53.89,28.04,BY,EU;MSR38.75,41.66,TR,AS;MSS44.94,-74.84,US,NA;MST50.91,5.77,NL,EU;MSU-29.46,27.55,LS,AF;MSY29.99,-90.26,US,NA;MSZ-15.26,12.15,AO,AF;MTJ38.51,-107.89,US,NA;MTR8.82,-75.83,CO,SA;MTT18.1,-94.58,MX,NA;MTY25.78,-100.11,MX,NA;MUA-8.33,157.26,SB,OC;MUB-19.97,23.43,BW,AF;MUC48.35,11.79,DE,EU;MUE20.0,-155.67,US,OC;MUH31.32,27.22,EG,AF;MUN9.75,-63.15,VE,SA;MUR4.18,114.33,MY,AS;MUX30.2,71.42,PK,AS;MVB-1.66,13.44,GA,AF;MVD-34.84,-56.03,UY,SA;MVF-5.2,-37.36,BR,SA;MVP1.25,-70.23,CO,SA;MVQ53.95,30.1,BY,EU;MVR10.45,14.26,CM,AF;MVT-14.87,-148.72,PF,OC;MWA37.75,-89.02,US,NA;MWL32.78,-98.06,US,NA;MWX34.99,126.38,KR,AS;MWZ-2.45,32.94,TZ,AF;MXL32.63,-115.24,MX,NA;MXP45.63,8.73,IT,EU;MXV49.66,100.1,MN,AS;MXX60.96,14.51,SE,EU;MYA-35.9,150.14,AU,OC;MYD-3.23,40.1,KE,AF;MYE34.07,139.56,JP,AS;MYG22.38,-73.01,BS,NA;MYJ33.83,132.7,JP,AS;MYL44.89,-116.1,US,NA;MYP37.62,61.9,TM,AS;MYQ12.23,76.65,IN,AS;MYR33.68,-78.93,US,NA;MYT25.38,97.35,MM,AS;MYU60.37,-166.27,US,NA;MYW-10.34,40.18,TZ,AF;MYY4.32,113.99,MY,AS;MZG23.57,119.63,TW,AS;MZH40.83,35.52,TR,AS;MZI14.51,-4.08,ML,AF;MZL5.03,-75.46,CO,SA;MZO20.29,-77.09,CU,NA;MZQ-27.63,32.04,ZA,AF;MZR36.7,67.21,AF,AS;MZS28.82,78.92,IN,AS;MZT23.16,-106.26,MX,NA;MZV4.05,114.81,MY,AS;MZW33.54,-0.24,DZ,AF;NAA-30.32,149.83,AU,OC;NAG21.09,79.05,IN,AS;NAH3.68,125.53,ID,AS;NAJ39.19,45.46,AZ,AS;NAL43.51,43.64,RU,EU;NAM-3.14,126.98,ID,AS;NAN-17.76,177.44,FJ,OC;NAP40.89,14.29,IT,EU;NAQ77.49,-69.39,GL,NA;NAS25.04,-77.47,BS,NA;NAT-5.77,-35.37,BR,SA;NAV38.77,34.53,TR,AS;NAW6.52,101.74,TH,AS;NBC55.56,52.09,RU,AS;NBE36.08,10.44,TN,AF;NBJ-9.05,13.5,AO,AF;NBO-1.32,36.93,KE,AF;NBS42.07,127.6,CN,AS;NCA21.92,-71.94,TC,NA;NCE43.66,7.22,FR,EU;NCL55.04,-1.69,GB,EU;NCU42.49,59.62,UZ,AS;NCY45.93,6.1,FR,EU;NDB20.93,-17.03,MR,AF;NDC19.18,77.32,IN,AS;NDG47.23,123.91,CN,AS;NDJ12.13,15.03,TD,AF;NDR34.99,-3.03,MA,AF;NDU-17.96,19.72,NA,AF;NEC-38.49,-58.82,AR,SA;NER56.91,124.91,RU,AS;NEV17.21,-62.59,KN,NA;NGB29.83,121.46,CN,AS;NGE7.36,13.56,CM,AF;NGO34.86,136.8,JP,AS;NGQ32.1,80.05,CN,AS;NGS32.92,129.91,JP,AS;NHV-8.8,-140.23,PF,OC;NIM13.48,2.18,NE,AF;NJC60.95,76.48,RU,AS;NJF31.99,44.41,IQ,AS;NKC18.31,-15.97,MR,AF;NKG31.74,118.87,CN,AS;NKM35.26,136.92,JP,AS;NKT37.36,42.06,TR,AS;NLA-12.97,28.52,ZM,AF;NLD27.44,-99.57,MX,NA;NLH27.54,100.76,CN,AS;NLI53.15,140.65,RU,AS;NLK-29.04,167.94,NF,OC;NLT43.43,83.38,CN,AS;NLU19.74,-99.02,MX,NA;NMA40.98,71.56,UZ,AS;NMF5.82,73.47,MV,AS;NMI18.98,73.07,IN,AS;NNG22.6,108.18,CN,AS;NNM67.64,53.12,RU,EU;NNT18.81,100.78,TH,AS;NOB9.98,-85.65,CR,NA;NOC53.91,-8.82,IE,EU;NOJ63.18,75.27,RU,AS;NOP42.02,35.07,TR,AS;NOS-13.31,48.31,MG,AF;NOU-22.01,166.21,NC,OC;NOV-12.81,15.76,AO,AF;NOZ53.81,86.88,RU,AS;NPE-39.47,176.87,NZ,OC;NPL-39.01,174.18,NZ,OC;NPO-0.35,111.75,ID,AS;NPT41.53,-71.28,US,NA;NQN-38.95,-68.16,AR,SA;NQY50.44,-5.0,GB,EU;NQZ51.03,71.47,KZ,AS;NRA-34.7,146.51,AU,OC;NRK58.59,16.25,SE,EU;NRN51.6,6.14,DE,EU;NRR18.25,-65.64,PR,NA;NRT35.77,140.39,JP,AS;NSH36.66,51.46,IR,AS;NSI3.72,11.55,CM,AF;NSK69.31,87.33,RU,AS;NSN-41.3,173.22,NZ,OC;NST8.54,99.94,TH,AS;NTE47.15,-1.61,FR,EU;NTG32.07,120.98,CN,AS;NTL-32.8,151.84,AU,OC;NTN-17.68,141.07,AU,OC;NTQ37.29,136.96,JP,AS;NTX3.91,108.39,ID,AS;NUE49.5,11.08,DE,EU;NUI70.21,-151.01,US,NA;NUM27.92,35.29,SA,AS;NUX66.07,76.52,RU,AS;NVA2.95,-75.29,CO,SA;NVI40.12,65.17,UZ,AS;NVT-26.88,-48.65,BR,SA;NWI52.68,1.28,GB,EU;NYA62.11,65.61,RU,EU;NYI7.36,-2.33,GH,AF;NYK-0.06,37.04,KE,AF;NYM65.48,72.7,RU,AS;NYO58.79,16.91,SE,EU;NYT19.62,96.2,MM,AS;NZC-14.85,-74.96,PE,SA;NZH49.57,117.33,CN,AS;NZL47.87,122.77,CN,AS;OAJ34.83,-77.61,US,NA;OAK37.72,-122.22,US,NA;OAX17.0,-96.73,MX,NA;OBO42.73,143.22,JP,AS;OCC-0.46,-76.99,EC,SA;OCE38.31,-75.12,US,NA;OCJ18.4,-76.97,JM,NA;OCS0.91,9.33,GQ,AF;ODB37.84,-4.85,ES,EU;ODE55.48,10.33,DK,EU;OEC-9.2,124.34,TL,AS;OER63.41,18.99,SE,EU;OGD41.2,-112.01,US,NA;OGG20.9,-156.43,US,OC;OGL6.81,-58.11,GY,SA;OGN24.47,122.98,JP,AS;OGS44.68,-75.47,US,NA;OGU40.97,38.09,TR,AS;OGX31.92,5.41,DZ,AF;OGZ43.21,44.61,RU,EU;OHD41.18,20.74,MK,EU;OHE52.92,122.42,CN,AS;OHO59.41,143.06,RU,AS;OHS24.39,56.63,OM,AS;OIM34.78,139.36,JP,AS;OIR42.07,139.43,JP,AS;OIT33.48,131.74,JP,AS;OKA26.19,127.64,JP,AS;OKC35.39,-97.6,US,NA;OKD43.12,141.38,JP,AS;OKE27.43,128.71,JP,AS;OKI36.18,133.32,JP,AS;OKJ34.76,133.85,JP,AS;OKL-4.91,140.63,ID,AS;OKY-27.41,151.74,AU,OC;OLA63.7,9.6,NO,EU;OLB40.9,9.52,IT,EU;OLF48.09,-105.57,US,NA;OLM46.97,-122.9,US,NA;OLZ60.4,120.48,RU,AS;OMA41.3,-95.89,US,NA;OMD-28.59,16.45,NA,AF;OME64.51,-165.45,US,NA;OMH37.67,45.07,IR,AS;OMN40.01,68.41,UZ,AS;OMO43.28,17.85,BA,EU;OMR47.03,21.9,RO,EU;OMS54.96,73.31,RU,AS;OND-17.88,15.95,NA,AF;ONJ40.19,140.37,JP,AS;ONQ41.51,32.09,TR,AS;ONT34.06,-117.6,US,NA;ONX9.36,-79.87,PA,NA;OOL-28.17,153.51,AU,OC;OOM-36.3,148.97,AU,OC;OPF25.91,-80.28,US,NA;OPO41.25,-8.68,PT,EU;OPU-8.05,142.93,PG,OC;ORB59.22,15.04,SE,EU;ORD41.98,-87.9,US,NA;ORF36.9,-76.2,US,NA;ORH42.27,-71.88,US,NA;ORK51.84,-8.49,IE,EU;ORN35.62,-0.62,DZ,AF;ORT62.96,-141.93,US,NA;ORU-17.96,-67.08,BO,SA;ORY48.73,2.36,FR,EU;OSD63.19,14.5,SE,EU;OSI45.46,18.81,HR,EU;OSL60.19,11.1,NO,EU;OSR49.7,18.11,CZ,EU;OSS40.61,72.79,KG,AS;OST51.2,2.87,BE,EU;OSW51.07,58.6,RU,AS;OTH43.42,-124.25,US,NA;OTP44.57,26.1,RO,EU;OTZ66.88,-162.6,US,NA;OUA12.35,-1.51,BF,AF;OUD34.79,-1.93,MA,AF;OUL64.93,25.35,FI,EU;OUZ22.76,-12.48,MR,AF;OVB55.02,82.62,RU,EU;OVD43.56,-6.03,ES,EU;OVS61.33,63.6,RU,AS;OWB37.74,-87.17,US,NA;OXB11.89,-15.65,GW,AF;OYE1.54,11.58,GA,AF;OZC8.18,123.84,PH,AS;OZG30.27,-5.86,MA,AF;OZZ30.94,-6.91,MA,AF;PAB21.99,82.11,IN,AS;PAC8.97,-79.56,PA,NA;PAD51.61,8.62,DE,EU;PAE47.91,-122.28,US,NA;PAG7.83,123.46,PH,AS;PAH37.06,-88.77,US,NA;PAP18.58,-72.29,HT,NA;PAT25.59,85.09,IN,AS;PAV-9.4,-38.25,BR,SA;PAZ20.6,-97.46,MX,NA;PBC19.16,-98.37,MX,NA;PBD21.65,69.66,IN,AS;PBG44.65,-73.47,US,NA;PBH27.4,89.42,BT,AS;PBM5.45,-55.19,SR,SA;PBO-23.17,117.75,AU,OC;PBR15.73,-88.58,GT,NA;PBU27.33,97.43,MM,AS;PCL-8.38,-74.57,PE,SA;PCP1.66,7.41,ST,AF;PCR6.18,-67.49,CO,SA;PDA3.85,-67.91,CO,SA;PDG-0.79,100.28,ID,AS;PDK33.88,-84.3,US,NA;PDL37.74,-25.7,PT,EU;PDO-3.29,103.88,ID,AS;PDP-34.86,-55.09,UY,SA;PDS28.63,-100.54,MX,NA;PDT45.7,-118.84,US,NA;PDV42.07,24.85,BG,EU;PDX45.59,-122.6,US,NA;PED50.02,15.74,CZ,EU;PEE57.91,56.02,RU,AS;PEG43.1,12.51,IT,EU;PEI4.81,-75.74,CO,SA;PEK40.08,116.6,CN,AS;PEM-12.61,-69.23,PE,SA;PEN5.3,100.28,MY,AS;PER-31.94,115.97,AU,OC;PES61.89,34.15,RU,EU;PET-31.72,-52.33,BR,SA;PEV45.99,18.24,HU,EU;PEW33.99,71.51,PK,AS;PEX65.12,57.13,RU,EU;PEZ53.11,45.02,RU,AS;PFB-28.24,-52.33,BR,SA;PFO34.72,32.49,CY,AS;PGA36.92,-111.45,US,NA;PGD26.92,-81.99,US,NA;PGF42.74,2.87,FR,EU;PGH29.03,79.47,IN,AS;PGK-2.16,106.14,ID,AS;PGU27.38,52.74,IR,AS;PGV35.64,-77.38,US,NA;PGZ-25.18,-50.14,BR,SA;PHB-2.89,-41.73,BR,SA;PHC5.02,6.95,NG,AF;PHE-20.38,118.63,AU,OC;PHF37.13,-76.49,US,NA;PHG4.85,7.02,NG,AF;PHH28.18,84.01,NP,AS;PHL39.87,-75.24,US,NA;PHS16.78,100.28,TH,AS;PHW-23.94,31.16,ZA,AF;PHX33.44,-112.01,US,NA;PHY16.68,101.19,TH,AS;PIA40.66,-89.69,US,NA;PIB31.47,-89.34,US,NA;PIE27.91,-82.69,US,NA;PIH42.91,-112.6,US,NA;PIK55.5,-4.58,GB,EU;PIR44.38,-100.29,US,NA;PIS46.59,0.31,FR,EU;PIT40.49,-80.23,US,NA;PIU-5.21,-80.62,PE,SA;PIX38.55,-28.44,PT,EU;PIZ69.73,-163.01,US,NA;PJM8.53,-83.3,CR,NA;PKB39.35,-81.44,US,NA;PKC53.17,158.45,RU,AS;PKE-33.13,148.24,AU,OC;PKR28.2,83.98,NP,AS;PKU0.46,101.44,ID,AS;PKV57.78,28.39,RU,EU;PKX39.5,116.41,CN,AS;PKY-2.23,113.94,ID,AS;PKZ15.13,105.78,LA,AS;PLJ16.54,-88.36,BZ,NA;PLM-2.9,104.7,ID,AS;PLN45.57,-84.8,US,NA;PLO-34.61,135.88,AU,OC;PLQ55.97,21.09,LT,EU;PLS21.77,-72.27,TC,NA;PLW-0.92,119.91,ID,AS;PLX50.35,80.23,KZ,AS;PLZ-33.99,25.62,ZA,AF;PMC-41.44,-73.09,CL,SA;PMF44.83,10.3,IT,EU;PMG-22.55,-55.7,BR,SA;PMI39.55,2.74,ES,EU;PMO38.18,13.09,IT,EU;PMQ-46.54,-70.98,AR,SA;PMR-40.32,175.62,NZ,OC;PMV10.91,-63.97,VE,NA;PMW-10.29,-48.36,BR,SA;PMY-42.76,-65.1,AR,SA;PNA42.77,-1.65,ES,EU;PNI6.99,158.21,FM,OC;PNK-0.15,109.4,ID,AS;PNL36.82,11.97,IT,EU;PNP-8.8,148.31,PG,OC;PNQ18.58,73.92,IN,AS;PNR-4.82,11.89,CG,AF;PNS30.47,-87.19,US,NA;PNT-51.67,-72.53,CL,SA;PNY11.97,79.81,IN,AS;PNZ-9.36,-40.57,BR,SA;POA-29.99,-51.17,BR,SA;POG-0.71,8.75,GA,AF;POL-12.99,40.52,MZ,AF;POM-9.44,147.22,PG,OC;POP19.76,-70.57,DO,NA;POR61.46,21.8,FI,EU;POS10.6,-61.34,TT,NA;POZ52.42,16.82,PL,EU;PPB-22.18,-51.42,BR,SA;PPG-14.33,-170.71,AS,OC;PPK54.78,69.19,KZ,AS;PPN2.45,-76.61,CO,SA;PPP-20.49,148.55,AU,OC;PPS9.74,118.76,PH,AS;PPT-17.55,-149.61,PF,OC;PQC10.17,103.99,VN,AS;PQI46.69,-68.04,US,NA;PQQ-31.44,152.86,AU,OC;PRA-31.79,-60.48,AR,SA;PRC34.65,-112.42,US,NA;PRG50.1,14.26,CZ,EU;PRI-4.32,55.69,SC,AF;PRM37.15,-8.58,PT,EU;PRN42.57,21.04,XK,EU;PSA43.68,10.39,IT,EU;PSC46.26,-119.12,US,NA;PSD31.28,32.24,EG,AF;PSE18.01,-66.56,PR,NA;PSG56.8,-132.95,US,NA;PSM43.08,-70.82,US,NA;PSO1.4,-77.29,CO,SA;PSP33.83,-116.51,US,NA;PSR42.43,14.18,IT,EU;PSS-27.39,-55.97,AR,SA;PSU0.83,112.94,ID,AS;PSZ-18.98,-57.82,BO,SA;PTG-23.85,29.46,ZA,AF;PTH56.96,-158.63,US,NA;PTJ-38.32,141.47,AU,OC;PTP16.27,-61.53,GP,NA;PTU59.02,-161.83,US,NA;PTY9.07,-79.38,PA,NA;PUB38.29,-104.5,US,NA;PUD-47.74,-65.9,AR,SA;PUF43.38,-0.42,FR,EU;PUG-32.51,137.72,AU,OC;PUJ18.57,-68.36,DO,NA;PUQ-53.0,-70.85,CL,SA;PUS35.18,128.94,KR,AS;PUU0.51,-76.5,CO,SA;PUW46.74,-117.11,US,NA;PUY44.89,13.92,HR,EU;PUZ14.05,-83.39,NI,NA;PVA13.36,-81.36,CO,NA;PVD41.73,-71.43,US,NA;PVG31.14,121.81,CN,AS;PVH-8.71,-63.9,BR,SA;PVK38.93,20.77,GR,EU;PVR20.68,-105.25,MX,NA;PVU40.22,-111.72,US,NA;PWE69.78,170.6,RU,AS;PWM43.65,-70.31,US,NA;PWQ52.19,77.07,KZ,AS;PXM15.88,-97.09,MX,NA;PXO33.07,-16.35,PT,EU;PXR14.87,103.5,TH,AS;PXU14.0,108.02,VN,AS;PYJ66.4,112.03,RU,AS;PYK35.78,50.83,IR,AS;PZB-29.65,30.4,ZA,AF;PZH31.36,69.46,PK,AS;PZI26.54,101.8,CN,AS;PZO8.29,-62.76,VE,SA;PZU19.43,37.23,SD,AF;QBC52.39,-126.6,CA,NA;QOW5.43,7.21,NG,AF;QRO20.62,-100.19,MX,NA;QRW5.6,5.82,NG,AF;QSF36.18,5.33,DZ,AF;QSR40.62,14.91,IT,EU;QSZ38.25,77.06,CN,AS;QUO4.87,8.09,NG,AF;RAB-4.34,152.38,PG,OC;RAE30.91,41.14,SA,AS;RAH29.63,43.49,SA,AS;RAI14.94,-23.48,CV,AF;RAK31.6,-8.04,MA,AF;RAO-21.13,-47.77,BR,SA;RAP44.05,-103.06,US,NA;RAR-21.2,-159.81,CK,OC;RAS37.32,49.62,IR,AS;RBA34.05,-6.75,MA,AF;RBR-9.87,-67.89,BR,SA;RBY64.73,-155.47,US,NA;RCB-28.74,32.09,ZA,AF;RCH11.53,-72.93,CO,SA;RDD40.51,-122.29,US,NA;RDM44.25,-121.15,US,NA;RDO51.39,21.21,PL,EU;RDP23.62,87.24,IN,AS;RDU35.88,-78.79,US,NA;RDZ44.41,2.48,FR,EU;REC-8.13,-34.92,BR,SA;REG38.07,15.65,IT,EU;REL-43.21,-65.27,AR,SA;REN51.79,55.46,RU,AS;RER14.52,-91.7,GT,NA;RES-27.45,-59.06,AR,SA;REU41.15,1.17,ES,EU;REW24.5,81.22,IN,AS;REX26.01,-98.23,MX,NA;RFD42.2,-89.1,US,NA;RFP-16.72,-151.47,PF,OC;RGA-53.78,-67.75,AR,SA;RGI-14.95,-147.66,PF,OC;RGL-51.61,-69.31,AR,SA;RGN16.91,96.13,MM,AS;RGO41.43,129.65,KP,AS;RHD-27.5,-64.94,AR,SA;RHI45.63,-89.47,US,NA;RHO36.41,28.09,GR,AS;RIA-29.71,-53.69,BR,SA;RIB-11.01,-66.08,BO,SA;RIC37.51,-77.32,US,NA;RIS45.24,141.19,JP,AS;RIW43.06,-108.46,US,NA;RIX56.92,23.97,LV,EU;RIY14.66,49.38,YE,AS;RIZ35.41,119.32,CN,AS;RJA17.11,81.81,IN,AS;RJH24.44,88.62,BD,AS;RJK45.22,14.57,HR,EU;RJL42.46,-2.32,ES,EU;RJN30.3,56.05,IR,AS;RKD44.06,-69.1,US,NA;RKE55.59,12.13,DK,EU;RKS41.59,-109.07,US,NA;RKT25.61,55.94,AE,AS;RKV64.13,-21.94,IS,EU;RKZ29.35,89.3,CN,AS;RLG53.92,12.28,DE,EU;RLK40.93,107.74,CN,AS;RMA-26.55,148.77,AU,OC;RMF25.56,34.59,EG,AF;RMI44.02,12.61,IT,EU;RML6.82,79.89,LK,AS;RMO46.93,28.93,MD,EU;RMQ24.26,120.62,TW,AS;RMU37.8,-1.12,ES,EU;RMZ58.06,68.35,RU,AS;RNB56.27,15.27,SE,EU;RNJ27.04,128.4,JP,AS;RNN55.06,14.76,DK,EU;RNO39.5,-119.77,US,NA;RNS48.07,-1.73,FR,EU;ROA37.33,-79.98,US,NA;ROB6.23,-10.36,LR,AF;ROC43.12,-77.67,US,NA;ROI16.12,103.77,TH,AS;ROK-23.38,150.48,AU,OC;ROO-16.58,-54.72,BR,SA;ROP14.17,145.24,MP,OC;ROR7.37,134.54,PW,OC;ROS-32.9,-60.78,AR,SA;ROT-38.11,176.32,NZ,OC;ROW33.3,-104.53,US,NA;RPR21.18,81.74,IN,AS;RQA38.97,88.01,CN,AS;RRG-19.76,63.36,MU,AF;RRS62.58,11.34,NO,EU;RSA-36.59,-64.28,AR,SA;RSD24.89,-76.18,BS,NA;RSI25.63,37.09,SA,AS;RST43.91,-92.5,US,NA;RSU34.84,127.62,KR,AS;RSW26.53,-81.75,US,NA;RTB16.32,-86.52,HN,NA;RTM51.96,4.44,NL,EU;RUA3.05,30.91,UG,AF;RUH24.96,46.7,SA,AS;RUN-20.89,55.52,RE,AF;RUR-22.43,-151.36,PF,OC;RUT43.53,-72.95,US,NA;RVK64.84,11.15,NO,EU;RVN66.56,25.83,FI,EU;RVY-30.97,-55.48,UY,SA;RXS11.6,122.75,PH,AS;RYK28.38,70.28,PK,AS;RZE50.11,22.02,PL,EU;RZR36.91,50.69,IR,AS;RZV41.18,40.85,TR,AS;SAB17.65,-63.22,BQ,NA;SAF35.62,-106.09,US,NA;SAG19.69,74.37,IN,AS;SAH15.48,44.22,YE,AS;SAI13.37,104.22,KH,AS;SAL13.44,-89.06,SV,NA;SAN32.73,-117.19,US,NA;SAP15.45,-87.92,HN,NA;SAQ25.05,-78.05,BS,NA;SAT29.53,-98.47,US,NA;SAV32.13,-81.2,US,NA;SAW40.9,29.31,TR,AS;SBA34.43,-119.84,US,NA;SBD34.1,-117.24,US,NA;SBH17.9,-62.84,BL,NA;SBN41.71,-86.32,US,NA;SBP35.24,-120.64,US,NA;SBT71.22,72.05,RU,AS;SBW2.26,111.99,MY,AS;SBY38.34,-75.51,US,NA;SBZ45.79,24.09,RO,EU;SCC70.19,-148.46,US,NA;SCE40.85,-77.85,US,NA;SCK37.89,-121.24,US,NA;SCL-33.39,-70.79,CL,SA;SCN49.21,7.11,DE,EU;SCO43.86,51.09,KZ,AS;SCQ42.9,-8.42,ES,EU;SCR61.17,12.83,SE,EU;SCT12.63,53.91,YE,AS;SCU19.97,-75.84,CU,NA;SCV47.69,26.35,RO,EU;SCW61.65,50.85,RU,EU;SDD-14.92,13.58,AO,AF;SDE-27.77,-64.31,AR,SA;SDF38.17,-85.74,US,NA;SDG35.25,47.01,IR,AS;SDJ38.14,140.92,JP,AS;SDK5.9,118.06,MY,AS;SDL62.53,17.44,SE,EU;SDP55.31,-160.52,US,NA;SDQ18.43,-69.67,DO,NA;SDR43.43,-3.82,ES,EU;SDS38.06,138.41,JP,AS;SDU-22.91,-43.16,BR,SA;SDW16.0,73.53,IN,AS;SDY47.71,-104.19,US,NA;SEA47.45,-122.31,US,NA;SEB26.99,14.47,LY,AF;SEK67.48,153.74,RU,AS;SEN51.57,0.69,GB,EU;SEZ-4.67,55.52,SC,AF;SFA34.72,10.69,TN,AF;SFB28.77,-81.23,US,NA;SFG18.1,-63.05,MF,NA;SFJ67.01,-50.72,GL,NA;SFN-31.71,-60.81,AR,SA;SFO37.62,-122.37,US,NA;SFS14.79,120.27,PH,AS;SFT64.62,21.08,SE,EU;SGC61.34,73.41,RU,AS;SGD54.96,9.79,DK,EU;SGF37.25,-93.39,US,NA;SGN10.82,106.65,VN,AS;SGU37.04,-113.51,US,NA;SHA31.2,121.33,CN,AS;SHB43.58,144.96,JP,AS;SHD38.26,-78.9,US,NA;SHE41.64,123.48,CN,AS;SHI24.83,125.14,JP,AS;SHJ25.33,55.52,AE,AS;SHL25.7,91.98,IN,AS;SHM33.66,135.36,JP,AS;SHO-26.36,31.72,SZ,AF;SHR44.77,-106.98,US,NA;SHS30.29,112.45,CN,AS;SHV32.44,-93.83,US,NA;SHW17.47,47.12,SA,AS;SID16.74,-22.95,CV,AF;SIG18.46,-66.1,PR,NA;SIN1.35,103.99,SG,AS;SIS-27.65,23.0,ZA,AF;SIT57.05,-135.36,US,NA;SJC37.36,-121.93,US,NA;SJD23.15,-109.72,MX,NA;SJE2.58,-72.64,CO,SA;SJI12.36,121.05,PH,AS;SJJ43.82,18.33,BA,EU;SJK-23.23,-45.86,BR,SA;SJL-0.15,-66.99,BR,SA;SJO9.99,-84.21,CR,NA;SJP-20.82,-49.41,BR,SA;SJT31.36,-100.5,US,NA;SJU18.44,-66.0,PR,NA;SJW38.28,114.7,CN,AS;SJZ38.67,-28.18,PT,EU;SKB17.31,-62.72,KN,NA;SKD39.7,66.98,UZ,AS;SKG40.52,22.97,GR,EU;SKN68.58,15.03,NO,EU;SKO12.92,5.21,NG,AF;SKP41.96,21.62,MK,EU;SKT32.54,74.36,PK,AS;SKX54.13,45.21,RU,EU;SKZ27.72,68.79,PK,AS;SLA-24.86,-65.49,AR,SA;SLC40.79,-111.98,US,NA;SLD48.64,19.13,SK,EU;SLE44.91,-123.0,US,NA;SLK44.39,-74.2,US,NA;SLL17.04,54.09,OM,AS;SLM40.95,-5.5,ES,EU;SLN38.79,-97.65,US,NA;SLP22.26,-100.94,MX,NA;SLU14.02,-60.99,LC,NA;SLW25.54,-100.93,MX,NA;SLY66.59,66.61,RU,AS;SLZ-2.59,-44.24,BR,SA;SMA36.97,-25.17,PT,EU;SMF38.7,-121.59,US,NA;SMI37.69,26.91,GR,EU;SML23.58,-75.27,BS,NA;SMN45.12,-113.88,US,NA;SMR11.12,-74.23,CO,SA;SMS-17.09,49.82,MG,AF;SMW26.73,-11.68,EH,AF;SMX34.9,-120.46,US,NA;SNA33.68,-117.87,US,NA;SNB-11.42,130.65,AU,OC;SNC-2.21,-80.99,EC,SA;SNE16.59,-24.28,CV,AF;SNN52.7,-8.92,IE,EU;SNO17.2,104.12,TH,AS;SNP57.17,-170.22,US,NA;SNU22.49,-79.94,CU,NA;SNV4.55,-61.15,VE,SA;SNW18.46,94.3,MM,AS;SOB46.69,17.16,HU,EU;SOC-7.52,110.76,ID,AS;SOF42.7,23.42,BG,EU;SOJ69.79,20.96,NO,EU;SOM8.95,-64.15,VE,SA;SON-15.51,167.22,VU,OC;SOQ-0.89,131.29,ID,AS;SOU50.95,-1.36,GB,EU;SOW34.26,-110.01,US,NA;SPC28.63,-17.76,ES,AF;SPD25.76,88.91,BD,AS;SPI39.84,-89.68,US,NA;SPN15.12,145.73,MP,OC;SPP-14.66,17.72,AO,AF;SPR17.91,-87.97,BZ,NA;SPS33.99,-98.49,US,NA;SPU43.54,16.3,HR,EU;SPX30.11,30.9,EG,AF;SPY4.75,-6.66,CI,AF;SQD28.38,117.96,CN,AS;SQG-0.05,111.46,ID,AS;SQJ26.43,117.83,CN,AS;SQL37.51,-122.25,US,NA;SRE-19.25,-65.15,BO,SA;SRG-6.97,110.37,ID,AS;SRP59.79,5.34,NO,EU;SRQ27.39,-82.55,US,NA;SRT1.73,33.62,UG,AF;SRY36.64,53.19,IR,AS;SRZ-17.81,-63.17,BO,SA;SSA-12.91,-38.32,BR,SA;SSG3.76,8.71,GQ,AF;SSH27.98,34.39,EG,AS;SSJ65.96,12.47,NO,EU;SST-36.54,-56.72,AR,SA;SSY-6.27,14.25,AO,AF;STC45.55,-94.06,US,NA;STD7.57,-72.04,VE,SA;STG56.58,-169.66,US,NA;STI19.4,-70.6,DO,NA;STL38.75,-90.37,US,NA;STM-2.42,-54.79,BR,SA;STN51.88,0.23,GB,EU;STR48.69,9.22,DE,EU;STS38.51,-122.81,US,NA;STT18.34,-64.98,VI,NA;STV21.12,72.74,IN,AS;STW45.11,42.11,RU,EU;STX17.7,-64.8,VI,NA;SUB-7.38,112.79,ID,AS;SUF38.91,16.25,IT,EU;SUG9.76,125.48,PH,AS;SUI42.86,41.13,GE,AS;SUJ47.7,22.89,RO,EU;SUN43.5,-114.3,US,NA;SUV-18.04,178.56,FJ,OC;SUX42.4,-96.38,US,NA;SVA63.69,-170.49,US,NA;SVB-14.28,50.17,MG,AF;SVC32.64,-108.15,US,NA;SVD13.16,-61.15,VC,NA;SVG58.88,5.64,NO,EU;SVI2.15,-74.77,CO,SA;SVJ68.24,14.67,NO,EU;SVL61.94,28.95,FI,EU;SVO55.98,37.39,RU,EU;SVQ37.42,-5.89,ES,EU;SVX56.74,60.8,RU,AS;SVZ7.84,-72.44,VE,SA;SWA23.55,116.5,CN,AS;SWF41.5,-74.11,US,NA;SWO36.16,-97.09,US,NA;SXB48.54,7.63,FR,EU;SXM18.04,-63.11,SX,NA;SXR33.99,74.77,IN,AS;SYD-33.95,151.18,AU,OC;SYO38.81,139.79,JP,AS;SYQ9.96,-84.14,CR,NA;SYR43.11,-76.11,US,NA;SYS71.93,114.08,RU,AS;SYX18.3,109.41,CN,AS;SYY58.22,-6.33,GB,EU;SYZ29.54,52.59,IR,AS;SZA-6.14,12.37,AO,AF;SZB3.13,101.55,MY,AS;SZF41.25,36.57,TR,AS;SZG47.79,13.0,AT,EU;SZH39.27,112.69,CN,AS;SZK-24.96,31.59,ZA,AF;SZX22.64,113.8,CN,AS;SZY53.48,20.94,PL,EU;SZZ53.58,14.9,PL,EU;TAB11.15,-60.83,TT,NA;TAC11.23,125.03,PH,AS;TAE35.89,128.66,KR,AS;TAG9.57,123.77,PH,AS;TAH-19.46,169.22,VU,OC;TAI13.69,44.14,YE,AS;TAK34.21,134.02,JP,AS;TAM22.29,-97.87,MX,NA;TAO36.36,120.09,CN,AS;TAP14.79,-92.37,MX,NA;TAS41.26,69.28,UZ,AS;TAT49.07,20.24,SK,EU;TAY58.31,26.69,EE,EU;TAZ41.76,59.84,TM,AS;TBB13.05,109.33,VN,AS;TBH12.31,122.08,PH,AS;TBI24.32,-75.45,BS,NA;TBJ36.98,8.88,TN,AF;TBN37.74,-92.14,US,NA;TBP-3.55,-80.38,PE,SA;TBS41.67,44.95,GE,AS;TBT-4.26,-69.94,BR,SA;TBU-21.24,-175.15,TO,OC;TBZ38.13,46.24,IR,AS;TCA-19.63,134.18,AU,OC;TCB26.75,-77.39,BS,NA;TCO1.81,-78.75,CO,SA;TCP29.59,34.78,EG,AS;TCQ-18.05,-70.28,PE,SA;TCZ24.94,98.49,CN,AS;TDD-14.82,-64.92,BO,SA;TDK45.12,78.44,KZ,AS;TDX12.27,102.32,TH,AS;TEB40.85,-74.06,US,NA;TEE35.43,8.12,DZ,AF;TEN27.88,109.31,CN,AS;TEQ41.14,27.92,TR,EU;TER38.76,-27.09,PT,EU;TET-16.1,33.64,MZ,AF;TEX37.95,-107.91,US,NA;TEZ26.71,92.78,IN,AS;TFF-3.38,-64.72,BR,SA;TFN28.48,-16.34,ES,AF;TFS28.04,-16.57,ES,AF;TFU30.31,104.44,CN,AS;TGD42.36,19.25,ME,EU;TGG5.38,103.1,MY,AS;TGJ-21.1,167.8,NC,OC;TGM46.47,24.41,RO,EU;TGO43.56,122.2,CN,AS;TGR33.07,6.09,DZ,AF;TGT-5.09,39.07,TZ,AF;TGU14.06,-87.22,HN,NA;TGZ16.56,-93.03,MX,NA;THE-5.06,-42.82,BR,SA;THG-24.49,150.58,AU,OC;THL20.48,99.94,MM,AS;THN58.32,12.35,SE,EU;THQ34.56,105.86,CN,AS;THR35.69,51.31,IR,AS;THS17.24,99.82,TH,AS;TIA41.41,19.72,AL,EU;TIF21.48,40.54,SA,AS;TIH-15.12,-148.23,PF,OC;TIJ32.54,-116.97,MX,NA;TIM-4.53,136.89,ID,AS;TIN27.7,-8.17,DZ,AF;TIQ15.0,145.62,MP,OC;TIR13.63,79.54,IN,AS;TIU-44.3,171.23,NZ,OC;TIV42.4,18.72,ME,EU;TIW47.27,-122.58,US,NA;TJA-21.56,-64.7,BO,SA;TJG-2.22,115.44,ID,AS;TJH35.51,134.79,JP,AS;TJK40.32,36.39,TR,AS;TJM57.18,65.33,RU,AS;TJU37.99,69.81,TJ,AS;TKD4.9,-1.77,GH,AF;TKF39.32,-120.14,US,NA;TKG-5.25,105.18,ID,AS;TKK7.46,151.84,FM,OC;TKN27.84,128.88,JP,AS;TKP-14.71,-145.25,PF,OC;TKS34.13,134.61,JP,AS;TKU60.51,22.26,FI,EU;TKX-14.46,-145.02,PF,OC;TLC19.34,-99.57,MX,NA;TLE-23.38,43.73,MG,AF;TLH30.4,-84.35,US,NA;TLL59.41,24.83,EE,EU;TLM35.01,-1.46,DZ,AF;TLN43.1,6.15,FR,EU;TLQ43.03,89.1,CN,AS;TLS43.63,1.36,FR,EU;TLV32.01,34.89,IL,AS;TME6.45,-71.76,CO,SA;TMH-6.1,140.3,ID,AS;TMJ37.29,67.31,UZ,AS;TML9.55,-0.87,GH,AF;TMM-18.11,49.39,MG,AF;TMP61.41,23.6,FI,EU;TMR22.81,5.45,DZ,AF;TMS0.38,6.71,ST,AF;TMT-1.49,-56.4,BR,SA;TMW-31.08,150.85,AU,OC;TMX29.24,0.28,DZ,AF;TNA36.86,117.22,CN,AS;TND21.79,-80.0,CU,NA;TNE30.61,130.99,JP,AS;TNG35.73,-5.92,MA,AF;TNH42.05,125.73,CN,AS;TNJ0.92,104.53,ID,AS;TNN22.95,120.21,TW,AS;TNR-18.8,47.48,MG,AF;TOD2.82,104.16,MY,AS;TOE33.94,8.11,TN,AF;TOF56.38,85.21,RU,AS;TOL41.59,-83.81,US,NA;TOM16.73,-3.01,ML,AF;TOS69.68,18.92,NO,EU;TOU-20.79,165.26,NC,OC;TOY36.65,137.19,JP,AS;TPA27.98,-82.53,US,NA;TPE25.08,121.23,TW,AS;TPJ27.35,87.7,NP,AS;TPP-6.51,-76.37,PE,SA;TPQ21.42,-104.84,MX,NA;TPS37.91,12.49,IT,EU;TQO20.17,-87.66,MX,NA;TRA24.65,124.68,JP,AS;TRC25.56,-103.4,MX,NA;TRD63.46,10.92,NO,EU;TRE56.5,-6.87,GB,EU;TRF59.19,10.26,NO,EU;TRG-37.67,176.2,NZ,OC;TRI36.48,-82.41,US,NA;TRK3.33,117.56,ID,AS;TRN45.2,7.65,IT,EU;TRR8.54,81.18,LK,AS;TRS45.83,13.47,IT,EU;TRT-3.18,119.92,ID,AS;TRU-8.08,-79.11,PE,SA;TRV8.48,76.92,IN,AS;TRW1.38,173.15,KI,OC;TRZ10.76,78.72,IN,AS;TSA25.07,121.55,TW,AS;TSF45.65,12.19,IT,EU;TSJ34.28,129.33,JP,AS;TSM36.45,-105.68,US,NA;TSN39.12,117.35,CN,AS;TSR45.81,21.34,RO,EU;TST7.51,99.62,TH,AS;TSV-19.25,146.77,AU,OC;TTA28.45,-11.16,MA,AF;TTE0.83,127.38,ID,AS;TTJ35.53,134.17,JP,AS;TTN40.28,-74.81,US,NA;TTT22.75,121.1,TW,AS;TTU35.59,-5.32,MA,AF;TUA0.81,-77.71,EC,SA;TUB-23.37,-149.52,PF,OC;TUC-26.84,-65.1,AR,SA;TUF47.43,0.73,FR,EU;TUG17.64,121.73,PH,AS;TUI31.69,38.73,SA,AS;TUK25.98,63.03,PK,AS;TUL36.2,-95.89,US,NA;TUN36.85,10.23,TN,AF;TUO-38.74,176.08,NZ,OC;TUP34.27,-88.77,US,NA;TUR-3.79,-49.72,BR,SA;TUS32.12,-110.94,US,NA;TUU28.37,36.62,SA,AS;TVC44.74,-85.58,US,NA;TVF48.07,-96.18,US,NA;TVT41.31,69.4,UZ,AS;TVY14.1,98.2,MM,AS;TWF42.48,-114.49,US,NA;TWT5.05,119.74,PH,AS;TWU4.31,118.12,MY,AS;TXE4.72,96.85,ID,AS;TXK33.45,-93.99,US,NA;TXN29.73,118.26,CN,AS;TYF60.16,12.99,SE,EU;TYL-4.58,-81.25,PE,SA;TYN37.75,112.63,CN,AS;TYR32.35,-95.4,US,NA;TYS35.81,-83.99,US,NA;TZA17.52,-88.2,BZ,NA;TZL44.46,18.72,BA,EU;TZN24.16,-77.59,BS,NA;TZX41.0,39.79,TR,AS;UAI-9.3,125.29,TL,AS;UAQ-31.57,-68.42,AR,SA;UAR32.51,-1.98,MA,AF;UBA-19.77,-47.96,BR,SA;UBJ33.93,131.28,JP,AS;UBN47.65,106.82,MN,AS;UBP15.25,104.87,TH,AS;UCB41.13,113.11,CN,AS;UCT63.57,53.8,RU,AS;UDI-18.88,-48.23,BR,SA;UDR24.62,73.9,IN,AS;UEL-17.86,36.87,MZ,AF;UEO26.36,126.71,JP,AS;UET30.25,66.94,PK,AS;UFA54.56,55.87,RU,EU;UGA48.85,103.48,MN,AS;UGC41.58,60.64,UZ,AS;UGU-3.74,137.03,ID,AS;UIB5.69,-76.64,CO,SA;UIH13.96,109.04,VN,AS;UIN39.94,-91.19,US,NA;UIO-0.13,-78.35,EC,SA;UKB34.63,135.22,JP,AS;UKE20.1,83.18,IN,AS;UKK50.04,82.5,KZ,AS;UKX56.86,105.73,RU,AS;ULG48.99,89.92,MN,AS;ULH26.48,38.12,SA,AS;ULK60.72,114.83,RU,AS;ULO50.07,91.94,MN,AS;ULP-26.61,144.25,AU,OC;ULU2.81,32.27,UG,AF;ULV54.27,48.23,RU,EU;ULY54.4,48.8,RU,AS;UME63.79,20.28,SE,EU;UNI12.6,-61.41,VC,NA;UNK63.89,-160.8,US,NA;UNN9.78,98.59,TH,AS;UPG-5.08,119.55,ID,AS;UPN19.4,-102.04,MX,NA;URA51.15,51.54,KZ,AS;URC43.91,87.48,CN,AS;URE58.23,22.51,EE,EU;URG-29.78,-57.04,BR,SA;URJ60.1,64.83,RU,AS;URT9.13,99.14,TH,AS;URY31.41,37.28,SA,AS;USA35.39,-80.71,US,NA;USH-54.84,-68.3,AR,SA;USK66.0,57.37,RU,AS;USM9.55,100.06,TH,AS;USN35.59,129.35,KR,AS;USR64.55,143.12,RU,AS;UST29.96,-81.34,US,NA;USU12.12,120.1,PH,AS;UTH17.39,102.79,TH,AS;UTN-28.4,21.26,ZA,AF;UTO65.99,-153.7,US,NA;UTP12.68,101.0,TH,AS;UTT-31.55,28.67,ZA,AF;UUA54.64,52.8,RU,AS;UUD51.81,107.44,RU,AS;UUS46.89,142.72,RU,AS;UVE-20.64,166.57,NC,OC;UVF13.73,-60.95,LC,NA;UYL12.05,24.96,SD,AF;UYN38.36,109.59,CN,AS;UYU-20.44,-66.86,BO,SA;VAA63.05,21.76,FI,EU;VAI-2.69,141.3,PG,OC;VAM3.47,72.83,MV,AS;VAN38.47,43.33,TR,AS;VAQ60.36,102.31,RU,AS;VAR43.23,27.83,BG,EU;VAS39.81,36.9,TR,AS;VAV-18.59,-173.96,TO,OC;VAW70.36,31.04,NO,EU;VBS45.43,10.33,IT,EU;VBY57.66,18.35,SE,EU;VCA10.08,105.71,VN,AS;VCE45.51,12.35,IT,EU;VCP-23.01,-47.13,BR,SA;VCS8.73,106.63,VN,AS;VCT28.85,-96.92,US,NA;VDC-14.91,-40.91,BR,SA;VDE27.81,-17.89,ES,AF;VDH17.52,106.59,VN,AS;VDM-40.87,-63.0,AR,SA;VDO21.12,107.42,VN,AS;VDS70.07,29.84,NO,EU;VDZ61.13,-146.25,US,NA;VEL40.44,-109.51,US,NA;VEO60.37,93.01,RU,AS;VER19.14,-96.19,MX,NA;VFA-18.1,25.84,ZW,AF;VGA16.53,80.8,IN,AS;VGO42.23,-8.63,ES,EU;VHM64.58,16.83,SE,EU;VIE48.11,16.57,AT,EU;VIG8.62,-71.67,VE,SA;VII18.74,105.67,VN,AS;VIJ18.45,-64.43,VG,NA;VIL23.72,-15.93,EH,AF;VIT42.88,-2.72,ES,EU;VIX-20.26,-40.28,BR,SA;VKG9.96,105.13,VN,AS;VKO55.59,37.26,RU,EU;VKT67.49,63.99,RU,AS;VLC39.49,-0.48,ES,EU;VLD30.78,-83.28,US,NA;VLI-17.7,168.32,VU,OC;VLL41.71,-4.85,ES,EU;VLN10.15,-67.93,VE,SA;VLV9.34,-70.58,VE,SA;VMU-7.5,144.82,PG,OC;VNO54.63,25.29,LT,EU;VNS25.45,82.86,IN,AS;VNX-22.02,35.31,MZ,AF;VOG48.78,44.34,RU,EU;VOL39.22,22.79,GR,EU;VOZ51.81,39.23,RU,EU;VPE-17.04,15.68,AO,AF;VPN65.72,-14.85,IS,EU;VPS30.48,-86.52,US,NA;VPY-19.15,33.43,MZ,AF;VQS18.13,-65.49,PR,NA;VRA23.03,-81.44,CU,NA;VRB27.66,-80.42,US,NA;VRC13.58,124.21,PH,AS;VRL41.27,-7.72,PT,EU;VRN45.39,10.89,IT,EU;VSA17.99,-92.82,MX,NA;VSE40.73,-7.89,PT,EU;VST59.59,16.63,SE,EU;VTE17.99,102.57,LA,AS;VTU20.99,-76.94,CU,NA;VTZ17.97,83.5,IN,AS;VUP10.44,-73.25,CO,SA;VUS60.79,46.26,RU,EU;VVC4.17,-73.61,CO,SA;VVI-17.64,-63.14,BO,SA;VVO43.4,132.15,RU,AS;VVZ26.72,8.62,DZ,AF;VXC-13.27,35.27,MZ,AF;VXE16.83,-25.06,CV,AF;VXO56.93,14.73,SE,EU;VYI63.76,121.69,RU,AS;WAE20.5,45.2,SA,AS;WAG-39.96,175.02,NZ,OC;WAW52.17,20.97,PL,EU;WBM-5.64,143.89,PG,OC;WDH-22.48,17.47,NA,AF;WDS32.59,110.91,CN,AS;WEF36.65,119.12,CN,AS;WEH37.19,122.23,CN,AS;WEI-12.68,141.92,AU,OC;WGA-35.16,147.47,AU,OC;WGE-30.03,148.13,AU,OC;WGN26.81,110.64,CN,AS;WHA31.1,118.67,CN,AS;WHK-37.92,176.92,NZ,OC;WIC58.46,-3.09,GB,EU;WIL-1.32,36.81,KE,AF;WIN-22.36,143.09,AU,OC;WJR1.73,40.09,KE,AF;WJU37.44,127.96,KR,AS;WKA-44.72,169.25,NZ,OC;WKJ45.4,141.8,JP,AS;WKK59.28,-158.62,US,NA;WLG-41.33,174.81,NZ,OC;WLS-13.24,-176.2,WF,OC;WMI52.45,20.65,PL,EU;WMN-15.44,49.69,MG,AF;WMT27.96,106.44,CN,AS;WMX-4.1,138.95,ID,AS;WNI-5.29,123.64,ID,AS;WNP13.58,123.27,PH,AS;WNR-25.41,142.67,AU,OC;WNS26.22,68.39,PK,AS;WNZ27.91,120.85,CN,AS;WOS39.17,127.49,KP,AS;WRE-35.77,174.36,NZ,OC;WRG56.48,-132.37,US,NA;WRO51.1,16.88,PL,EU;WST41.35,-71.8,US,NA;WSZ-41.74,171.58,NZ,OC;WTB-27.56,151.79,AU,OC;WUA39.79,106.8,CN,AS;WUH30.77,114.21,CN,AS;WUN-26.63,120.22,AU,OC;WUS27.7,118.0,CN,AS;WUU7.73,27.98,SS,AF;WUX31.5,120.43,CN,AS;WUZ23.4,111.09,CN,AS;WVB-22.98,14.65,NA,AF;WWK-3.58,143.67,PG,OC;WYA-33.06,137.51,AU,OC;WYS44.69,-111.12,US,NA;XAI32.54,114.08,CN,AS;XAP-27.13,-52.66,BR,SA;XBJ32.9,59.28,IR,AS;XCH-10.45,105.69,CX,AS;XCR48.77,4.21,FR,EU;XFN32.15,112.29,CN,AS;XIC27.99,102.18,CN,AS;XIL43.92,115.96,CN,AS;XIY34.44,108.76,CN,AS;XKS53.52,-88.64,CA,NA;XMH-14.44,-146.07,PF,OC;XMN24.54,118.13,CN,AS;XMS-2.3,-78.12,EC,SA;XNA36.28,-94.31,US,NA;XNN36.53,102.04,CN,AS;XPL14.38,-87.62,HN,NA;XQP9.44,-84.13,CR,NA;XQU49.34,-124.39,CA,NA;XRY36.74,-6.06,ES,EU;XSC21.52,-71.53,TC,NA;XSP1.42,103.87,SG,AS;XTG-27.99,143.81,AU,OC;XUZ34.06,117.56,CN,AS;XWA48.26,-103.75,US,NA;YAA52.45,-125.3,CA,NA;YAG48.66,-93.44,CA,NA;YAK59.51,-139.66,US,NA;YAM46.48,-84.51,CA,NA;YAP9.5,138.08,FM,OC;YAY51.39,-56.08,CA,NA;YAZ49.08,-125.78,CA,NA;YBC49.13,-68.2,CA,NA;YBG48.33,-70.99,CA,NA;YBK64.3,-96.08,CA,NA;YBL49.95,-125.27,CA,NA;YBP28.86,104.53,CN,AS;YBR49.91,-99.95,CA,NA;YBX51.44,-57.19,CA,NA;YBY54.3,-110.74,CA,NA;YCB69.11,-105.14,CA,NA;YCD49.05,-123.87,CA,NA;YCG49.3,-117.63,CA,NA;YCM43.19,-79.17,CA,NA;YCU35.12,111.03,CN,AS;YDA64.04,-139.13,CA,NA;YDF49.21,-57.4,CA,NA;YDN51.1,-100.05,CA,NA;YEG53.31,-113.58,CA,NA;YEI40.26,29.56,TR,AS;YEV68.3,-133.48,CA,NA;YFB63.76,-68.56,CA,NA;YFC45.87,-66.53,CA,NA;YFS61.76,-121.24,CA,NA;YGJ35.49,133.24,JP,AS;YGL53.63,-77.7,CA,NA;YGP48.77,-64.48,CA,NA;YGR47.43,-61.78,CA,NA;YGV50.28,-63.61,CA,NA;YGW55.28,-77.77,CA,NA;YHM43.17,-79.93,CA,NA;YHU45.52,-73.42,CA,NA;YHY60.84,-115.78,CA,NA;YHZ44.88,-63.51,CA,NA;YIA-7.91,110.06,ID,AS;YIC27.8,114.31,CN,AS;YIE47.31,119.91,CN,AS;YIF51.21,-58.66,CA,NA;YIH30.55,111.48,CN,AS;YIN43.96,81.33,CN,AS;YIV53.86,-94.65,CA,NA;YIW29.34,120.03,CN,AS;YKA50.7,-120.45,CA,NA;YKF43.46,-80.38,CA,NA;YKH40.54,122.36,CN,AS;YKL54.81,-66.81,CA,NA;YKM46.57,-120.54,US,NA;YKO37.55,44.24,TR,AS;YKS62.09,129.77,RU,AS;YLK44.49,-79.55,CA,NA;YLL53.31,-110.07,CA,NA;YLW49.96,-119.38,CA,NA;YLX22.43,110.12,CN,AS;YMM56.65,-111.22,CA,NA;YMO51.29,-80.61,CA,NA;YMS-5.89,-76.12,PE,SA;YMT49.77,-74.53,CA,NA;YMX45.68,-74.04,CA,NA;YNA50.19,-61.79,CA,NA;YNB24.14,38.06,SA,AS;YND45.52,-75.56,CA,NA;YNJ42.88,129.45,CN,AS;YNL58.28,-104.08,CA,NA;YNT37.66,120.98,CN,AS;YNY38.06,128.67,KR,AS;YNZ33.43,120.21,CN,AS;YOJ58.62,-117.17,CA,NA;YOL9.26,12.43,NG,AF;YOW45.32,-75.67,CA,NA;YPA53.21,-105.67,CA,NA;YPE56.23,-117.45,CA,NA;YPL51.45,-90.21,CA,NA;YPN49.84,-64.29,CA,NA;YPQ44.23,-78.36,CA,NA;YPR54.29,-130.45,CA,NA;YPW49.83,-124.5,CA,NA;YPX60.05,-77.29,CA,NA;YPY58.77,-111.12,CA,NA;YPZ54.38,-125.95,CA,NA;YQA44.98,-79.31,CA,NA;YQB46.79,-71.39,CA,NA;YQD53.97,-101.09,CA,NA;YQG42.28,-82.96,CA,NA;YQH60.12,-128.82,CA,NA;YQK49.79,-94.36,CA,NA;YQL49.63,-112.8,CA,NA;YQM46.11,-64.68,CA,NA;YQN50.18,-86.7,CA,NA;YQQ49.71,-124.89,CA,NA;YQR50.43,-104.66,CA,NA;YQT48.37,-89.32,CA,NA;YQU55.18,-118.89,CA,NA;YQX48.94,-54.57,CA,NA;YQY46.16,-60.05,CA,NA;YQZ53.03,-122.51,CA,NA;YRB74.72,-94.97,CA,NA;YRJ48.52,-72.27,CA,NA;YRL51.07,-93.79,CA,NA;YRO45.46,-75.64,CA,NA;YRT62.81,-92.12,CA,NA;YSB46.62,-80.8,CA,NA;YSF59.25,-105.84,CA,NA;YSJ45.32,-65.89,CA,NA;YSM60.02,-111.96,CA,NA;YSQ44.93,124.55,CN,AS;YTH55.8,-97.86,CA,NA;YTS48.57,-81.38,CA,NA;YTY32.56,119.72,CN,AS;YTZ43.63,-79.4,CA,NA;YUL45.47,-73.74,CA,NA;YUM32.65,-114.61,US,NA;YUS32.84,97.04,CN,AS;YUX68.78,-81.24,CA,NA;YUY48.21,-78.84,CA,NA;YVB48.07,-65.46,CA,NA;YVC55.15,-105.26,CA,NA;YVO48.05,-77.78,CA,NA;YVP58.1,-68.43,CA,NA;YVQ65.28,-126.8,CA,NA;YVR49.19,-123.18,CA,NA;YVV44.75,-81.11,CA,NA;YWG49.91,-97.24,CA,NA;YWK52.92,-66.86,CA,NA;YWL52.18,-122.05,CA,NA;YXC49.61,-115.78,CA,NA;YXE52.17,-106.7,CA,NA;YXH50.02,-110.72,CA,NA;YXJ56.24,-120.74,CA,NA;YXL50.11,-91.91,CA,NA;YXS53.88,-122.67,CA,NA;YXT54.47,-128.58,CA,NA;YXU43.03,-81.15,CA,NA;YXX49.03,-122.36,CA,NA;YXY60.71,-135.07,CA,NA;YYA29.31,113.28,CN,AS;YYB46.36,-79.42,CA,NA;YYC51.12,-114.01,CA,NA;YYD54.82,-127.18,CA,NA;YYE58.84,-122.6,CA,NA;YYF49.46,-119.6,CA,NA;YYG46.29,-63.13,CA,NA;YYJ48.65,-123.43,CA,NA;YYL56.86,-101.08,CA,NA;YYQ58.74,-94.07,CA,NA;YYR53.32,-60.43,CA,NA;YYT47.62,-52.75,CA,NA;YYY48.61,-68.21,CA,NA;YYZ43.68,-79.63,CA,NA;YZF62.46,-114.44,CA,NA;YZP53.25,-131.81,CA,NA;YZS64.19,-83.36,CA,NA;YZT50.68,-127.37,CA,NA;YZU54.14,-115.79,CA,NA;YZV50.22,-66.27,CA,NA;YZY38.8,100.68,CN,AS;ZAD44.1,15.35,HR,EU;ZAG45.74,16.07,HR,EU;ZAH29.48,60.91,IR,AS;ZAL-39.65,-73.09,CL,SA;ZAM6.92,122.06,PH,AS;ZAT27.21,103.69,CN,AS;ZAZ41.67,-1.04,ES,EU;ZBF47.63,-65.74,CA,NA;ZBR25.44,60.38,IR,AS;ZCL22.89,-102.69,MX,NA;ZCO-38.93,-72.65,CL,SA;ZEL52.19,-128.16,CA,NA;ZHA21.48,110.59,CN,AS;ZHY37.57,105.15,CN,AS;ZIA55.55,38.15,RU,EU;ZIG12.56,-16.28,SN,AF;ZIH17.6,-101.46,MX,NA;ZIX66.8,123.36,RU,AS;ZKP65.75,150.89,RU,AS;ZLO19.14,-104.56,MX,NA;ZMT54.03,-132.12,CA,NA;ZND13.78,8.98,NE,AF;ZNE-23.42,119.8,AU,OC;ZNZ-6.22,39.22,TZ,AF;ZOS-40.61,-73.06,CL,SA;ZQN-45.02,168.75,NZ,OC;ZQZ40.74,114.93,CN,AS;ZRH47.46,8.55,CH,EU;ZSA24.06,-74.52,BS,NA;ZSE-21.32,55.42,RE,AF;ZSJ53.06,-93.34,CA,NA;ZTH37.75,20.88,GR,AS;ZUH22.01,113.38,CN,AS;ZYI27.81,107.25,CN,AS;ZYL24.96,91.86,BD,AS".split(";").forEach((a => {
  const [n, t, i, r] = a.slice(3).split(",");
  e[a.slice(0, 3)] = [ +n, +t, i, r ];
 })), e;
})(), AI_EST = [ [ 400, [ 3500, 8e3, 9e3, 14e3 ], [ 1500, 7500 ] ], [ 600, [ 4e3, 1e4, 11e3, 19e3 ], [ 3500, 6e3 ] ], [ 800, [ 5e3, 12500, 13e3, 2e4 ], [ 4500, 7500 ] ], [ 1e3, [ 6e3, 11250, 12750, 22e3 ], [ 5e3, 10500 ] ], [ 1200, [ 7500, 14e3, 15e3, 25e3 ], [ 5e3, 12e3 ] ], [ 99999, [ 8500, 14500, 15e3, 25e3 ], [ 6e3, 1e4 ] ] ], KF_SAVER = {
 1: [ null, [ 8, null, 22, 32 ], [ 13, null, 25, 38 ], [ 15.5, 28, 35.5, 47.5 ], [ 20.5, 36, 45, 61.5 ], [ 19, 36, 45, 61.5 ], [ 25.5, 39.5, 54.5, 81 ], [ 20.5, null, 42.5, 60.5 ], [ 29, 53.5, 72, 98 ], [ 32, 51.5, 68, 95 ], [ 44, 74.5, 108.5, 148 ], [ 44, 79, 112.5, 154 ], [ 46, 84.5, 117, 156 ] ],
 6: [ [ 19, 36, 45, 61.5 ], [ 20, 38, 47.5, 64.5 ], [ 20, 38, 47.5, 64.5 ], [ 25, 50, 62, 81.5 ], [ 36, 60.5, 78.5, 93.5 ], null, [ 42, 64.5, 88, 114.5 ], [ 32, null, 75, 113 ], [ 42, 79, 100, 138 ], null, null, [ 55, 105.5, 133, 186.5 ], [ 65.5, 111, 147.5, 194.5 ] ]
}, KF_SRC = "https://www.singaporeair.com/content/dam/sia/web-assets/pdfs/ppsclub-krisflyer/krisflyer/progupdates/awardcharts/Singapore_Airlines_One-Way_AdvantageSaver_Award_Chart_261002.pdf", AVIOS_PARTNER = [ [ 650, 6e3, 9e3, 12500, 24e3 ], [ 1151, 9e3, 12500, 16500, 33e3 ], [ 2e3, 11e3, 16500, 22e3, 44e3 ], [ 3e3, 13e3, 25250, 38750, 51500 ], [ 4e3, 20750, 41250, 62e3, 82500 ], [ 5500, 25750, 51500, 77250, 103e3 ], [ 6500, 31e3, 62e3, 92750, 123750 ], [ 7e3, 36250, 72250, 108250, 144250 ], [ 99999, 51500, 103e3, 154500, 206e3 ] ], AVIOS_CARRIERS = {
 BA: "British Airways",
 CX: "Cathay Pacific",
 JL: "Japan Airlines",
 AY: "Finnair",
 MH: "Malaysia Airlines",
 UL: "SriLankan Airlines",
 QF: "Qantas",
 IB: "Iberia",
 RJ: "Royal Jordanian",
 AT: "Royal Air Maroc",
 FJ: "Fiji Airways"
}, AVIOS_SRC = "https://www.qatarairways.com/", AIRPORT_NAMES = {
 JRO: "Kilimanjaro",
 ZNZ: "Zanzibar",
 DAR: "Dar es Salaam",
 KTI: "Phnom Penh",
 YVR: "Vancouver",
 YYZ: "Toronto",
 FRA: "Frankfurt",
 BHX: "Birmingham",
 LGW: "London Gatwick",
 LHR: "London Heathrow",
 AMS: "Amsterdam",
 MRU: "Mauritius",
 NBO: "Nairobi",
 DFW: "Dallas",
 EWR: "Newark",
 IAD: "Washington",
 JFK: "New York JFK",
 LAX: "Los Angeles",
 ORD: "Chicago",
 SEA: "Seattle",
 SFO: "San Francisco",
 CDG: "Paris",
 MXP: "Milan",
 FCO: "Rome",
 TLV: "Tel Aviv",
 VIE: "Vienna",
 ZRH: "Zurich",
 DMM: "Dammam",
 JED: "Jeddah",
 RUH: "Riyadh",
 KWI: "Kuwait",
 AUH: "Abu Dhabi",
 DXB: "Dubai",
 SHJ: "Sharjah",
 MCT: "Muscat",
 DOH: "Doha",
 NRT: "Tokyo Narita",
 HND: "Tokyo Haneda",
 ICN: "Seoul",
 MNL: "Manila",
 SVO: "Moscow",
 AMD: "Ahmedabad",
 IXU: "Aurangabad",
 BOM: "Mumbai",
 BHO: "Bhopal",
 IDR: "Indore",
 NAG: "Nagpur",
 PNQ: "Pune",
 UDR: "Udaipur",
 CMB: "Colombo",
 VNS: "Varanasi",
 BBI: "Bhubaneswar",
 CCU: "Kolkata",
 GAU: "Guwahati",
 IMF: "Imphal",
 DIB: "Dibrugarh",
 PAT: "Patna",
 DAC: "Dhaka",
 HKG: "Hong Kong",
 ATQ: "Amritsar",
 IXC: "Chandigarh",
 DED: "Dehradun (Jauligrant)",
 DEL: "Delhi",
 JDH: "Jodhpur",
 IXJ: "Jammu",
 IXL: "Leh",
 LKO: "Lucknow",
 SXR: "Srinagar",
 KTM: "Kathmandu",
 BLR: "Bengaluru",
 VGA: "Vijayawada",
 CJB: "Coimbatore",
 COK: "Kochi",
 GOX: "Goa Mopa",
 GOI: "Goa Dabolim",
 HYD: "Hyderabad",
 MAA: "Chennai",
 IXZ: "Port Blair",
 TIR: "Tirupati",
 TRV: "Thiruvananthapuram",
 VTZ: "Visakhapatnam",
 MLE: "Malé",
 BKK: "Bangkok",
 HKT: "Phuket",
 HAN: "Hanoi",
 SGN: "Ho Chi Minh City",
 RGN: "Yangon",
 DPS: "Bali",
 KUL: "Kuala Lumpur",
 SIN: "Singapore",
 MEL: "Melbourne",
 SYD: "Sydney",
 PVG: "Shanghai"
}, ENG = (() => {
 vmDated();
 const e = CATS.map((e => e.id)), a = Object.fromEntries(e.map(((e, a) => [ e, a ]))), n = CARDS.length, t = Object.fromEntries(CARDS.map(((e, a) => [ e.id, a ]))), i = (e, a) => "cash" === a.cur ? 1 : e.pv[a.cur] ?? CUR[a.cur]?.simple ?? 1, r = e => CUR[e.cur] && CUR[e.cur].xa || null, o = (e, a) => a.prime && !e.prime ? 3 : a.optR && e.opts && e.opts[a.optR.k] ? a.optR.r : a.r, s = (e, n) => e.r[n] || ("samsung" === n ? e.r.electronics ? e.r.electronics.slice(-1) : null : "samsungStore" === n ? e.r.offline : "ppUtilities" === n ? e.r.utilities : "ppInsurance" === n ? e.r.insurance : CATS[a[n]]?.fallback ? e.r[CATS[a[n]].fallback] : null) || [];
 function l(e, a) {
  const n = e.progressiveCashback;
  if (!(n && a > 0)) return 0;
  let t = 0, i = 0;
  for (const e of n.tiers) {
   const n = Math.min(a, e.upto);
   if (n > i && (t += (n - i) * e.rate), i = n, a <= e.upto) break;
  }
  return Math.min(t, n.cap ?? Infinity);
 }
 function c(e, a) {
  const n = function(e, a) {
   // F-19: every spend that reaches the card through a tiered rule counts towards the slabs, including fallback
   // categories (subscriptions, Samsung eStore) that borrow the online rule
   // D8: a tiered rule with a share (sh) adds only that share of the spend type to the slabs
   return a.progressiveCashback ? CATS.reduce(((n, t) => { const pr = s(a, t.id).find((e => e.prog)), m = (a.progressiveCashback.cats || []).includes(t.id) ? 1 : pr ? pr.sh ?? 1 : 0; return n + m * Math.max(0, +e.spend[t.id] || 0); }), 0) : 0;
  }(e, a);
  return n > 0 ? l(a, n) / n * 100 : 0;
 }
 // typical payment size for everyday spends (opts.ticket, Release H3): "per ₹N" rules earn on whole blocks of each payment,
 // so ₹300 payments on a per-₹200 rule earn on ₹200 of every ₹300; minimum-order rules above that size don't apply
 const LUMP = new Set([ "electronics", "samsung", "samsungStore", "jewel", "car", "otherbig", "insurance", "ppInsurance", "education", "govt" ]);
 const TKC = new Set([ "amazon", "flipkart", "online", "swiggy", "zomato", "dining", "grocery", "upi", "phonepe", "offline", "medical", "transport", "subscriptions", "fuel" ]), tkT = e => e && !e.oneOff && e.opts && +e.opts.ticket > 0 ? +e.opts.ticket : 0, tkF = (e, n, a) => {
  const T = tkT(e);
  return T && a && a.round && TKC.has(n) ? Math.floor((T + 1e-9) / a.round) * a.round / T : 1;
 };
 const p = (e, a, n) => {
  if ("jewel" === n && "scheme" === e.jewelBrand) return !1;
  if (a.minTxn && TKC.has(n) && tkT(e) && tkT(e) < a.minTxn) return !1;
  if (a.mo && !(e.merchant && a.m && a.m.includes(e.merchant))) return !1;
  if (a.pt && e.opts && e.opts.direct) return !1;
  if (a.opt && (!e.opts || !e.opts[a.opt]) && !(e.merchant && a.m && a.m.includes(e.merchant))) return !1;
  if (e.oneOff && a.minTxn && (+(e.spend || {})[n] || 0) < a.minTxn) return !1;
  if (e.merchant) {
   if (a.m && !a.m.includes(e.merchant)) return !1;
   if (a.mnot && a.mnot.includes(e.merchant)) return !1;
   if (a.pt && !e.portalOk) return !1;
   if (e.brandOnly && (!a.m || !a.m.includes(e.merchant))) return !1;
  }
  return (!a.pump || a.pump === e.pump) && (!a.jBrand || (Array.isArray(a.jBrand) ? a.jBrand.includes(e.jewelBrand) : a.jBrand === e.jewelBrand));
 };
 function d(e, a, n, t) {
  void 0 === t && (t = i(e, a));
  return (n.prog && a.progressiveCashback ? c(e, a) : o(e, n)) * t / 100 - (n.fx ? (n.fxr ?? a.fx ?? 0) / 100 : 0) - (n.fee || 0) / 100;
 }
 const h = (e, a) => !a.stayChain || !(!e.stays || !e.stays[a.stayChain]), u = (e, a) => a.renewPts && h(e, a) ? a.renewPts : 0;
 function A(e, a) {
  const n = function(e, a) {
   const n = i(e, a), t = [];
   if ((a.ms || []).forEach((i => t.push({
    at: i.at,
    v: i.stay && !h(e, a) ? 0 : i.pts ? i.pts * n : i.cash
   }))), a.fee && a.waiver && !a.relWaived && (!e.ltf || !e.ltf[a.id])) {
    const i = 1.18 * a.fee - u(e, a) * n;
    i > 0 && t.push({
     at: a.waiver + (a.waiverGt ? 12 : 0),
     v: i
    });
   }
   return t.sort(((e, a) => e.at - a.at));
  }(e, a);
  if (!n.length) return [];
  const t = [ {
   x: 0,
   y: 0
  } ];
  let r = 0;
  n.forEach((e => {
   r += e.v;
   const a = t[t.length - 1];
   a.x === e.at ? a.y = r : t.push({
    x: e.at,
    y: r
   });
  }));
  const o = [];
  t.forEach((e => {
   for (;o.length >= 2; ) {
    const a = o[o.length - 2], n = o[o.length - 1];
    if (!((n.y - a.y) * (e.x - a.x) <= (e.y - a.y) * (n.x - a.x))) break;
    o.pop();
   }
   o.push(e);
  }));
  const s = [], l = t.slice(1).map((e => e.x));
  for (let e = 1; e < o.length; e++) {
   const a = o[e].x - o[e - 1].x, n = o[e].y - o[e - 1].y;
   a > 0 && n / a > 5e-4 && s.push({
    cap: a / 12,
    rate: n / a,
    from: o[e - 1].x,
    to: o[e].x,
    evs: l
   });
  }
  return s;
 }
 function m(n) {
  vmDated();
  const t = [], l = new Map, c = [], h = [], u = [], m = new Set(n.held), S = (e, a, n) => (l.has(e) || (l.set(e, c.length), 
  c.push(a), h.push(n)), l.get(e)), ST0 = n, PCAP = (cd, k) => null == cd.pools[k].baseX ? cd.pools[k].cap : 0;
  CARDS.forEach(((l, c) => {
   const h = i(n, l), f = r(l), g = A(n, l).map(((e, a) => ({
    id: S(l.id + ":MS" + a, e.cap, {
     card: l.id,
     k: "MS" + a,
     label: "Milestone stretch"
    }),
    rate: e.rate,
    from: e.from,
    to: e.to,
    evs: e.evs
   })));
   g.length && (u[c] = g);
   const b = f ? S(l.id + ":XA", f.cap / 12, {
    card: l.id,
    k: "XA",
    label: "Group A transfer cap"
   }) : -1, y = f && f.b < h ? [ {
    pv: h,
    a: !0
   }, {
    pv: f.b,
    a: !1
   } ] : [ {
    pv: h,
    a: !1
   } ], v = l.tier ? l.tier.hi / l.tier.lo : 1;
   for (const i of e) {
    const e = s(l, i);
    if (!e) continue;
    let r = !1;
    if (e.forEach(((e, s) => {
     if (!p(n, e, i)) return;
     r = !0;
     const TF = tkF(n, i, e), h = o(n, e) * TF, u = !(!e.tier || !l.tier), A = [];
     if (e.p) for (const a in e.p) A.push([ S(l.pools[a].shared || l.id + ":" + a, PCAP(l, a), {
      card: l.id,
      k: a,
      label: l.pools[a].label
     }), e.p[a] / 100 ]);
     if (1 === e.r && !e.p && l.pools) for (const a in l.pools) null != l.pools[a].baseX && A.push([ S(l.id + ":" + a, 0, {
      card: l.id,
      k: a,
      label: l.pools[a].label
     }), -l.pools[a].baseX / 100 ]);
     e.cap && A.push([ S(l.id + ":" + i + ":" + s, e.cap, {
      card: l.id,
      k: "cap",
      label: "Rule cap"
     }), 1 ]), e.sh && !n.merchant && A.push([ S(l.id + ":" + i + ":SH" + s, e.sh * Math.max(0, +(n.spend && n.spend[i]) || 0), {
      card: l.id,
      k: "sh",
      label: "Assumed brand share"
     }), 1 ]), l.cycleCap && h > 0 && A.push([ S(l.id + ":CYC", l.cycleCap, {
      card: l.id,
      k: "cyc",
      label: "Points cap per statement cycle"
     }), h / 100 ]), y.forEach((r => {
      const o = d(n, l, e, r.pv) * TF, s = u ? (l.tier.hi - l.tier.lo) * r.pv / 100 * TF : 0, p = r.a ? A.concat([ [ b, h / 100 ] ]) : A, S = r.a ? A.concat([ [ b, (u ? h * v : h) / 100 ] ]) : A, f = (n, r) => t.push({
       ci: c,
       cat: a[i],
       catId: i,
       lu: LUMP.has(i) && l.ms && l.ms.some((x => x.q)) ? 1 : 0,
       t: e,
       c: l,
       r: h,
       tier: u,
       tierD: s,
       bonus: n,
       val: o + n,
       held: m.has(l.id),
       nm: !!e.nm || !(+e.r > 0 || e.prog || e.wv),
       pools: null == r ? p : p.concat([ [ r, 1 ] ]),
       poolsHi: null == r ? S : S.concat([ [ r, 1 ] ])
      });
      e.nm || !(+e.r > 0 || e.prog || e.wv) || g.forEach((e => f(e.rate, e.id))), f(0, null);
     }));
    })), r && e.some((x => !x.nm && (+x.r > 0 || x.prog || x.wv))) && (l.fee && l.waiver || l.ms && l.ms.length)) {
     const soc = Math.min(...e.filter((x => p(ST0, x, i))).map((x => (x.fx ? (x.fxr ?? l.fx ?? 0) / 100 : 0) + (x.fee || 0) / 100)));
     const n = {
      r: 0,
      via: "Eligible spend beyond the reward cap; counts for fee/milestones only",
      spendOnly: !0,
      noMin: e.some((e => e.noMin)) ? 1 : 0
     }, r = (e, r) => t.push({
      ci: c,
      cat: a[i],
      catId: i,
      lu: LUMP.has(i) && l.ms && l.ms.some((x => x.q)) ? 1 : 0,
      t: n,
      c: l,
      r: 0,
      tier: !1,
      tierD: 0,
      bonus: e,
      spendOnly: !0,
      val: e - (isFinite(soc) ? soc : 0) + 1e-12,
      held: m.has(l.id),
      nm: !1,
      pools: null == r ? [] : [ [ r, 1 ] ],
      poolsHi: null == r ? [] : [ [ r, 1 ] ]
     });
     g.forEach((e => r(e.rate, e.id))), r(0, null);
    }
   }
  }));
  const f = e => e.val + (e.held ? 1e-7 : 0);
  return {
   T1: t.slice().sort(((e, a) => f(a) - f(e))),
   T2: t.map((e => e.tier ? Object.assign({}, e, {
    val: e.val + e.tierD,
    pools: e.poolsHi
   }) : e)).sort(((e, a) => f(a) - f(e))),
   poolCap: c,
   poolMeta: h,
   poolKey: l,
   segsByCard: u
  };
 }
 // Release C: spend abroad has to be paid with some card, so whatever the paying rules leave over goes to the
 // least-bad card in the set (highest value, usually a cost: markup minus earn) and counts toward its waiver.
 const IK = a.intl ?? -1, DEF = .0413;
 function FP(a, t, s, l, cs, cm, ce, cb, cx, ts, tv, ps, f) {
  if (IK < 0 || !(s[IK] >= 1)) return;
  for (let e = 0; e < a.length && s[IK] >= 1; e++) {
   const n = a[e];
   if (n.cat !== IK || !t[n.ci] || n.val > 0 || n.bonus) continue;
   let i = s[IK];
   const o = n.pools;
   for (let e = 0; e < o.length; e++) {
    if (!(o[e][1] > 0)) continue;
    const a = l[o[e][0]] / o[e][1];
    a < i && (i = a);
   }
   if (!(i >= 1)) continue;
   s[IK] -= i;
   for (let e = 0; e < o.length; e++) l[o[e][0]] -= i * o[e][1];
   cs[n.ci] += i, n.nm || (cm[n.ci] += i), n.t.noMin || (cx[n.ci] += i), ce[n.ci] += i * n.val, cb[n.ci] += i * n.bonus,
   n.tier && (ts[n.ci] += i, tv[n.ci] += i * n.tierD), n.t.prog && n.c.progressiveCashback && (ps[n.ci] += i), f && f.push({
    tr: n,
    amt: i,
    forced: 1
   });
  }
 }
 let LPB = null, LPX = null;
 function S(e, a, t, i, r, o) {
  const s = i.slice(), l = (o || e.poolCap).slice(), c = new Float64Array(n), p = new Float64Array(n), d = new Float64Array(n), h = new Float64Array(n), u = new Float64Array(n), A = new Float64Array(n), m = new Float64Array(n), S = new Float64Array(n), f = r ? [] : null;
  let LU = null;
  for (let e = 0; e < a.length; e++) {
   const n = a[e];
   if ((n.sk ?? n.val) <= 0) break;
   if (!t[n.ci]) continue;
   let i = s[n.cat];
   if (i < 1) continue;
   const o = n.pools;
   for (let e = 0; e < o.length; e++) {
    if (!(o[e][1] > 0)) continue;
    const a = l[o[e][0]] / o[e][1];
    a < i && (i = a);
   }
   if (i >= 1) {
    s[n.cat] -= i;
    for (let e = 0; e < o.length; e++) l[o[e][0]] -= i * o[e][1];
    c[n.ci] += i, n.nm || (p[n.ci] += i), n.lu && !n.nm && ((LU || (LU = new Float64Array(CARDS.length)))[n.ci] += i), n.t.noMin || (u[n.ci] += i), d[n.ci] += i * n.val, 
    h[n.ci] += i * n.bonus, n.tier && (A[n.ci] += i, m[n.ci] += i * n.tierD), n.t.prog && n.c.progressiveCashback && (S[n.ci] += i), 
    r && f.push({
     tr: n,
     amt: i
    });
   }
  }
  FP(a, t, s, l, c, p, d, h, u, A, m, S, f);
  return {
   cs: c,
   cm: p,
   cl: LU,
   ce: d,
   cb: h,
   cx: u,
   tierS: A,
   tierV: m,
   progS: S,
   out: f,
   rem: s,
   pc: l
  };
 }
 function f(e, a, t, i, r, o, s) {
  const l = o || e.poolCap, c = [];
  for (let e = 0; e < a.length; e++) {
   const n = a[e];
   if (!t[n.ci] || i[n.cat] < 1) continue;
   const r = n.val + (s ? s(n) : 0);
   r > 0 && c.push([ n, r ]);
  }
  const p = new Map, d = new Map, h = [];
  c.forEach((([e]) => {
   p.has(e.cat) || (p.set(e.cat, h.length), h.push(i[e.cat]));
  })), c.forEach((([e]) => e.pools.forEach((([e]) => {
   d.has(e) || (d.set(e, h.length), h.push(Math.max(0, l[e])));
  }))));
  const u = h.length, A = c.length, m = A + u + 1;
  if (!A) return S(e, a, t, i, r, o);
  // AUD1 (12 Dec): one reused tableau buffer (zeroed) instead of a new array per solve, and pivots that only touch
  // the pivot row's non-zero columns. Same arithmetic in the same order, so the same answers, with less work and GC.
  const fz = (u + 1) * m;
  (!LPB || LPB.length < fz) && (LPB = new Float64Array(Math.max(fz, 2 * (LPB ? LPB.length : 0)))), (!LPX || LPX.length < m) && (LPX = new Int32Array(Math.max(m, 2 * (LPX ? LPX.length : 0))));
  const f = LPB.subarray(0, fz).fill(0), g = u * m, X = LPX;
  for (let e = 0; e < A; e++) {
   const a = c[e][0];
   f[p.get(a.cat) * m + e] = 1;
   for (const [n, t] of a.pools) f[d.get(n) * m + e] += t;
   f[g + e] = -c[e][1];
  }
  for (let e = 0; e < u; e++) f[e * m + A + e] = 1, f[e * m + m - 1] = h[e] + 1e-6 * (e + 1);
  const b = new Int32Array(u);
  for (let e = 0; e < u; e++) b[e] = A + e;
  let y = !1;
  for (let e = 0; e < 4e3; e++) {
   let e = -1, a = -1e-9;
   for (let n = 0; n < A + u; n++) {
    const t = f[g + n];
    t < a && (a = t, e = n);
   }
   if (e < 0) {
    y = !0;
    break;
   }
   let n = -1, t = Infinity;
   for (let a = 0; a < u; a++) {
    const i = f[a * m + e];
    if (i > 1e-11) {
     const e = f[a * m + m - 1] / i;
     e < t && (t = e, n = a);
    }
   }
   if (n < 0) break;
   const i = n * m, r = f[i + e];
   let q = 0;
   for (let e = 0; e < m; e++) f[i + e] /= r, 0 !== f[i + e] && (X[q++] = e);
   for (let a = 0; a <= u; a++) {
    if (a === n) continue;
    const t = a * m, r = f[t + e];
    if (0 !== r) for (let j = 0; j < q; j++) {
     const e = X[j];
     f[t + e] -= r * f[i + e];
    }
   }
   b[n] = e;
  }
  if (!y) return S(e, a, t, i, r, o);
  let LU = null;
  const v = i.slice(), C = l.slice(), w = new Float64Array(n), N = new Float64Array(n), B = new Float64Array(n), E = new Float64Array(n), U = new Float64Array(n), k = new Float64Array(n), P = new Float64Array(n), I = new Float64Array(n), R = r ? [] : null;
  for (let e = 0; e < u; e++) {
   const a = b[e];
   if (a >= A) continue;
   const n = Math.min(f[e * m + m - 1], v[c[a][0].cat]);
   if (!(n >= 1)) continue;
   const t = c[a][0];
   v[t.cat] -= n;
   for (const [e, a] of t.pools) C[e] -= n * a;
   w[t.ci] += n, t.nm || (N[t.ci] += n), t.lu && !t.nm && ((LU || (LU = new Float64Array(CARDS.length)))[t.ci] += n), t.t.noMin || (U[t.ci] += n), B[t.ci] += n * t.val, 
   E[t.ci] += n * t.bonus, t.tier && (k[t.ci] += n, P[t.ci] += n * t.tierD), t.t.prog && t.c.progressiveCashback && (I[t.ci] += n), 
   r && R.push({
    tr: t,
    amt: n
   });
  }
  FP(a, t, v, C, w, N, B, E, U, k, P, I, R);
  return {
   cs: w,
   cm: N,
   cl: LU,
   ce: B,
   cb: E,
   cx: U,
   tierS: k,
   tierV: P,
   progS: I,
   out: R,
   rem: v,
   pc: C
  };
 }
 function g(e, a, n) {
  if (!a.fee || e.ltf && e.ltf[a.id]) return {
   fee: 0,
   waived: !0,
   renew: 0,
   note: "Lifetime free"
  };
  if (a.relWaived) return {
   fee: 0,
   waived: !0,
   renew: 0,
   note: "Waived for the banking relationship"
  };
  if (a.waiver && (a.waiverGt ? n > a.waiver + .5 : n >= a.waiver - .5)) return {
   fee: 0,
   waived: !0,
   renew: 0,
   note: "Waived: spend clears " + y(a.waiver)
  };
  const t = 1.18 * a.fee, r = u(e, a) * i(e, a);
  let o = a.waiver ? ((d => d >= 1e5 ? "₹" + (Math.floor(d / (d >= 1e6 ? 1e4 : 1e3)) / (d >= 1e6 ? 10 : 100)).toFixed(d >= 1e6 ? 1 : 2).replace(/\.?0+$/, "") + "L" : y(d))(a.waiver - n)) + " short of the " + y(a.waiver) + " waiver" : "No spend-based waiver";
  return r ? o += "; " + u(e, a).toLocaleString("en-IN") + " points back on renewal" : a.renewPts && !h(e, a) && (o += "; renewal free night not counted (tick that you stay at this chain)"), 
  {
   fee: t,
   waived: !1,
   renew: r,
   note: o
  };
 }
 function b(e, a, n, er, ly) {
  let t = 0, tp = 0;
  const r = [], o = [];
  return (a.ms || []).forEach((s => {
   // quarterly milestones (Release H3): regular spend is spread evenly over the year; once-a-year payments (big buys,
   // yearly bills) land in one quarter, so that quarter can clear the bar even when the others don't
   if (s.q && !(n >= s.at - .5)) {
    const L = Math.max(0, Math.min(+ly || 0, n)), R = n - L, full = s.stay && !h(e, a) ? 0 : s.pts ? s.pts * i(e, a) : s.cash;
    if (L > 0 && R / 4 + L >= s.q - .5) {
     const qv = full / 4;
     return t += qv, void r.push(Object.assign({}, s, {
      v: qv,
      edge: R / 4 + L - s.q < .03 * s.q,
      label: s.label.replace(/\s*\(all four quarters[^)]*\)/, "") + " (one quarter: the one with your once-a-year payments)"
     }));
    }
   }
   // top-up milestones (Kiwi Neon): the tier rate on all eligible spend up to the milestone, less the cashback
   // already earned on it (er = the card's actual earn per rupee) and less earlier top-ups
   let l = s.stay && !h(e, a) ? 0 : s.pts ? s.pts * i(e, a) : s.cash;
   s.topup && null != er && (l = Math.max(0, s.topup / 100 * s.at - er * s.at - tp)), s.topup && (tp += l);
   n >= s.at ? (t += l, r.push(Object.assign({
    v: l,
    edge: n - s.at < .03 * s.at
   }, s))) : o.push(Object.assign({
    v: l,
    short: s.at - n
   }, s));
  })), {
   value: t,
   hit: r,
   miss: o
  };
 }
 function y(e) {
  const a = Math.abs(e);
  return a >= 1e5 ? "₹" + (a / 1e5).toFixed(a >= 1e6 ? 0 : 1).replace(/\.0$/, "") + "L" : "₹" + Math.round(a).toLocaleString("en-IN");
 }
 function v(e, a, n, t) {
  let i = 0;
  const r = [];
  for (const o of n) {
   const n = CARDS[o];
   let s = a.ce[o] - a.cb[o], p = 1;
   if (n.progressiveCashback && a.progS[o] > 0 && (s += (l(n, a.progS[o]) - a.progS[o] * c(e, n) / 100) * PVF(e, n)), 
   n.tier && a.tierS[o] > 0) {
    p = Math.min(a.tierS[o], n.tier.at) / a.tierS[o];
    const ex = a.tierV[o] * (1 - p), bp = Math.max(0, a.tierS[o] - n.tier.at) * (n.tier.hi - n.tier.lo) / 100, cf = n.tier.cap && bp > n.tier.cap ? n.tier.cap / bp : 1;
    s += 1 === t ? ex * cf : -a.tierV[o] * p - ex * (1 - cf);
   }
   const d = 12 * a.cs[o], h = 12 * a.cm[o], u = 12 * s, A = g(e, n, h), m = b(e, n, h, h > 0 ? Math.max(0, u) / h : void 0, a.cl ? 12 * a.cl[o] : 0);
   let S = u + m.value + A.renew - A.fee;
   d < 6e3 && S > 0 && !(e.held || []).includes(n.id) && (S = 0), i += S, r.push({
    ci: o,
    c: n,
    yrSpend: d,
    cnt: h,
    earn: u,
    fee: A.fee,
    waived: A.waived,
    renew: A.renew,
    feeNote: A.note,
    ms: m,
    net: S,
    lowShare: p
   });
  }
  return {
   net: i,
   per: r,
   A: a,
   scen: t
  };
 }
 const C = new Uint8Array(n), w = new WeakMap;
 function N(e, a, n, t, i, r, o, s, l, z) {
  const c = function(e, a) {
   let n = w.get(e);
   n || (n = new Map, e.forEach(((e, a) => {
    let t = n.get(e.ci);
    t || n.set(e.ci, t = []), t.push(a);
   })), w.set(e, n));
   let t = null;
   for (const e of a) {
    const a = n.get(e);
    if (!a) continue;
    if (!t) {
     t = a;
     continue;
    }
    const i = new Array(t.length + a.length);
    let r = 0, o = 0, s = 0;
    for (;r < t.length && o < a.length; ) i[s++] = t[r] < a[o] ? t[r++] : a[o++];
    for (;r < t.length; ) i[s++] = t[r++];
    for (;o < a.length; ) i[s++] = a[o++];
    t = i;
   }
   if (!t) return [];
   const i = new Array(t.length);
   for (let a = 0; a < t.length; a++) i[a] = e[t[a]];
   return i;
  }(n, t), p = n => {
   let s = v(e, S(a, c, C, i, r, n), t, o);
   if (l) {
    const l = v(e, f(a, c, C, i, r, n), t, o);
    l.net > s.net && (s = l);
   }
   return s.caps = n, s;
  }, d = t.filter((e => CARDS[e].poolMin)), h = e => {
   let n = p(e);
   for (let e = 0; e < 4 && d.length; e++) {
    let e = null;
    for (const t of d) {
     const i = CARDS[t];
     for (const r in i.poolMin) {
      const o = a.poolKey.get(i.pools[r] && i.pools[r].shared || i.id + ":" + r);
      if (void 0 === o) continue;
      const s = e || n.caps || a.poolCap;
      s[o] > 0 && n.A.cx[t] < i.poolMin[r] - .005 && (e = e || s.slice(), e[o] = 0);
     }
    }
    if (!e) break;
    n = p(e);
   }
   return n;
  };
  let u = h(null), A = u;
  for (let e = 0; e < (s ?? 4); e++) {
   const e = u.caps || a.poolCap;
   let n = null, i = null;
   for (const r of t) {
    const t = a.segsByCard[r];
    if (!t) continue;
    const o = 12 * u.A.cm[r];
    for (const a of t) {
     const t = e[a.id];
     if (t - u.A.pc[a.id] > 1 && a.to > o + 12) {
      const r = a.evs.filter((e => e > a.from && e <= o + 12)).pop();
      n = n || e.slice(), n[a.id] = 0, i = i || e.slice(), i[a.id] = Math.min(t, r ? (r - a.from) / 12 : 0);
     }
    }
   }
   if (!n) break;
   let r = h(n);
   if (i.some(((e, a) => e !== n[a]))) {
    const e = h(i);
    e.net > r.net && (r = e);
   }
   r.net > A.net + .5 && (A = r), u = r;
  }
  return z ? PZ(e, a, c, t, i, r, o, A) : A;
 }
 function PZ(e, a, c, t, i, r, o, best) {
  // threshold push (F-01): the LP values milestones on a concave hull, which under-values a step that is close.
  // For each card, find the smallest per-rupee nudge that lifts its counted spend to the next milestone or waiver,
  // re-route, and keep the result only if the true yearly net (steps, fees, caps, forex) is higher.
  let cur = best;
  for (let it = 0; it < 3; it++) {
   let imp = null;
   for (const ci of t) {
    const cd = CARDS[ci], ths = [];
    (cd.ms || []).forEach((m => ths.push(m.at)));
    cd.fee && cd.waiver && !cd.relWaived && !(e.ltf && e.ltf[cd.id]) && ths.push(cd.waiver + (cd.waiverGt ? 12 : 0));
    const have = 12 * cur.A.cm[ci], next = [ ...new Set(ths) ].filter((x => x > have + 1)).sort(((x, y) => x - y)).slice(0, 2);
    for (const T of next) {
     // cap this card's counted spend at the threshold, then reward every rupee it takes: the LP fills the card to
     // exactly T with the cheapest spend to move, splitting a category where needed
     const caps = (cur.caps || a.poolCap).concat([ T / 12 + .01 ]), PI = caps.length - 1, rows = c.map((q => q.ci === ci && !q.nm ? Object.assign({}, q, {
      pools: q.pools.concat([ [ PI, 1 ] ])
     }) : q)), R = v(e, f(a, rows, C, i, r, caps, (q => q.ci === ci && !q.nm ? .5 : 0)), t, o);
     if (!(12 * R.A.cm[ci] >= T - 1e-6)) continue;
     R.caps = cur.caps;
     R.net > cur.net + .5 && (!imp || R.net > imp.net) && (imp = R);
    }
   }
   if (!imp) break;
   cur = imp;
  }
  return cur;
 }
 function B(e, a, n, t, i, r, o, z) {
  C.fill(0);
  let s = !1;
  for (const e of n) C[e] = 1, CARDS[e].tier && (s = !0);
  let l = N(e, a, a.T1, n, t, i, 1, r, o, z);
  if (s) {
   const s = N(e, a, a.T2, n, t, i, 2, r, o, z);
   s.net > l.net && (l = s);
  }
  // Release D: a card whose rate rises with the spend it gets (Axis Cashback slabs) or that needs a minimum spend to
  // unlock its bonus (Biz cards) can lose out when the router splits a spend type by average rates. Also try giving
  // that card every spend type where it earns, and keep whichever yearly result is higher.
  // (skipped in the coarse search passes, mode 0/1, to keep the search fast; every shown result is scored in mode 4)
  if (n.length > 1 && r !== 0 && r !== 1) for (const p of n) {
   const c = CARDS[p];
   if (!c.progressiveCashback && !c.poolMin) continue;
   const own = new Set;
   a.T1.forEach((x => x.ci === p && x.val > 0 && !x.spendOnly && own.add(x.cat)));
   if (!own.size) continue;
   // only when another card took some of the spend types where this card earns
   let tot = 0;
   own.forEach((k => tot += t[k]));
   if (!(l.A.cs[p] < tot - 1)) continue;
   // all of its spend types to it; or, for slab cashback, none of the slab spend (the average rate can mislead both ways)
   for (const keep of [ x => x.ci === p || !own.has(x.cat), c.progressiveCashback ? x => !(x.ci === p && x.t.prog) : null ]) {
    if (!keep) continue;
    const q = N(e, a, a.T1.filter(keep), n, t, i, 1, r, o, z);
    q.net > l.net + .5 && (l = q);
    if (s) {
     const q2 = N(e, a, a.T2.filter(keep), n, t, i, 2, r, o, z);
     q2.net > l.net + .5 && (l = q2);
    }
   }
  }
  // 12 Dec (E9 invariant): a milestone the router chases can pull spend away from better cards and leave the set worse
  // than without that card (Ixigo AU added to Regalia Gold + Amazon Pay). Also try each milestone card without its
  // milestone push and keep the higher yearly result, so adding a card never lowers the plan.
  if (n.length > 1 && r !== 0 && r !== 1) for (const p of n) {
   const ms = CARDS[p].ms;
   if (!(ms && ms.length)) continue;
   // only when the chase left the card with no spend at all (search speed: trying every milestone card tripled the
   // server search time; an unused card is the case that broke "adding a card never lowers the plan")
   if ((l.A.cs[p] || 0) >= 1) continue;
   const keep = x => !(x.ci === p && x.bonus);
   const q = N(e, a, a.T1.filter(keep), n, t, i, 1, r, o, z);
   q.net > l.net + .5 && (l = q);
   if (s) {
    const q2 = N(e, a, a.T2.filter(keep), n, t, i, 2, r, o, z);
    q2.net > l.net + .5 && (l = q2);
   }
  }
  return l.unc = IK < 0 ? 0 : 12 * Math.max(0, l.A.rem[IK]) * DEF, l;
 }
 const BN = (...x) => {
  const r = B(...x);
  return r.net - r.unc;
 };
 const INC_MAX = { stu: 0, lt50: 1, ret: 1, mid: 2, hi: 3 };
 const ELIG = {"infinia": {"s": 60, "g": 42, "e": 60, "n": "invite only; reported in 2026 as take-home over ₹5 lakh a month (₹3.5 lakh in government jobs) or ₹60 lakh in tax returns", "u": "https://www.hdfc.bank.in/credit-cards/infinia-credit-card"}, "dcb": {"s": 30, "g": 21, "e": 30, "n": "take-home over ₹2.5 lakh a month, or tax-return income over ₹30 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/diners-club-black-metal-edition/eligibility"}, "bizblack": {"e": 45, "n": "business income over ₹45 lakh a year in tax returns, plus a deposit or account relationship with HDFC", "u": "https://www.hdfc.bank.in/business-credit-cards/biz-black-credit-card/eligibility"}, "regalia": {"s": 18, "g": 12, "e": 18, "n": "over ₹1.5 lakh a month (₹1 lakh in government jobs), or tax-return income over ₹18 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/regalia-gold-credit-card/eligibility"}, "swiggyblck": {"s": 1.8, "e": 6, "n": "over ₹15,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/swiggy-hdfc-bank-credit-card/eligibility"}, "swiggyornge": {"s": 1.8, "e": 6, "n": "over ₹15,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/swiggy-hdfc-bank-credit-card/eligibility"}, "tataneu": {"s": 12, "e": 12, "n": "₹1 lakh a month, or ₹12 lakh a year if self-employed", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/tata-neu-infinity-hdfc-bank-credit-card/eligibility"}, "marriott": {"s": 12, "e": 15, "n": "take-home over ₹1 lakh a month, or tax-return income over ₹15 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/marriott-bonvoy-credit-card/eligibility"}, "iochdfc": {"s": 1.44, "e": 6, "n": "take-home over ₹12,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/indianoil-hdfc-bank-credit-card"}, "millennia": {"s": 4.2, "e": 6, "n": "take-home over ₹35,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/millennia-cards/millennia-cc-new/eligibility"}, "pixelplay": {"s": 3, "e": 6, "n": "₹25,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfc.bank.in/credit-cards/pixel-play-credit-card"}, "pixelgo": {"s": 1.44, "e": 6, "n": "₹12,000 a month, or tax-return income over ₹6 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/pixel-go-credit-card"}, "phonepeuno": {"s": 3, "n": "over ₹25,000 a month before tax", "u": "https://www.hdfc.bank.in/credit-cards/phonepe-hdfc-bank-uno-credit-card"}, "phonepeultimo": {"s": 3, "n": "over ₹25,000 a month before tax", "u": "https://www.hdfc.bank.in/credit-cards/phonepe-hdfc-bank-ultimo-credit-card"}, "paytmselect": {"s": 3.6, "n": "over ₹30,000 a month", "u": "https://www.hdfc.bank.in/credit-cards/paytm-select-credit-card"}, "hdfcfreedom": {"s": 1.44, "e": 2, "n": "over ₹12,000 a month before tax, or tax-return income over ₹2 lakh a year", "u": "https://www.hdfcbank.com/personal/pay/cards/credit-cards/freedom-card-new/eligibility"}, "bizpower": {"e": 12, "n": "self-employed with tax-return income over ₹12 lakh a year", "u": "https://www.hdfc.bank.in/business-credit-cards/biz-power/eligibility"}, "bizgrow": {"e": 6, "n": "self-employed with tax-return income over ₹6 lakh a year", "u": "https://www.hdfc.bank.in/business-credit-cards/biz-grow/eligibility"}, "travelone": {"s": 6, "e": 12, "n": "₹6 lakh a year if salaried, ₹12 lakh if self-employed", "u": "https://www.hsbc.co.in/credit-cards/products/travelone/"}, "liveplus": {"s": 6, "e": 12, "n": "₹6 lakh a year if salaried, ₹12 lakh if self-employed", "u": "https://www.hsbc.co.in/credit-cards/products/live-plus/"}, "hsbcplat": {"s": 4, "n": "₹4 lakh a year, for existing HSBC customers", "u": "https://www.hsbc.co.in/credit-cards/products/visa-platinum/eligibility-and-required-documents/"}, "powerplus": {"s": 3, "e": 3, "n": "₹3 lakh a year", "u": "https://www.idfcfirstbank.com/credit-card/hpcl-power-fuel-credit-card"}, "idfcselect": {"s": 12, "n": "₹12 lakh a year", "u": "https://www.idfcfirstbank.com/credit-card/select"}, "idfcwealth": {"s": 36, "e": 36, "n": "₹36 lakh a year", "u": "https://www.idfcfirst.bank.in/credit-card/wealth"}, "eazydiner": {"s": 2.4, "e": 2.4, "n": "IndusInd's general rule: take-home of ₹20,000 a month or more", "u": "https://www.indusind.com/in/en/personal/cards/all-you-need-to-know-about-credit-cards.html"}, "zenithplus": {"s": 30, "n": "take-home of ₹2.5 lakh a month", "u": "https://www.au.bank.in/premium-banking/credit-cards/zenith-plus-credit-card"}, "eterna": {"s": 12, "e": 12, "n": "over ₹12 lakh a year after tax", "u": "https://www.bobcard.co.in/credit-card-types/eterna"}, "powermiles": {"s": 18, "e": 18, "n": "₹18 lakh a year", "u": "https://www.equitasbank.com/personal-banking/pay/credit-cards/"}, "amazonpay": {"s": 3.6, "e": 3.6, "n": "₹30,000 a month; offered through the Amazon app, often by invitation", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/amazon-pay-credit-card"}, "icicihpcl": {"s": 2.4, "e": 2.4, "n": "₹20,000 a month, or ₹2.4 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/hpcl-super-saver"}, "icicicoral": {"s": 2.4, "e": 2.4, "n": "₹20,000 a month, or ₹2.4 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/coral-credit-card/key-privileges"}, "icicirubyx": {"s": 9, "e": 9, "n": "₹75,000 a month, or ₹9 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/rubyx-credit-card/key-privileges"}, "icicisapphiro": {"s": 9, "e": 9, "n": "₹75,000 a month, or ₹9 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/sapphiro-credit-card/key-privileges"}, "timesblack": {"s": 24, "e": 24, "n": "₹2 lakh a month, or ₹24 lakh a year if self-employed", "u": "https://www.icicibank.com/personal-banking/cards/credit-card/times-black-icici-credit-card"}, "magnus": {"s": 24, "e": 24, "n": "₹24 lakh a year after tax, salaried or in tax returns", "u": "https://www.axisbank.com/retail/cards/credit-card/axis-bank-magnus-card/feature-benefits"}, "emeralde": {"s": 18, "e": 18, "n": "₹1.5 lakh net monthly salary, or ₹18 lakh a year in tax returns", "u": "https://www.icici.bank.in/personal-banking/cards/credit-card/emeralde-credit-card"}};
 // cards with no published figure: a rough guide from the fee, shown as a guide and never as the bank's rule
 const feeNeed = f => f <= 1e3 ? 3 : f <= 3e3 ? 6 : f <= 6e3 ? 12 : f <= 15e3 ? 18 : 24;
 const CITY_OPTS = ["Agra", "Ahmedabad", "Amritsar", "Bengaluru", "Bhopal", "Bhubaneswar", "Chandigarh", "Chennai", "Coimbatore", "Cuttack", "Dehradun", "Delhi NCR", "Goa", "Guwahati", "Hyderabad", "Indore", "Jaipur", "Jalandhar", "Jalgaon", "Jodhpur", "Kanpur", "Kochi", "Kolkata", "Lucknow", "Ludhiana", "Madurai", "Mangaluru", "Mathura", "Mumbai", "Mysuru", "Nagpur", "Nashik", "Patna", "Prayagraj", "Proddatur", "Pune", "Raipur", "Rajkot", "Ranchi", "Saharanpur", "Siliguri", "Surat", "Thane or Navi Mumbai", "Thiruvananthapuram", "Udaipur", "Vadodara", "Varanasi", "Vijayawada", "Visakhapatnam"];
 const CITY_BANKS = {"HSBC": {"hard": 1, "c": ["Ahmedabad", "Amritsar", "Bengaluru", "Chandigarh", "Chennai", "Coimbatore", "Delhi NCR", "Hyderabad", "Indore", "Jaipur", "Kochi", "Kolkata", "Lucknow", "Mumbai", "Nagpur", "Pune", "Surat", "Thiruvananthapuram", "Vadodara"]}, "Standard Chartered": {"c": ["Ahmedabad", "Bengaluru", "Chennai", "Delhi NCR", "Hyderabad", "Kolkata", "Mumbai", "Pune", "Prayagraj", "Amritsar", "Bhopal", "Bhubaneswar", "Chandigarh", "Kochi", "Coimbatore", "Indore", "Jaipur", "Jalandhar", "Kanpur", "Lucknow", "Ludhiana", "Nagpur", "Patna", "Rajkot", "Surat", "Vadodara", "Jalgaon", "Guwahati", "Cuttack", "Mysuru", "Thiruvananthapuram", "Visakhapatnam", "Mathura", "Proddatur", "Dehradun", "Saharanpur", "Siliguri"]}};
 const BAND_UP = { 0: 3, 3: 6, 6: 12, 12: 18, 18: 24, 24: 36, 36: 60, 60: 1e9 };
 const lakh = v => v >= 100 ? "₹" + (v / 100).toLocaleString("en-IN") + " crore" : "₹" + v.toLocaleString("en-IN") + " lakh";
 const hasProf = p => !!(p && (p.work || (p.inc !== "" && null != p.inc) || p.city || p.score));
 const isPrem = c => (c.fee || 0) >= 5e3 || "gated" === c.status;
 function profFit(p, c) {
  const why = [], lv = { ok: 0, maybe: 1, no: 2 };
  let st = "ok";
  const bump = (s, w) => { lv[s] > lv[st] && (st = s); w && why.push({ s: s, w: w }); };
  if (!p || !c) return { st: st, why: why };
  if (c.secured) return { st: "ok", why: [ { s: "ok", w: "Issued against a fixed deposit, so income and credit score matter less" } ] };
  const w = p.work, inc = "" === p.inc || null == p.inc ? null : +p.inc, r = ELIG[c.id];
  "stu" === w && bump("no", "Needs a regular income. A card against a fixed deposit is the usual first card");
  if (r && null != inc && w && "stu" !== w) {
   const need = "gov" === w ? (r.g ?? r.s) : "self" === w || "biz" === w ? (r.e ?? r.s) : r.s;
   null != need && inc < need && bump(BAND_UP[inc] > need ? "maybe" : "no", (BAND_UP[inc] > need ? "Close to the bank's minimum: " : "The bank asks for ") + r.n);
  } else if (!r && null != inc && w && "stu" !== w && "gated" !== c.status && !c.directoryOnly) {
   const need = feeNeed(c.fee || 0);
   inc < need && bump(BAND_UP[inc] >= need ? "maybe" : "no", "Cards at this fee usually need about " + lakh(need) + " a year; the bank's own figure may differ");
  }
  const cl = CITY_BANKS[c.bank];
  if (cl && p.city) "other" === p.city ? bump("maybe", c.bank + " issues credit cards only in listed cities; check yours") : cl.c.includes(p.city) || bump(cl.hard ? "no" : "maybe", cl.hard ? c.bank + " issues credit cards only in listed cities, and " + p.city + " is not one of them" : c.bank + "'s list of card cities does not include " + p.city + "; check with the bank");
  const sc = p.score;
  "lt650" === sc ? bump("no", "Banks usually decline a score under 650. A card against a fixed deposit helps rebuild it") :
  "650" === sc ? (isPrem(c) ? bump("no", "Premium cards are hard to get with a score under 700") : bump("maybe", "A score under 700 can lead to a decline")) :
  "700" === sc ? isPrem(c) && bump("maybe", "CIBIL treats 750 or more as good; premium cards are harder below it") :
  "new" === sc && ((c.fee || 0) <= 1e3 ? bump("maybe", "With no credit history, approval often depends on your bank account with them") : bump("no", "Banks rarely give this card without a credit history"));
  return { st: st, why: why };
 }
 function incOk(e, a) {
  if (hasProf(e.elig)) return "no" !== profFit(e.elig, a).st;
  // older saved answer: rough income fit from the card's fee tier
  if (!e.inc || !(e.inc in INC_MAX)) return !0;
  const f = a.fee || 0, tier = a.incTier || (f <= 1500 ? 1 : f <= 5e3 ? 2 : 3);
  return "stu" === e.inc ? !!a.secured : tier <= INC_MAX[e.inc];
 }
 function E(e, a) {
  return !!e.held.includes(a.id) || "paused" !== a.status && incOk(e, a) && ("gated" === a.status ? !!e.gates[a.gate] : !(e.feeCap && 1.18 * (a.fee || 0) > e.feeCap + .5));
 }
 const U = e => e.slice().sort(((e, a) => e - a)), k = e => U(e).map((e => CARDS[e]));
 function P(e, a, n, t) {
  a.length && t(a.slice());
  const i = (a, n, r) => {
   for (let o = a; o < e.length; o++) {
    const a = n.concat(e[o]);
    t(a), r > 1 && i(o + 1, a, r - 1);
   }
  };
  n > 0 && i(0, a, n);
 }
 function I(e) {
  let a = [];
  const n = e || 30;
  return {
   thr: -Infinity,
   add(e, t) {
    a.push({
     ids: e,
     net: t,
     n: e.length
    }), a.length > 3 * n && this.trim();
   },
   trim() {
    a.sort(((e, a) => a.net - e.net || e.n - a.n)), a = a.slice(0, n), a.length >= n && (this.thr = a[n - 1].net);
   },
   list() {
    return this.trim(), a;
   }
  };
 }
 function R(e, a, n, t, i) {
  const r = e.slice().sort(((e, n) => a[n] - a[e])), o = () => {
   let e = Infinity;
   for (const a of t) e = Math.min(e, a.thr);
   return e;
  }, s = (e, n, t, l) => {
   for (let c = e; c < r.length; c++) {
    const e = a[r[c]];
    if (1.02 * (t + e * l) + 500 < o()) break;
    const p = n.concat(r[c]);
    i(U(p)), l > 1 && s(c + 1, p, t + e, l - 1);
   }
  };
  n > 0 && s(0, [], 0, n);
 }
 const T_rules = (c, cat) => s(c, cat), T_ok = (a, r, cat) => p(a, r, cat), T_val = (a, c, r) => d(a, c, r);
 function T_prune(a, cand, alone, held, spend) {
  // keep the cards that can matter: the strongest alone, the best few for each spend, and every held card
  if (cand.length <= 46) return cand;
  const keep = new Set(held.filter((x => cand.includes(x))));
  cand.slice().sort(((x, y) => alone[y] - alone[x])).slice(0, 34).forEach((x => keep.add(x)));
  e.forEach(((cat, ci) => {
   if (!(spend[ci] > 0)) return;
   const sc = [];
   cand.forEach((x => {
    let b = 0;
    T_rules(CARDS[x], cat).forEach((r => {
     if (!T_ok(a, r, cat)) return;
     const v = T_val(a, CARDS[x], r) + (cat === "intl" ? DEF : 0);
     v > b && (b = v);
    })), b > 0 && sc.push([ x, b ]);
   })), sc.sort(((x, y) => y[1] - x[1])).slice(0, 6).forEach((x => keep.add(x[0])));
  }));
  return cand.filter((x => keep.has(x)));
 }
 function T(a, i) {
  i = i || m(a);
  const r = e.map((e => Math.max(0, +a.spend[e] || 0))), o = [ ...new Set(a.held.map((e => t[e])).filter((e => void 0 !== e))) ], l = Math.max(1, Math.min(10, a.max || 5)), lS = Math.min(6, l);
  let s = CARDS.map(((e, a) => a)).filter((e => E(a, CARDS[e])));
  const KI = IK < 0 ? 0 : 12 * r[IK] * DEF, W = a.__w || null, T0 = Date.now(), c = (e, n) => W && W.ms && (W.stop || (63 & ++W._k) == 0 && Date.now() - T0 > W.ms && (W.stop = W.partial = 1)) ? -1e12 : BN(a, i, e, r, !1, n ?? 1) + KI, /* server time budget (W.ms): past it, remaining candidates score as -1e12 and the best found so far is returned */ p = e => (e.forEach((e => {
   e.net = BN(a, i, e.ids, r, !1, 4, !0);
  })), e.sort(((e, a) => a.net - e.net || e.n - a.n)), e.slice(0, W ? W.push : 12).forEach((e => {
   e.net = Math.max(e.net, BN(a, i, e.ids, r, !1, 4, !0, !0));
  })), e.sort(((e, a) => a.net - e.net || e.n - a.n)), e), d = e => {
   const a = {}, n = e.add.bind(e), t = e.list.bind(e);
   return e.add = (e, t) => {
    n(e, t), (a[e.length] = a[e.length] || I(8)).add(e, t);
   }, e.list = () => {
    const e = new Set, n = [];
    return t().concat(...Object.values(a).map((e => e.list()))).forEach((a => {
     const t = U(a.ids).join(",");
     e.has(t) || (e.add(t), n.push(a));
    })), n;
   }, e;
  }, h = d(I(W ? W.keep : 60)), u = new Float64Array(n);
  if (s.forEach((e => {
   u[e] = Math.max(0, c([ e ]));
  })), s = W && W.noPrune ? s : T_prune(a, s, u, o, r), lS <= 3 || s.length <= 14) R(s, u, lS, [ h ], (e => h.add(e, c(e)))); else {
   const e = I(W ? W.beam : 120);
   R(s, u, 3, [ h, e ], (a => {
    const n = c(a, 0);
    h.add(a, n), 3 === a.length && e.add(a, n);
   }));
   const a = new Set;
   let n = e;
   for (let e = 4; e <= lS; e++) {
    const t = I(e < lS ? W ? W.beam : 120 : 1);
    n.list().forEach((({ids: n, net: i}) => s.forEach((r => {
     if (n.includes(r)) return;
     if (1.05 * (Math.max(0, i) + u[r]) + 1e3 < h.thr) return;
     const o = U(n.concat(r)), s = o.join(",");
     if (a.has(s)) return;
     a.add(s);
     const p = c(o);
     h.add(o, p), e < lS && t.add(o, p);
    })))), n = t;
   }
  }
  const A = d(I(W ? W.keep : 40));
  if (o.length) if (o.length <= l) {
   const e = s.filter((e => !o.includes(e))), a = l - o.length;
   if (a <= 2) P(e, o, a, (e => A.add(e, c(e)))); else {
    let n = I(120);
    P(e, o, 2, (e => {
     const a = c(e);
     A.add(e, a), e.length === o.length + 2 && n.add(e, a);
    }));
    const t = new Set;
    for (let i = 3; i <= a; i++) {
     const a = I(120);
     n.list().forEach((({ids: n}) => e.forEach((e => {
      if (n.includes(e)) return;
      const i = U(n.concat(e)), r = i.join(",");
      if (t.has(r)) return;
      t.add(r);
      const o = c(i);
      A.add(i, o), a.add(i, o);
     })))), n = a;
    }
   }
  } else P(o, [], l, (e => A.add(e, c(e))));
  const S = p(function(e) {
   const a = new Set;
   return e.filter((e => {
    const n = U(e.ids).join(",");
    return !a.has(n) && (a.add(n), !0);
   }));
  }(h.list().concat(o.length ? A.list() : []))), f0 = o.length ? p(A.list()) : S, f = W && W.refine ? T_refine(a, i, r, s, o, l, f0, W, !0, T0) : f0, g = e => e.map((e => ({
   ids: e.ids.slice(),
   net: e.net,
   n: e.n
  })));
  const S2 = W && W.refine ? (o.length ? T_refine(a, i, r, s, [], lS, S, W, !1, T0) : f) : S;
  return {
   sList: g(S2),
   aList: g(f)
  };
 }
 function T_refine(a, i, r, cand, held, l, list, W, keepHeld, T0) {
  // server-only: hill-climb from the best few sets with the full yearly scorer (milestone push included),
  // trying every single add, drop and swap; keeps any set whose true yearly result is higher.
  let ev = 0;
  const full = ids => (ev++, BN(a, i, ids, r, !1, 4, !0, !0)), key = ids => U(ids).join(","), seen = new Map, out = list.slice();
  out.forEach((e => seen.set(key(e.ids), e)));
  const score = ids => {
   const k = key(ids);
   if (seen.has(k) && seen.get(k).__f) return seen.get(k).net;
   const n = full(ids), e = seen.get(k);
   return e ? (e.net = Math.max(e.net, n), e.__f = 1, e.net) : (seen.set(k, {
    ids: U(ids),
    net: n,
    n: ids.length,
    __f: 1
   }), out.push(seen.get(k)), n);
  };
  const t0 = T0 || Date.now();
  list.slice(0, W.refine).forEach((st => {
   let cur = U(st.ids), cv = score(cur);
   // deterministic: bounded by a count of full scorings, not by the clock; the clock is only a safety net that marks the result partial
   for (let it = 0; it < (W.iters || 3) && ev < (W.evals || 1 / 0); it++) {
    if (Date.now() - t0 > (W.hard || W.ms || 2500)) {
     W.partial = 1;
     break;
    }
    let best = null, bv = cv;
    const tryIt = ids => {
     if (!ids.length || ids.length > l) return;
     if (keepHeld && held.some((h => !ids.includes(h)))) return;
     const v = score(ids);
     v > bv + .5 && (bv = v, best = ids);
    };
    cur.length < l && cand.forEach((c => cur.includes(c) || tryIt(cur.concat(c))));
    cur.forEach(((x, xi) => {
     if (keepHeld && held.includes(x)) return;
     const rest = cur.filter(((e, j) => j !== xi));
     tryIt(rest), cand.forEach((c => cur.includes(c) || tryIt(rest.concat(c))));
    }));
    if (!best) break;
    cur = U(best), cv = bv;
   }
  })), W.evalsUsed = ev;
  return out.map((e => (delete e.__f, e))).sort(((e, a) => a.net - e.net || e.n - a.n)).slice(0, W.top || 60);
 }
 function M(a, n, i) {
  i = i || m(a);
  const r = e.map((e => Math.max(0, +a.spend[e] || 0))), o = [ ...new Set(a.held.map((e => t[e])).filter((e => void 0 !== e))) ], s = n.sList, l = n.aList, c = "around" === a.mode && o.length ? l : s, p = c[0], d = O(a, i, p.ids, r), h = o.length ? O(a, i, o, r) : null, u = s[0], A = [];
  for (const e of c.slice(1)) {
   if (A.length >= 3) break;
   const a = U(e.ids).join(",");
   if (a === d.key || A.some((e => e.key === a))) continue;
   const n = a => e.ids.length > a.ids.length && a.ids.every((a => e.ids.includes(a))) && e.net <= a.net + 1;
   n(p) || A.some(n) || A.push({
    ids: U(e.ids),
    key: a,
    net: e.net,
    cards: k(e.ids)
   });
  }
  return {
   M: i,
   spend: r,
   best: d,
   current: h,
   alts: A,
   scratchBest: {
    ids: U(u.ids),
    key: U(u.ids).join(","),
    net: u.net,
    cards: k(u.ids)
   },
   heldIdx: o,
   cfg: a
  };
 }
 // E11: the progressive-rate helper and point value, reachable where local names shadow them
 const cAvg = (e, a) => c(e, a), PVF = (e, a) => i(e, a);
 function O(a, n, t, i) {
  t = U(t);
  const r = B(a, n, t, i, !0, 4, !0, !0);
  r.per.forEach((e => {
   const o = t.filter((a => a !== e.ci));
   // 10 Dec (N3): the plan without this card is re-optimised the same way as the full plan (milestone push included),
   // so the difference is what the card really adds; before, the full plan alone had the push and every card looked better
   e.marg = o.length ? r.net - B(a, n, o, i, !1, 4, !0, !0).net : r.net;
  }));
  const o = {};
  r.per.forEach((e => {
   o[e.ci] = e.lowShare;
  }));
  const s = e.map((() => [])), c = {}, ST = a;
  r.A.out.forEach((({tr: e, amt: a}) => {
   let n = e.val - e.bonus - (2 === r.scen && e.tier ? e.tierD : 0);
   // E11 (12 Dec): a tiered (progressive) rate is in points, so it is valued at the points setting and loses the
   // forex markup, exactly as in the card's own total; before, points cards showed points as rupees
   e.tier && (n += e.tierD * (1 - (o[e.ci] ?? 1))), e.t.prog && e.c.progressiveCashback && r.A.progS[e.ci] > 0 && (n += (l(e.c, r.A.progS[e.ci]) / r.A.progS[e.ci] - cAvg(ST, e.c) / 100) * PVF(ST, e.c)), 
   s[e.cat].push({
    ci: e.ci,
    c: e.c,
    t: e.t,
    amt: a,
    val: n
   }), c[e.ci] = c[e.ci] || {}, c[e.ci][e.catId] = (c[e.ci][e.catId] || 0) + a * n * 12;
  }));
  const p = r.per.slice().sort(((e, a) => a.yrSpend - e.yrSpend));
  p.forEach(((e, a) => {
   e.slot = a + 1, e.valByCat = c[e.ci] || {}, e.role = function(e, a) {
    const n = Object.entries(e.valByCat).sort(((e, a) => a[1] - e[1])), t = n.reduce(((e, a) => e + a[1]), 0) || 1, i = n.filter((e => e[1] / t >= .15)).slice(0, 3).map((e => e[0])), r = i.map((e => CATS.find((a => a.id === e)).name.split(",")[0]));
    let o = 0 === a ? "Anchor" : D[i[0]] || "Specialist";
    0 === a && i[0] && [ "flights", "hotels" ].includes(i[0]) && (o = "Anchor");
    return {
     role: o,
     names: r,
     tops: i
    };
   }(e, a);
  }));
  const d = e.map(((e, a) => {
   const n = s[a], t = i[a], o = n.reduce(((e, a) => e + a.amt * a.val), 0);
   return {
    id: e,
    spend: t,
    list: n,
    rem: r.A.rem[a],
    value: 12 * o,
    rate: t > 0 ? o / t : 0
   };
  }));
  return {
   ids: t,
   key: t.join(","),
   net: r.net,
   per: p,
   cats: d,
   scen: r.scen,
   cards: k(t)
  };
 }
 const D = {
  flights: "Flights",
  hotels: "Hotels",
  rail: "Rail",
  intl: "Abroad",
  amazon: "Shopping",
  flipkart: "Shopping",
  online: "Shopping",
  electronics: "Big-buy",
  swiggy: "Food",
  zomato: "Food",
  dining: "Dining",
  grocery: "Groceries",
  utilities: "Bills",
  telecom: "Bills",
  insurance: "Insurance",
  education: "Education",
  fuel: "Fuel",
  upi: "UPI",
  offline: "Everyday",
  govt: "Tax and GST"
 };
 function F(a, n) {
  const i = n || m(a), r = e.map((e => Math.max(0, +a.spend[e] || 0))), o = new Map, s = new Map, l = e => U([ ...new Set(e.map((e => t[e])).filter((e => void 0 !== e))) ]), c = e => {
   const n = l(e);
   if (!n.length) return 0;
   const t = n.join(",");
   return o.has(t) || o.set(t, B(a, i, n, r, !1, 4, !0).net), o.get(t);
  };
  // 10 Dec (N3, OQ25): the same full yearly scoring as the plan itself (milestone push included), so a move's gain and the
  // plan's figures are measured the same way
  const fm = new Map;
  return c.full = e => {
   const n = l(e);
   if (!n.length) return 0;
   const t = n.join(",");
   return fm.has(t) || fm.set(t, B(a, i, n, r, !1, 4, !0, !0).net), fm.get(t);
  }, c.fast = e => {
   const n = l(e);
   if (!n.length) return 0;
   const t = n.join(",");
   return o.has(t) ? o.get(t) : (s.has(t) || s.set(t, B(a, i, n, r, !1, 1, !1).net), 
   s.get(t));
  }, c;
 }
 function L(a, n, c) {
  const h = [], u = new Map, A = {}, BX = {};
  // pools tied to the base rate (Airtel Axis: 25% Airtel bills up to twice the 1% base cashback that month) get the same
  // dynamic cap the yearly total uses: base-rate spend routed to the card this month times baseX
  for (const i of e) {
   const v = Math.max(0, +a.spend[i] || 0), r = n[i];
   if (!v || !r || void 0 === t[r]) continue;
   const l = CARDS[t[r]];
   if (!l.pools || !Object.values(l.pools).some((x => null != x.baseX))) continue;
   s(l, i).some((x => p(a, x, i) && 1 === x.r && !x.p)) && (BX[l.id] = (BX[l.id] || 0) + v);
  }
  for (const i of e) {
   const e = Math.max(0, +a.spend[i] || 0), r = n[i];
   if (!e || !r || void 0 === t[r]) continue;
   const l = CARDS[t[r]];
   s(l, i).forEach(((n, t) => {
    if (!p(a, n, i)) return;
    const TF = tkF(a, i, n), r = d(a, l, n) * TF;
    if (!(r > 0 || n.tier && l.tier || "intl" === i)) return void (A[i] = Math.max(A[i] ?? -Infinity, r));
    const s = [];
    if (n.p) for (const e in n.p) {
     const t = l.pools[e].shared || l.id + ":" + e;
     u.has(t) || u.set(t, c && c.has(t) ? 0 : null != l.pools[e].baseX ? (BX[l.id] || 0) * l.pools[e].baseX / 100 : a.oneOff && null != l.pools[e].oneOffCap ? l.pools[e].oneOffCap : l.pools[e].cap), 
     s.push([ t, n.p[e] / 100 ]);
    }
    if (n.cap) {
     const e = l.id + ":" + i + ":" + t;
     u.has(e) || u.set(e, n.cap), s.push([ e, 1 ]);
    }
    if (n.sh && !a.merchant) {
     const a = l.id + ":" + i + ":SH" + t;
     u.has(a) || u.set(a, n.sh * e), s.push([ a, 1 ]);
    }
    if (l.cycleCap && o(a, n) > 0) {
     const e = l.id + ":CYC";
     u.has(e) || u.set(e, l.cycleCap), s.push([ e, o(a, n) * TF / 100 ]);
    }
    h.push({
     cat: i,
     c: l,
     t: n,
     v: r,
     P: s,
     r: o(a, n) * TF
    });
   }));
  }
  h.sort(((e, a) => a.v - e.v));
  const m = {}, S = {};
  for (const t of e) {
   const e = Math.max(0, +a.spend[t] || 0);
   m[t] = e, S[t] = {
    cat: t,
    card: n[t] || null,
    amt: e,
    pts: 0,
    val: 0,
    lines: [],
    rem: e
   };
  }
  for (const e of h) {
   let a = m[e.cat];
   if (!(a < 1)) {
    for (const [n, t] of e.P) {
     const e = u.get(n) / t;
     e < a && (a = e);
    }
    if (a >= 1) {
     m[e.cat] -= a;
     for (const [n, t] of e.P) u.set(n, u.get(n) - a * t);
     S[e.cat].lines.push({
      t: e.t,
      c: e.c,
      amt: a,
      pts: a * e.r / 100,
      val: a * e.v
     });
    }
   }
  }
  const f = {};
  for (const a of e) S[a].lines.forEach((e => {
   (f[e.c.id] = f[e.c.id] || []).push(e);
  }));
  for (const e in f) {
   const n = CARDS[t[e]], s = f[e], c = i(a, n);
   if (n.tier) {
    const e = s.filter((e => e.t.tier)), a = e.reduce(((e, a) => e + a.amt), 0);
    if (a > n.tier.at) {
     const t = 1 - n.tier.at / a, bt = a * t * (n.tier.hi - n.tier.lo) / 100, cf = n.tier.cap && bt > n.tier.cap ? n.tier.cap / bt : 1;
     e.forEach((e => {
      const a = e.amt * t * cf * (n.tier.hi - n.tier.lo) / 100;
      e.pts += a, e.val += a * c, e.hi = t;
     }));
    }
   }
   a.oneOff && s.forEach((e => {
    if (!e.t.round) return;
    const n = Math.floor((e.amt + 1e-9) / e.t.round) * e.t.round * o(a, e.t) / 100;
    e.val -= (e.pts - n) * c, e.pts = n;
   }));
   const p = r(n);
   if (p && p.b < c) {
    const e = s.reduce(((e, a) => e + a.pts), 0), a = p.cap / 12;
    if (e > a) {
     const n = (e - a) * (c - p.b) / e;
     s.forEach((e => {
      e.val -= e.pts * n, e.xa = !0;
     }));
    }
   }
   if (n.progressiveCashback) {
    const e = s.filter((e => e.t.prog && "online" === e.t.prog)), a = e.reduce(((e, a) => e + a.amt), 0);
    if (a > 0) {
     const t = l(n, a);
     e.forEach((e => {
      e.pts = t * e.amt / a, e.val = e.pts, e.r = t / a * 100;
     }));
    }
   }
  }
  if (!a.oneOff) {
   const i = new Set(c || []);
   for (const a in f) {
    const r = CARDS[t[a]];
    if (!r.poolMin) continue;
    const o = e => s(r, e).some((e => e.noMin)), l = f[a].reduce(((e, a) => e + (a.t.noMin || o(a.cat || "") ? 0 : a.amt)), 0) + e.reduce(((e, t) => e + (n[t] !== a || o(t) ? 0 : m[t])), 0);
    for (const e in r.poolMin) {
     const a = r.pools[e].shared || r.id + ":" + e;
     l < r.poolMin[e] - .005 && !i.has(a) && i.add(a);
    }
   }
   if (i.size > (c ? c.size : 0)) return L(a, n, i);
  }
  let g = 0;
  for (const a of e) {
   const e = S[a];
   e.lines.forEach((a => {
    e.pts += a.pts, e.val += a.val;
   })), e.rem = m[a], e.rate = e.amt > 0 ? e.val / e.amt : 0, void 0 === A[a] || e.lines.length || (e.loss = A[a]), "intl" === a && e.val < 0 && e.amt > 0 && (e.loss = e.val / e.amt), 
   g += e.val;
  }
  return {
   by: S,
   total: g
  };
 }
 function G(e, a, n) {
  return L(e, {
   [a]: n
  }).by[a];
 }
 return {
  datedKey: vmDated,
  optimise: function(e) {
   const a = m(e);
   return M(e, T(e, a), a);
  },
  search: T,
  assemble: M,
  stack: function(a, n, i) {
   const r = i || m(a), o = e.map((e => Math.max(0, +a.spend[e] || 0))), s = U([ ...new Set(n.map((e => t[e])).filter((e => void 0 !== e))) ]);
   return s.length ? O(a, r, s, o) : null;
  },
  ladder: function(e, a, n) {
   const r = [];
   return n.forEach((n => {
    const o = CARDS[t[n]];
    s(o, a).forEach((n => {
     if (!p(e, n, a)) return;
     const t = d(e, o, n);
     let s = null;
     n.tier && o.tier && (s = t + (o.tier.hi - o.tier.lo) * i(e, o) / 100), (t > 0 || s && s > 0) && r.push({
      c: o,
      t: n,
      val: t,
      hi: s
     });
    }));
   })), r.sort(((e, a) => a.val - e.val)), r;
  },
  market: function(e, a, n) {
   const t = [];
   return CARDS.forEach((n => {
    let r = null;
    s(n, a).forEach((t => {
     if (!p(e, t, a)) return;
     let o = d(e, n, t);
     t.tier && n.tier && (o += (n.tier.hi - n.tier.lo) * i(e, n) / 100), (!r || o > r.val) && (r = {
      c: n,
      t: t,
      val: o
     });
    })), r && r.val > 0 && t.push(r);
   })), t.sort(((e, a) => a.val - e.val)), t.slice(0, n || 3);
  },
  scoreCards: function(e, a) {
   return F(e)(a);
  },
  scorer: F,
  protect: function(a, i, r, o, s) {
   const l = t[r], c = U(i);
   if (void 0 === l || !c.includes(l)) return null;
   const p = s || m(a), d = e.map((e => Math.max(0, +a.spend[e] || 0))), h = c.some((e => CARDS[e].tier)) ? [ [ p.T1, 1 ], [ p.T2, 2 ] ] : [ [ p.T1, 1 ] ], u = new Uint8Array(n);
   c.forEach((e => {
    u[e] = 1;
   }));
   const A = e => {
    let n = null;
    for (const [t, i] of h) {
     const r = f(p, t, u, d, !0, null, e ? a => a.ci === l ? e : 0 : null), s = v(a, r, c, i);
     s.have = 12 * r.cs[l];
     const h = s.have >= o - 12, A = n && n.have >= o - 12;
     (!n || h && !A || h === A && (h ? s.net > n.net : s.have > n.have)) && (n = s);
    }
    return n;
   }, S = A(0);
   if (S.have >= o - 12) return {
    ok: !0,
    have: S.have,
    target: o
   };
   const g = e => {
    const a = {};
    return e.out.forEach((({tr: e, amt: n}) => {
     e.ci === l && (a[e.catId] = (a[e.catId] || 0) + n);
    })), a;
   }, b = g(S.A), y = e => Object.keys(e).map((a => ({
    cat: a,
    amt: e[a] - (b[a] || 0)
   }))).filter((e => e.amt >= 500)).sort(((e, a) => a.amt - e.amt)), C = A(1);
   if (C.have < o - 12) return {
    ok: !1,
    have: S.have,
    target: o,
    feasible: !1,
    newHave: C.have,
    net: C.net,
    cost: Math.max(0, S.net - C.net),
    moves: y(g(C.A))
   };
   let w = 0, N = 1, B = S, E = C;
   for (let e = 0; e < 18; e++) {
    const e = (w + N) / 2, a = A(e);
    a.have >= o - 12 ? (N = e, E = a) : (w = e, B = a);
   }
   const k = E.have - B.have, P = k > 0 ? Math.min(1, Math.max(0, (o - B.have) / k)) : 1, I = e => {
    const a = e.per.find((e => e.ci === l));
    return a ? a.ms.value + a.renew - a.fee : 0;
   }, R = I(E) - I(B), T = B.net + P * (E.net - R - B.net) + R, M = g(B.A), O = g(E.A), D = {};
   return new Set([ ...Object.keys(M), ...Object.keys(O) ]).forEach((e => {
    D[e] = (M[e] || 0) + P * ((O[e] || 0) - (M[e] || 0));
   })), {
    ok: !1,
    have: S.have,
    target: o,
    feasible: !0,
    newHave: o,
    net: T,
    cost: Math.max(0, S.net - T),
    moves: y(D)
   };
  },
  pvOf: i,
  trancheVal: d,
  ruleEligible: p,
  rulesFor: s,
  feeCalc: g,
  msCalc: b,
  // value of moving a card's yearly spend from y to y + amt: fee waiver (net of renewal points given up, "more than"
  // waivers respected) plus milestones crossed; the one rule the Pay and card-year tools use, same as the yearly totals
  crossing: function(e, a, yr, amt) {
   const f0 = g(e, a, yr), f1 = g(e, a, yr + amt), m0 = b(e, a, yr), m1 = b(e, a, yr + amt), t = [];
   m1.hit.forEach((x => m0.hit.some((z => z.at === x.at && z.label === x.label)) || t.push("the " + y(x.at) + " milestone"))), 
   !f0.waived && f1.waived && t.push("the " + y(a.waiver) + " fee waiver");
   return {
    v: f0.fee - f0.renew - (f1.fee - f1.renew) + m1.value - m0.value,
    t: t
   };
  },
  // first card year: joining fee (with GST) instead of the renewal fee, welcome benefit instead of renewal points;
  // a welcome benefit counts only when its condition is met by the spend routed to the card (or has no condition)
  firstYear: function(e, a, p) {
   const jf = e.ltf && e.ltf[a.id] || a.relWaived ? 0 : null != a.join ? +a.join : +a.fee || 0, w = a.wel || null, mo = p ? (+p.yrSpend || 0) / 12 : 0;
   let wv = 0, ok = !1, why = "";
   if (w) {
    wv = (+w.v || 0) + (w.pts ? w.pts * i(e, {
     cur: w.cur || a.cur
    }) : 0);
    const win = mo * (+w.days || 90) / 30;
    w.uc ? why = "condition not published" : w.stay && !h(e, a) ? why = "tick that you stay at this chain" : w.spend && win < w.spend ? why = y(w.spend) + " in " + (w.days || 90) + " days needed" : w.first && !(mo > 0) ? why = "needs a first transaction" : ok = wv > 0;
   }
   const base = p ? p.earn + p.ms.value : 0;
   return {
    jf: jf,
    join: 1.18 * jf,
    wv: wv,
    ok: ok,
    why: why,
    fy: base - 1.18 * jf + (ok ? wv : 0),
    yr: p ? p.net : null
   };
  },
  msHull: A,
  CAT_IDS: e,
  IDX: t,
  eligible: E,
  fit: profFit,
  hasProf: hasProf,
  ELIG: ELIG,
  CITY_BANKS: CITY_BANKS,
  CITY_OPTS: CITY_OPTS,
  lakh: lakh,
  spendPlan: L,
  catValue: G,
  bestSel: function(a, n, t) {
   const i = Object.assign({}, t || {}), r = e.filter((e => (+a.spend[e] || 0) > 0 && !(t && t[e])));
   r.forEach((e => {
    let t = null, r = "intl" === e ? -Infinity : -1;
    n.forEach((n => {
     if ("intl" === e && !(CARDS.find((c => c.id === n)) || {}).r?.intl) return;
     const i = G(a, e, n).val;
     i > r + 1e-9 && (r = i, t = n);
    })), i[e] = t;
   }));
   for (let e = 0; e < 2; e++) {
    let e = !1;
    if (r.forEach((t => {
     let r = i[t], o = L(a, i).total;
     n.forEach((e => {
      if (e === i[t]) return;
      const n = L(a, Object.assign({}, i, {
       [t]: e
      })).total;
      n > o + .5 && (o = n, r = e);
     })), r !== i[t] && (i[t] = r, e = !0);
    })), !e) break;
   }
   return i;
  }
 };
})();

/* 7 Dec 2026: aligned with the Dec-26 five-card comparison (Magnus Burgundy, Infinia, Biz Black,
   HSBC Premier, EPM). Each change below matches a row of that chart; bank sources noted where found. */
(() => {
 const C = e => CARDS.find((a => a.id === e)), R = (e, a) => C(e) && C(e).r[a] || [], add = (e, a, n) => {
  const t = C(e);
  t && (t.r[a] = (t.r[a] || []).concat(n));
 };
 // HDFC Amazon and Flipkart vouchers on SmartBuy carry a ~4.2% fee (points earn on the fee too): Infinia about 13.1%, Biz Black about 6.2%.
 [ "infinia", "dcb", "bizblack", "regalia" ].forEach((e => [ "amazon", "flipkart" ].forEach((a => R(e, a).forEach((n => {
  n.pt && /^(Amazon Shopping voucher|Flipkart and Myntra vouchers)/.test(n.via || "") && ("flipkart" === a && (n.m = [ "flipkart" ], 
  n.cap = 1e4, n.via = n.via.replace("Flipkart and Myntra vouchers", "Flipkart voucher").replace("(₹10,000 a month each)", "(₹10,000 a month)")), 
  "amazon" === a && "bizblack" === e && (n.m = [ "amazon", "amazonpay" ]), n.fee = +(4.2 * (1 - n.r / 100)).toFixed(2), 
  n.via += ", less the ~4.2% voucher fee");
 }))))));
 // Amazon Pay gift cards earn no SmartBuy bonus on any HDFC card (P5, 13 Dec: was Infinia only), and an Amazon
 // Shopping voucher cannot load Amazon Pay balance, so neither route applies to "Amazon Pay balance or gift card".
 CARDS.forEach((c => Object.values(c.r || {}).forEach((a => (a || []).forEach((e => {
  e && e.pt && ("HDFC" === c.bank && !e.m && /^(Brand )?vouchers on SmartBuy/i.test(e.via || "") || /Amazon Shopping voucher/.test(e.via || "")) && ((e.mnot || []).includes("amazonpay") || (e.mnot = (e.mnot || []).concat("amazonpay"))),
  e && e.m && /Amazon Shopping voucher/.test(e.via || "") && (e.m = e.m.filter((x => "amazonpay" !== x)));
 }))))));
 // ICICI iShop: Amazon and Flipkart vouchers carry a 3.5% + GST card fee; Blinkit and BigBasket vouchers earn 6X up to ₹12,000 a month.
 [ "epm", "timesblack" ].forEach((e => Object.values(C(e) ? C(e).r : {}).forEach((a => (a || []).forEach((a => {
  /less the 2\.5% card processing fee/.test(a.via || "") && (a.fee = 4.13, a.via = a.via.replace("less the 2.5% card processing fee", "less the 3.5% + GST card fee")), 
  /^(Blinkit|BigBasket) voucher on iShop/.test(a.via || "") && 2e3 === a.cap && (a.cap = 12e3);
 }))))));
 VPLAT.is && (VPLAT.is.cap = VPLAT.is.cap.replace("BigBasket and Blinkit ₹2,000", "BigBasket and Blinkit ₹12,000").replace("carry a 2.5% fee", "carry a 3.5% + GST fee"));
 // Biz Black: Airtel bills earn the base rate, not the 5X bill-pay bonus.
 R("bizblack", "telecom").forEach((e => {
  /SmartPay or PayZapp, 5X/.test(e.via || "") && (e.mnot = (e.mnot || []).concat("airtel"));
 }));
 // E6 (Ankit, 7 Dec): Biz Black's 5X government rate covers income tax and GST only. Challans, passport and visa fees and
 // stamp duty earn the base rate and do not use the 5X bucket.
 R("bizblack", "govt").forEach((e => {
  /GST and tax at 5X/.test(e.via || "") && (e.mnot = (e.mnot || []).concat("challan", "passport", "vfs", "stampduty"), e.via = e.via.replace("GST and tax at 5X", "Income tax and GST at 5X"));
 })), add("bizblack", "govt", [ {
  r: 2,
  fee: 1,
  nm: 1,
  m: [ "challan", "passport", "vfs", "stampduty" ],
  mo: 1,
  via: "Other government payments: base 4 points per ₹200 (the 5X rate is for income tax and GST only)"
 } ]);
 // NPS: Biz Black about 2.48% net; HSBC Premier 2 points per ₹100 inside its ₹1L special-category limit; the other three earn nothing.
 R("bizblack", "govt").forEach((e => e.mnot = (e.mnot || []).concat("nps"))), R("premier", "govt").forEach((e => e.mnot = (e.mnot || []).concat("nps"))), 
 add("bizblack", "govt", [ {
  r: 2.48,
  m: [ "nps" ],
  mo: 1,
  nm: 1,
  via: "NPS contribution: base points less the card charge, about 2.5% net"
 } ]), add("premier", "govt", [ {
  r: 2,
  m: [ "nps" ],
  mo: 1,
  p: {
   SC: 2
  },
  via: "NPS: 2 points per ₹100 inside the shared ₹1L a month special-category limit (from card trackers; not confirmed by HSBC)"
 } ]);
 // HSBC Premier dining and movie offers; EPM movie offer. The discount is counted as value, plus points on what you pay.
 add("premier", "dining", [ {
  r: 2.1,
  fee: -30,
  cap: 5e3,
  minTxn: 3e3,
  m: [ "eazydiner" ],
  mo: 1,
  via: "EazyDiner PayEazy: 30% off, up to ₹1,500, on a bill of ₹3,000 or more, plus points on what you pay"
 }, {
  r: 2.64,
  fee: -12,
  cap: 4167,
  minTxn: 5e3,
  m: [ "district" ],
  mo: 1,
  via: "District dining: 12% off, up to ₹500, on a bill of ₹5,000 or more, plus points on what you pay"
 } ]), [ "premier", "epm" ].forEach((e => add(e, "online", [ {
  r: 1.5,
  fee: -50,
  cap: 1500,
  m: [ "bookmyshow" ],
  mo: 1,
  // E3 (Ankit, 7 Dec): on EPM the offer needs ₹25,000 spent on the card in the previous calendar quarter
  via: "BookMyShow buy one, get one: up to ₹750 off a booking of two or more tickets, twice a month, plus points on what you pay" + ("epm" === e ? " (needs ₹25,000 spent on the card in the previous quarter)" : "")
 } ])));
 // HSBC TravelOne: EazyDiner 10% off, up to ₹1,000, plus points on what you pay.
 add("travelone", "dining", [ {
  r: 1.8,
  fee: -10,
  cap: 1e4,
  m: [ "eazydiner" ],
  mo: 1,
  via: "EazyDiner PayEazy: 10% off, up to ₹1,000, plus points on what you pay"
 } ]);
 // HDFC PharmEasy on SmartBuy, 10X: bonus up to ₹11,225 of orders a month.
 [ "infinia", "bizblack" ].forEach((e => R(e, "medical").forEach((e => {
  /^PharmEasy on SmartBuy, 10X/.test(e.via || "") && (e.cap = 11225, e.via = "PharmEasy on SmartBuy, 10X (up to ₹11,225 a month)");
 }))));
 // The ~4.2% Amazon and Flipkart voucher fee applies to the Insta Deal too.
 [ "amazon", "flipkart" ].forEach((e => VOUCHER_AT[e] && VOUCHER_AT[e].sb && (VOUCHER_AT[e].sb.fee = 4.2)));
 // SmartBuy also sells these brands' vouchers.
 Object.assign(VOUCHER_AT, {
  dineout: {
   sb: {
    d: 0,
    lim: 1e4
   }
  },
  apollo247: {
   sb: {
    d: 0,
    lim: 0
   }
  },
  amazonpay: {
   sb: {
    d: 0,
    lim: 1e4
   }
  }
 }), VOUCHER_AT.bookmyshow = Object.assign({
  sb: {
   d: 0,
   lim: 0
  }
 }, VOUCHER_AT.bookmyshow || {});
})();

/* D5/D12 (12 Dec): IDFC FIRST app travel bonus, from IDFC's Rewards Gallery travel page (idfcfirst.bank.in/rewards-gallery/travel-rewards):
   bonus points on flights and hotels booked in the IDFC app, on top of the card's own points. Where IDFC pages disagree (Mayura) the lower figure is used. */
(() => {
 const APP = { mayura: [ 15, 30, 150 ], wowblack: [ 15, 25, 150 ], ashva: [ 15, 30, 150 ], idfcwow: [ 10, 20, 200 ], idfcselect: [ 20, 40, 200 ], idfcwealth: [ 20, 40, 200 ], powerplus: [ 20, 40, 150 ] };
 CARDS.forEach((c => {
  const a = APP[c.id];
  if (!a) return;
  c.pools = c.pools || {}, c.pools.APB = { cap: 15e3, label: "IDFC app travel bonus, 15,000 points a month" + ("mayura" === c.id ? " (IDFC gives 15,000 or 25,000; the smaller is used)" : " (cap assumed)") };
  [ [ "flights", a[0] ], [ "hotels", a[1] ] ].forEach((([cat, b]) => {
   const L = c.r[cat] = (c.r[cat] || (c.r.offline || []).slice()), base = L.find((x => !x.pt && +x.r > 0)), br = b / a[2] * 100, br0 = base ? base.prog ? 10 / 3 : +base.r : 0;
   L.unshift({ r: br0 + br, pt: 1, p: { APB: br }, round: a[2], via: b + " bonus points per ₹" + a[2] + " on top of the card's points when booked in the IDFC app (Rewards Gallery); bonus up to 15,000 points a month" });
  }));
 }));
})();
/* Brand-only rates (one shop's bonus) count on part of a broad spend type, not all of it,
   because few people move all their online, grocery or appliance spend to one shop. */
(() => {
 const BROAD = { online: .3, grocery: .3, electronics: .3 };
 CARDS.forEach((c => Object.entries(c.r || {}).forEach((([cat, L]) => {
  (L || []).forEach((r => {
   if (!r.m || r.mo || null != r.sh || r.opt) return;
   const sh = BROAD[cat] || (r.pt && !r.m.includes(cat) ? .3 : 0);
   sh && (r.sh = sh, r.via = r.via + " (assumes about " + Math.round(100 * sh) + "% of this spend is at that shop)");
  }));
 }))));
})();

XFER.hdfcBB = {
 label: "HDFC Biz Black",
 cards: [ "bizblack" ],
 how: "NetBanking, Redeem, Airmiles",
 time: "2–3 days",
 cap: "Not published; KrisFlyer is the only partner reported for Biz Black, so check your SmartBuy account",
 expiry: "3 years from earning",
 partners: [ { p: "Singapore KrisFlyer", al: "Star Alliance", a: 1, b: 1, v: "best", note: "Reported route; confirm in your account before relying on it." } ]
};
XFER.hdfcRG = {
 label: "HDFC Regalia Gold and BizPower",
 cards: [ "regalia", "bizpower" ],
 how: "SmartBuy, then Miles Transfer",
 time: "2–3 days",
 cap: "Not published",
 expiry: "2 years from earning",
 partners: [ { p: "ALL Accor", al: "Hotel", a: 2, b: 1, v: "best", note: "Fixed €40 per 2,000 Accor points. Regalia Gold is in Accor's HDFC terms; BizPower's route is reported, so check your account. Airline ratios: 2:1 for KrisFlyer, Flying Blue, Finnair, Turkish, Avianca, Vietnam, SpiceJet and AirAsia; 3:1 for the rest." }, { p: "Air India Maharaja Club", al: "Star Alliance", a: 3, b: 1, v: "ok", note: "Regalia Gold only, as Air India's HDFC partner page lists (3 HDFC points to 1 Maharaja point)." }, { p: "Singapore KrisFlyer", al: "Star Alliance", a: 2, b: 1, v: "good", note: "Regalia Gold ratio as listed by HDFC transfer guides (HDFC shows it in SmartBuy after login); confirm before moving." }, { p: "Air France-KLM Flying Blue", al: "SkyTeam", a: 2, b: 1, v: "good" }, { p: "Finnair Plus (Avios)", al: "oneworld", a: 2, b: 1, v: "ok" }, { p: "Turkish Miles&Smiles", al: "Star Alliance", a: 2, b: 1, v: "ok" }, { p: "Avianca LifeMiles", al: "Star Alliance", a: 2, b: 1, v: "ok" }, { p: "Vietnam Lotusmiles", al: "SkyTeam", a: 2, b: 1, v: "ok" }, { p: "SpiceJet SpiceClub", al: "Low-cost", a: 2, b: 1, v: "skip" }, { p: "AirAsia", al: "Low-cost", a: 2, b: 1, v: "skip" }, { p: "Club ITC", al: "Hotel", a: 2, b: 1, v: "ok" }, { p: "IHG One Rewards", al: "Hotel", a: 2, b: 1, v: "ok" }, { p: "Wyndham Rewards", al: "Hotel", a: 2, b: 1, v: "ok" }, { p: "Radisson Rewards", al: "Hotel", a: 2, b: 1, v: "ok" }, { p: "Air Canada Aeroplan", al: "Star Alliance", a: 3, b: 1, v: "ok" }, { p: "British Airways Club (Avios)", al: "oneworld", a: 3, b: 1, v: "skip" }, { p: "Qatar Privilege Club (Avios)", al: "oneworld", a: 3, b: 1, v: "skip" }, { p: "Cathay Asia Miles", al: "oneworld", a: 3, b: 1, v: "skip" }, { p: "Etihad Guest", al: "Independent", a: 3, b: 1, v: "skip" }, { p: "Thai Royal Orchid Plus", al: "Star Alliance", a: 3, b: 1, v: "skip" }, { p: "United MileagePlus", al: "Star Alliance", a: 3, b: 1, v: "skip", note: "One social post lists United at 2:1; published transfer tables show 3:1. Check SmartBuy." }, { p: "Marriott Bonvoy", al: "Hotel", a: 3, b: 1, v: "skip" } ]
};
XFER.axisBP = Object.assign({}, XFER.axisRP, {
 label: "Axis Burgundy Private",
 cards: [ "burgprivate" ],
 cap: "Group A 3 lakh points a year; resets 1 January.",
 partners: axisPartners(5, 4, { red: [ 5, 4 ] })
});
XFER.axisPR = {
 label: "Axis Primus",
 cards: [ "primus" ],
 how: "Travel EDGE, Points transfer, or through your relationship manager. ₹199 + GST per transfer",
 time: "About 1 day",
 cap: "Not published; confirm the yearly limit with your relationship manager",
 expiry: "3 years from earning",
 partners: [ { p: "ALL Accor", al: "Hotel", a: 1, b: 5, v: "best", note: "Accor's Axis partner page lists 1 Primus Mile = 5 ALL points; €40 per 2,000 ALL points. Airline partners are given by your relationship manager." } ]
};
XFER.amexPT = Object.assign({}, XFER.amex, { label: "Amex Platinum Travel", cards: [ "amexpt" ], cap: "No published cap. From 15 Nov 2026 points stay on this card (Credit Card)" });
XFER.amexMRCC = Object.assign({}, XFER.amex, { label: "Amex MRCC", cards: [ "amexmrcc" ], cap: "No published cap. From 15 Nov 2026 points stay on this card (Credit Card)" });
XFER.amexPR = Object.assign({}, XFER.amex, { label: "Amex Platinum Reserve", cards: [ "amexpr" ], cap: "No published cap. From 15 Nov 2026 points stay on this card (Credit Card)" });
XFER.amexPC = Object.assign({}, XFER.amex, { label: "Amex Platinum Charge", cards: [ "amexplat" ] });

const SWEET = [ {
 t: "Colombo in business",
 k: "cmb",
 prog: "qatar",
 pts: 12500,
 how: "SriLankan nonstop from Bengaluru, Chennai, Kochi, Trivandrum, Madurai or Trichy",
 note: "Economy is 6,000 Avios. Qatar's partner chart, by distance."
}, {
 t: "Singapore in economy",
 prog: "krisflyer",
 pts: 19e3,
 eco: 1,
 how: "Singapore Airlines Saver",
 note: "A return for two is 76,000 miles."
}, {
 t: "Abu Dhabi nonstop in business",
 prog: "flyingblue",
 pts: 2e4,
 how: "Etihad from Delhi, booked with Flying Blue miles",
 note: "Reported price; check it live before moving points."
}, {
 t: "Hanoi nonstop in business",
 prog: "flyingblue",
 pts: 22500,
 how: "Vietnam Airlines from Delhi, booked with Flying Blue miles",
 note: "Reported price; check it live before moving points."
}, {
 t: "Hong Kong in business",
 k: "hkg",
 prog: "qatar",
 pts: 38750,
 how: "Cathay Pacific nonstop from Delhi",
 note: "Kuala Lumpur on Malaysia Airlines costs the same. Qatar's partner chart."
}, {
 t: "Singapore in business",
 prog: "krisflyer",
 pts: 45e3,
 how: "Singapore Airlines Saver",
 note: "Low taxes. Two people one-way: 90,000 miles."
}, {
 t: "Bali in business",
 prog: "krisflyer",
 pts: 47500,
 how: "Via Singapore on one award; the connection costs nothing extra",
 note: "Book a return Saver and you can stop in Singapore for up to 30 days at no extra miles."
}, {
 t: "Europe in Qsuite",
 prog: "qatar",
 pts: 55e3,
 how: "Qatar Airways via Doha",
 note: "The low price is scarce; 75,000 or more is usual. Qsuite is on wide-body flights only."
}, {
 t: "Helsinki nonstop in business",
 prog: "qatar",
 pts: 55e3,
 how: "Finnair from Delhi, booked in Finnair Plus",
 note: "Move Avios to Finnair Plus first (HDFC points go there 1:1). About €60 surcharge plus taxes. Economy on this flight is 20,750 Avios on Qatar's partner chart."
}, {
 t: "Singapore Airlines Suites",
 prog: "krisflyer",
 pts: 61500,
 how: "First class to Singapore on the A380, on Delhi and Mumbai flights when scheduled"
}, {
 t: "Europe on Air France or KLM in business",
 prog: "flyingblue",
 pts: 85e3,
 how: "Flying Blue, priced by demand",
 note: "Promo Rewards on the 1st of each month have cut India routes by 25%, to about 63,750."
}, {
 t: "Short United flights inside the US",
 prog: "airindia",
 pts: 3500,
 how: "Nonstop flights under 600 miles, such as San Francisco to Los Angeles, booked with Maharaja points",
 note: "600 to 1,000 miles costs 5,500. Economy; taxes extra."
}, {
 t: "South-east Asia in economy",
 prog: "airindia",
 pts: 12e3,
 how: "Air India to Singapore, Bangkok, Phuket, Kuala Lumpur or Bali",
 note: "Business is 50,000."
}, {
 t: "Colombo in business",
 k: "cmb",
 prog: "qantas",
 pts: 21e3,
 how: "SriLankan nonstop from Bengaluru or Chennai, booked with Qantas points",
 note: "Economy is 11,500. Qantas partner chart, flights under 600 miles."
}, {
 t: "Hong Kong in business",
 k: "hkg",
 prog: "asiamiles",
 pts: 33e3,
 how: "Cathay Pacific nonstop from Delhi, booked with Asia Miles",
 note: "Economy is 13,000."
}, {
 t: "Delhi to Mumbai in business",
 prog: "aeroplan",
 pts: 12500,
 how: "Air India within India, under 1,000 miles, booked with Aeroplan",
 note: "Economy is 7,500. Air India's own programme asks about 20,000 for the same business seat. Air Canada adds a CA$39 partner booking fee."
}, {
 t: "Dubai in business",
 k: "dxb",
 prog: "aeroplan",
 pts: 22500,
 how: "Air India nonstop from Delhi or Mumbai (one stop from Bengaluru), booked with Aeroplan",
 note: "Economy is 15,000. Emirates Skywards asks 36,000 for business but adds about ₹33,000 in charges."
}, {
 t: "New York in business on Air India",
 prog: "aeroplan",
 pts: 9e4,
 how: "Air India nonstop from Delhi, booked with Aeroplan",
 note: "Economy is 60,000 here; Air India's own programme is cheaper for economy at 40,000."
}, {
 t: "Europe in business on Star Alliance",
 prog: "aeroplan",
 pts: 4e4,
 how: "Lufthansa, Swiss, Turkish, LOT or Air India nonstop from Delhi to Frankfurt, Zurich or Istanbul",
 note: "No fuel surcharges; CA$39 booking fee. Economy is 30,000. Aeroplan chart since June 2026, flights of 2,001 to 4,000 miles."
}, {
 t: "Tokyo in business",
 prog: "jal",
 pts: 4e4,
 how: "Japan Airlines from Delhi or Bengaluru",
 note: "Fuel surcharge from about US$238 plus taxes. Premium economy 25,000, economy 17,500. JAL awards are only for you and family."
}, {
 t: "New York or San Francisco in economy",
 prog: "airindia",
 pts: 4e4,
 how: "Air India nonstop from Delhi or Mumbai",
 note: "A return is 80,000."
}, {
 t: "Dubai or Doha in business",
 k: "dxb",
 prog: "milesmore",
 pts: 3e4,
 how: "Air India from India, booked with Miles & More",
 note: "Economy is 17,500. Miles & More prices Star Alliance flights by region, so Colombo, Kathmandu or Malé cost the same. Taxes extra."
}, {
 t: "Tokyo, Singapore or Bangkok in business",
 prog: "milesmore",
 pts: 37500,
 how: "Air India from India, booked with Miles & More",
 note: "Economy is 21,000. One price for South-east Asia, Japan, Korea and Hong Kong. On Axis cards Miles & More is in Group B, so it leaves the smaller Group A limit alone."
}, {
 t: "Europe in economy on Air India",
 prog: "milesmore",
 pts: 25e3,
 eco: 1,
 how: "Air India nonstop to London, Paris, Frankfurt and more, booked with Miles & More",
 note: "Business is 62,500. Trips only on Lufthansa, Swiss or Austrian are priced day by day instead."
}, {
 t: "Sydney or Melbourne in business",
 prog: "milesmore",
 pts: 71e3,
 how: "Air India nonstop from Delhi, booked with Miles & More",
 note: "Economy is 40,000."
}, {
 t: "Bali and Singapore, return in economy",
 prog: "krisflyer",
 pts: 4e4,
 eco: 1,
 ret: 1,
 how: "Singapore Airlines Saver return to Bali, with a free stop in Singapore of up to 30 days",
 note: "A Delhi–Singapore return alone is 38,000. Business is 95,000. One-way Saver awards get no stopover."
}, {
 t: "Australia or New Zealand and Singapore, return in economy",
 prog: "krisflyer",
 pts: 84e3,
 eco: 1,
 ret: 1,
 how: "Saver return to Sydney, Melbourne or Auckland with a free Singapore stopover",
 note: "Business is 2,00,000. Booked as two separate trips, economy would be 96,000."
}, {
 t: "Perth and Singapore, return in business",
 prog: "krisflyer",
 pts: 15e4,
 ret: 1,
 how: "Saver return with a free Singapore stopover of up to 30 days",
 note: "Economy is 64,000. Perth and Darwin cost less than the rest of Australia."
}, {
 t: "Europe and back in business",
 prog: "jal",
 pts: 8e4,
 ret: 1,
 how: "Two oneworld airlines, up to 8,000 miles in all: Delhi to Helsinki via Doha on Qatar, back nonstop on Finnair",
 note: "JAL's oneworld chart prices the whole trip by distance. Economy is 40,000."
} ], SWEET_P = {
 qatar: "Qatar Privilege Club (Avios)",
 krisflyer: "Singapore KrisFlyer",
 flyingblue: "Air France-KLM Flying Blue",
 airindia: "Air India Maharaja Club",
 jal: "JAL Mileage Bank",
 asiamiles: "Cathay Asia Miles",
 aeroplan: "Air Canada Aeroplan",
 qantas: "Qantas Frequent Flyer",
 milesmore: "Lufthansa Miles & More"
}, SWEET_U = {
 aeroplan: [ "Air Canada Aeroplan", "points" ],
 qantas: [ "Qantas Frequent Flyer", "points" ],
 milesmore: [ "Lufthansa Miles & More", "miles" ]
}, MONTHLY = [ {
 pool: "SB",
 t: "Use this month's SmartBuy bonus",
 d: "Bonus points and voucher limits reset on the 1st"
}, {
 cards: [ "epm", "timesblack" ],
 t: "Use this month's iShop voucher limits",
 d: "They reset on the 1st"
}, {
 cards: [ "premier", "travelone" ],
 t: "Use this month's Travel with Points bonus",
 d: "Up to 18,000 bonus points a month on each card; listed to 31 Dec 2026"
}, {
 cards: [ "tataneu" ],
 t: "Claim your NeuCoins in the Tata Neu app",
 d: "NeuCard, Claim NeuCoins, about 7 working days after the statement; unclaimed coins expire after 12 months"
} ];
REDEEM.amexPR = REDEEM.amexMRCC;
const NETPERKS = [{"net": "Visa", "cat": "abroad", "tiers": ["vany"], "t": "Visa Power Travel", "d": "0.5% back on in-person spends and cash withdrawals abroad, plus an extra 10% when you tap to pay with Google Pay or Samsung Pay (Apple Pay, CRED and PhonePe from 9 Nov 2026). Paid as Amazon or Air India gift cards in ₹1,000 blocks, up to ₹50,000 a card. It comes on top of your card's own rewards, but your bank's forex markup still applies.", "how": "Register each card at visapowertravel.com before you travel: spends count only from the Monday of the week you register. Up to 5 cards a person. Online spends don't count.", "till": "31 Jan 2027", "src": "https://www.visapowertravel.com/", "who": "Any India-issued Visa credit, debit or prepaid card"}, {"net": "Visa", "cat": "esim", "tiers": ["vany"], "t": "GigSky: free eSIM data abroad", "d": "Infinite: 25 GB for a year, plus a year of Travel Essentials (messaging, email, maps, ride apps and translation); Infinite Privilege gets 50 GB and Infinite Private 100 GB. Signature: 3 GB for 15 days. Platinum: 1 GB for 15 days. Gold and Classic: 1 GB for 7 days. After that, 30% off GigSky plans (20% on Gold and Classic). Data only, no local number, in 175+ destinations.", "how": "Download the GigSky app and enter your Visa card number to unlock the plan. One plan per card each calendar year.", "till": "30 Nov 2029", "src": "https://www.visa.co.in/en_in/visa-offers-and-perks/gigsky/181738", "who": "Visa cards, from Classic to Infinite Private"}, {"net": "Visa", "cat": "esim", "tiers": ["vinf", "vsig", "vplat"], "t": "Travelgoogoo: a year of free messaging abroad", "d": "Unlimited WhatsApp, iMessage, Telegram and other chat apps for a year, with app voice calls and photos, in 120+ countries. Data on top: Infinite 2 GB global plus 2 GB Asia Pacific; Signature 1 GB global plus 1 GB Asia Pacific; Platinum 1 GB global. 20% off data top-ups. No local number, normal calls or SMS.", "how": "Redeem at travelgoogoo.com/en/visa with your Visa card. One plan per card number and per mobile number each year.", "till": "30 Nov 2027", "src": "https://www.travelgoogoo.com/en/visa", "who": "Visa Platinum, Signature and Infinite cards issued in Asia Pacific, India included"}, {"net": "Visa", "cat": "esim", "tiers": ["vany"], "t": "Free SIM or eSIM with a Visa forex card", "d": "6 GB, or 4 GB plus 60 minutes of calls, for 30 days in much of Asia, Europe, Australia and New Zealand. In the USA, 6 GB or 7 days of unlimited data and calls; in parts of the Middle East, 5 GB or 1 GB plus 15 minutes. Not for use in India.", "how": "Log in at visaforex.poshvine.com with the forex card, copy the code and finish KYC on the SIM vendor's site. The eSIM is free; a physical SIM costs ₹100 to deliver. Once per card, while stocks last.", "till": "31 Mar 2027", "src": "https://images.poshvine.com/Visa_Forex_SimCard_Offer_TC_14.05.26_FInal", "who": "Visa forex prepaid cards issued in India (not credit or debit cards)"}, {"net": "Visa", "cat": "airport", "tiers": ["vinf"], "t": "Free meet-and-assist", "d": "One free international meet-and-assist a year at participating Indian airports, if you've spent $1,000 in person abroad in the last 12 months. Visa Infinite Privilege and Private cards get 2 a year with no spend condition. Others on your booking get 10% off.", "how": "Book at visameetandgreet.com.", "src": "https://www.visameetandgreet.com/terms-and-conditions", "who": "Visa Infinite credit cards"}, {"net": "Visa", "cat": "hotels", "tiers": ["vinf"], "t": "ITC: third night free", "rg": ["in"], "d": "At about 40 ITC, Welcomhotel and Storii hotels: stay three nights and pay for two, or stay two and get 50% off the second. Room rate only, on the second room category and up; weekdays only at ITC Grand Bharat and ITC Grand Goa; blackout dates apply.", "how": "Book through Visa's ITC page and pay at checkout with the same Visa Infinite card, or the full rate is charged.", "till": "30 Sep 2027", "src": "https://visaitcoffer.poshvine.com/", "who": "Visa Infinite credit cards"}, {"net": "Visa", "cat": "hotels", "tiers": ["vinf", "vsig"], "t": "Visa Luxury Hotel Collection", "d": "Breakfast for two each day, a $25 food or drink credit per stay, a room upgrade when available, VIP status and late checkout at participating luxury hotels worldwide. Some hotels add an eighth benefit for Visa Infinite.", "how": "Book on the Visa Luxury Hotel Collection site and pay with the card. Check your card is accepted at the booking step.", "src": "https://www.visaluxuryhotelcollection.com/", "who": "Visa Signature and Infinite cards", "conf": "Medium"}, {"net": "Visa", "cat": "hotels", "tiers": ["vany"], "t": "IHG: 20% off in Asia Pacific", "rg": ["sg", "th", "vn", "kr", "id", "my", "ph", "mv", "la", "jp", "au", "nz", "cn", "hk", "tw", "mo", "np", "bd", "fj"], "d": "At least 20% off the Best Flexible Rate at participating IHG hotels in South-east and East Asia, Australia, New Zealand, the Maldives, Nepal, India and Bangladesh, when you pay with a Visa card. Book at least 7 days ahead; the stay must include a Thursday to Sunday night.", "how": "Join IHG One Rewards (free), then book through the link on Visa's offer page.", "till": "31 Dec 2026", "src": "https://www.visa.co.in/en_in/visa-offers-and-perks/ihg-hotels-resorts/150837", "who": "Visa cards"}, {"net": "Visa", "cat": "abroad", "tiers": ["vany"], "t": "Qatar Airways: up to 10% off", "d": "Up to 10% off Qatar Airways flights paid with a Visa card.", "how": "Use code APVISA26 on qatarairways.com.", "src": "https://www.visa.co.in/en_in/visa-offers-and-perks/qatar-airways/153707", "who": "Visa cards"}, {"net": "Visa", "cat": "dining", "tiers": ["vany"], "t": "District: ₹250 off dining", "d": "Flat ₹250 off your first District dining booking of ₹1,000 or more.", "how": "Use code VISANEWDINE in the District app. Once per new District dining user.", "till": "25 Jun 2027", "src": "https://www.visa.co.in/en_in/visa-offers-and-perks/district/178836", "who": "Any India-issued Visa card"}, {"net": "Visa", "cat": "member", "tiers": ["vplat", "vsig", "vinf"], "t": "Welcome vouchers for a new card", "d": "Activate a new Visa credit card with one transaction of ₹300 or more and get vouchers: ₹250 for Platinum, ₹300 for Rewards, ₹500 for Signature and ₹750 for Infinite, from Amazon Pay, Swiggy or Zomato.", "how": "Claim on Visa's welcome offer page after the first transaction.", "src": "https://www.visa.co.in/pay-with-visa/welcome-offer.html", "who": "New Visa credit cards"}, {"net": "Visa", "cat": "member", "tiers": ["vsig"], "t": "A year of Times Prime", "d": "A complimentary one-year Times Prime membership, with streaming subscriptions and partner offers.", "how": "Claim through Times Prime's Visa offer page with your Visa Signature card.", "till": "31 Mar 2027", "src": "https://www.visa.co.in/en_in/visa-offers-and-perks/times-prime/168642", "who": "Visa Signature cards"}, {"net": "Mastercard", "cat": "airport", "tiers": ["many"], "t": "Mastercard India Lounge Program", "d": "Free entry to participating airport lounges in India for cards your bank has enrolled. A ₹25 hold is placed to check the card and isn't charged.", "how": "Ask your bank whether your card is enrolled, then show the card at the lounge.", "src": "https://specials.priceless.com/en-in/offers/Mastercard_India_Lounge_Program?Oid=201902180040", "who": "Mastercard cards your bank has enrolled"}, {"net": "Mastercard", "cat": "hotels", "tiers": ["mwe"], "t": "Taj Epicure membership", "d": "Taj's Epicure Re-imagined membership, with discounts on Taj dining and room rates at participating hotels.", "how": "Claim through Mastercard's priceless specials site; your bank decides eligibility.", "src": "https://specials.priceless.com/en-ap/benefitsDetail/Epicure_Re-imagined_Membership?Oid=202003240001", "who": "World Elite Mastercard, if your bank takes part"}, {"net": "Mastercard", "cat": "dining", "tiers": ["many"], "t": "Club ITC Culinaire", "d": "ITC's dining membership at ITC hotel restaurants.", "how": "Listed on Mastercard's India benefits page; your bank decides eligibility.", "src": "https://specials.priceless.com/en-in/benefits", "who": "Selected Mastercard cards", "conf": "Medium"}, {"net": "Mastercard", "cat": "help", "tiers": ["mw", "mwe"], "t": "Mastercard Concierge", "d": "Travel and lifestyle specialists who help with bookings and requests, available in India.", "how": "Through priceless specials, or the number on your bank's card page.", "src": "https://specials.priceless.com/en-in/benefits", "who": "World and World Elite Mastercard"}, {"net": "Mastercard", "cat": "dining", "tiers": ["many"], "t": "priceless specials India", "d": "Mastercard's offer catalogue for India: hundreds of current deals across travel, restaurants, shopping and wellness.", "how": "Browse by category; offers show which card types qualify.", "src": "https://specials.priceless.com/en-in/homePage", "who": "Mastercard cards"}, {"net": "Mastercard", "cat": "esim", "tiers": ["mwe", "mw"], "t": "Flexiroam: free eSIM data", "d": "In most countries' versions of this offer, World Elite cards get 3 GB for 15 days and World cards 1 GB, plus 15% off later Flexiroam plans. Mastercard lists Flexiroam on its India benefits page, but what an Indian card gets depends on your bank.", "how": "Download the Flexiroam app, tap the Mastercard offer and enter your card number to see what you get.", "src": "https://specials.priceless.com/en-in/benefits", "who": "World and World Elite Mastercard, if your bank takes part", "conf": "Low"}];

// Free eSIM data tied to card networks, for the trip guide (checked 13 Dec 2026 on Visa's, Travelgoogoo's and the Visa forex SIM terms).
// get: what each network tier receives (vany = any other Visa tier). out: guide countries the offer does not list. reg: forex SIM plans by guide country.
const ESIM = [
 { id: "gs", n: "GigSky", net: "Visa", get: { vinf: "25 GB for a year, plus a year of Travel Essentials (Infinite Privilege 50 GB, Infinite Private 100 GB)", vsig: "3 GB for 15 days", vplat: "1 GB for 15 days", vany: "1 GB for 7 days (Gold and Classic)" }, more: "Then 30% off GigSky plans. Data only, no local number. Covers 175+ destinations: check this country in the app before you rely on it.", how: "GigSky app: enter your Visa card number to unlock the plan. One plan per card each calendar year.", till: "30 Nov 2029", src: "https://www.visa.co.in/en_in/visa-offers-and-perks/gigsky/181738" },
 { id: "tgg", n: "Travelgoogoo", net: "Visa", out: [ "sa", "jo" ], get: { vinf: "unlimited messaging for a year, plus 2 GB global and 2 GB Asia Pacific data", vsig: "unlimited messaging for a year, plus 1 GB global and 1 GB Asia Pacific data", vplat: "unlimited messaging for a year, plus 1 GB global data" }, apac: [ "sea", "ea", "sa", "oc" ], more: "Messaging covers WhatsApp, iMessage, Telegram and similar apps, including app voice calls and photos. No local number, normal calls or SMS. 20% off data top-ups.", how: "travelgoogoo.com/en/visa with your Visa card. One plan per card number and per mobile number each year.", till: "30 Nov 2027", src: "https://www.travelgoogoo.com/en/visa" },
 { id: "vfx", n: "Visa forex card SIM", net: "Visa", forex: 1, reg: {}, how: "visaforex.poshvine.com with your forex card, then KYC on the SIM vendor's site. The eSIM is free; a physical SIM costs ₹100 to deliver. Once per card, while stocks last. Not for use in India.", till: "31 Mar 2027", src: "https://images.poshvine.com/Visa_Forex_SimCard_Offer_TC_14.05.26_FInal" },
 { id: "fr", n: "Flexiroam", net: "Mastercard", get: { mwe: "3 GB for 15 days in most countries' versions of the offer", mw: "1 GB in most countries' versions of the offer" }, more: "What an Indian card gets depends on your bank; the Flexiroam app shows it once you enter the card.", how: "Flexiroam app: tap the Mastercard offer and enter your card number.", src: "https://specials.priceless.com/en-in/benefits", conf: "Low" }
];
[ [ [ "id", "my", "sg", "kr", "lk", "tw", "th", "vn" ], "6 GB, or 4 GB plus 60 minutes of calls, for 30 days" ], [ [ "jp", "ph" ], "6 GB for 30 days" ],
  [ [ "at", "cz", "fi", "fr", "de", "gr", "hu", "is", "it", "nl", "no", "pt", "es", "gb", "hr" ], "6 GB, or 4 GB plus 60 minutes of calls, for 30 days" ], [ [ "ch" ], "6 GB for 30 days" ],
  [ [ "au", "nz" ], "6 GB, or 4 GB plus 60 minutes of calls, for 30 days" ], [ [ "us" ], "6 GB for 30 days, or 7 days of unlimited data and calls" ], [ [ "ca", "mx" ], "6 GB for 30 days, or 1 GB plus unlimited calls for 7 days" ],
  [ [ "om", "qa" ], "5 GB, or 1 GB plus 15 minutes of calls, for 30 days" ], [ [ "ae", "sa", "kz", "az" ], "5 GB for 30 days" ] ].forEach((([ids, t]) => ids.forEach((i => ESIM[2].reg[i] = t))));

const AW_SRC = {
 airindia: "https://www.airindia.com/content/dam/air-india/newsroom/press-releases/pdf/Press-Release-Maharaja-Club-Changes-01Apr26.pdf",
 qatar: "https://www.qatarairways.com/en/Privilege-Club/qcalculator.html",
 virgin: "https://www.virginatlantic.com/en-US/flying-club/airline-partners/korean-air",
 asiamiles: "https://flights.cathaypacific.com/en_SG/redeem-flights/flight-award-chart.html",
 turkish: "https://www.turkishairlines.com/en-us/miles-and-smiles/redeem-miles/redeem-miles-on-flights/turkish-airlines-award-tickets/",
 aeroplan: "https://www.aircanada.com",
 flyingblue: "https://www.flyingblue.com/en/spend/flights/rewards",
 etihad: "https://www.etihad.com/en-us/etihadguest/miles-calculator",
 amexbuy: "https://www.americanexpress.com/en-in/benefits/rewards/membership-rewards/",
 wyndham: "https://www.wyndhamhotels.com/wyndham-rewards/redeem/reward-tier-updates",
 hilton: "https://www.hilton.com/en/hilton-honors/points-explorer/",
 ihg: "https://www.ihg.com/onerewards/content/us/en/reward-nights-pointsandcash",
 marriott: "https://www.marriott.com",
 accor: "https://all.accor.com",
 eva: "https://www.evaair.com/en-in/infinity-mileageLands/mileage-award-program/mileage-redemption/award-ticket/eva-uni-air/"
}, AW_PROG = {
 airindia: [ "Air India Maharaja Club", "points", [ "Air India Maharaja Club" ] ],
 krisflyer: [ "Singapore KrisFlyer", "miles", [ "Singapore KrisFlyer" ] ],
 qatar: [ "Qatar Privilege Club", "Avios", [ "Qatar Privilege Club (Avios)", "British Airways Club (Avios)" ] ],
 avios: [ "Qatar Privilege Club or British Airways Club", "Avios", [ "Qatar Privilege Club (Avios)", "British Airways Club (Avios)" ] ],
 virgin: [ "Virgin Atlantic Flying Club", "points", [ "Virgin Atlantic Flying Club" ] ],
 asiamiles: [ "Cathay Asia Miles", "miles", [ "Cathay Asia Miles" ] ],
 turkish: [ "Turkish Miles&Smiles", "miles", [ "Turkish Miles&Smiles" ] ],
 aeroplan: [ "Air Canada Aeroplan", "points", [ "Air Canada Aeroplan" ] ],
 flyingblue: [ "Air France-KLM Flying Blue", "miles", [ "Air France-KLM Flying Blue" ] ],
 eva: [ "EVA Air Infinity MileageLands", "miles", [ "EVA Air Infinity MileageLands" ] ]
}, AW_NATIVE = {
 kfMiles: [ "krisflyer" ],
 avios: [ "qatar", "avios" ]
}, AW_DEST = [ [ "DXB", "Dubai", "me", "mid" ], [ "AUH", "Abu Dhabi", "me", "mid" ], [ "DOH", "Doha", "me", "mid" ], [ "MCT", "Muscat", "me", "low" ], [ "MLE", "Maldives (Malé)", "sa", "high" ], [ "CMB", "Colombo", "sa", "low" ], [ "KTM", "Kathmandu", "sa", "low" ], [ "SIN", "Singapore", "sea", "high" ], [ "BKK", "Bangkok", "sea", "low" ], [ "HKT", "Phuket", "sea", "low" ], [ "KUL", "Kuala Lumpur", "sea", "low" ], [ "DPS", "Bali", "sea", "low" ], [ "SGN", "Ho Chi Minh City", "sea", "low" ], [ "HAN", "Hanoi", "sea", "low" ], [ "HKG", "Hong Kong", "ea", "high" ], [ "HND", "Tokyo", "ea", "high" ], [ "ICN", "Seoul", "ea", "mid" ], [ "TPE", "Taipei", "ea", "mid" ], [ "LHR", "London", "eu", "high" ], [ "CDG", "Paris", "eu", "high" ], [ "FRA", "Frankfurt", "eu", "mid" ], [ "AMS", "Amsterdam", "eu", "high" ], [ "ZRH", "Zurich", "eu", "high" ], [ "VIE", "Vienna", "eu", "mid" ], [ "FCO", "Rome", "eu", "mid" ], [ "MXP", "Milan", "eu", "mid" ], [ "MAD", "Madrid", "eu", "mid" ], [ "BCN", "Barcelona", "eu", "mid" ], [ "ATH", "Athens", "eu", "mid" ], [ "HEL", "Helsinki", "eu", "mid" ], [ "CPH", "Copenhagen", "eu", "high" ], [ "IST", "Istanbul", "eu", "low" ], [ "NBO", "Nairobi", "af", "mid" ], [ "JNB", "Johannesburg", "saf", "mid" ], [ "MRU", "Mauritius", "saf", "mid" ], [ "SEZ", "Seychelles", "af", "high" ], [ "JFK", "New York", "na", "high" ], [ "EWR", "Newark", "na", "high" ], [ "SFO", "San Francisco", "na", "high" ], [ "ORD", "Chicago", "na", "mid" ], [ "IAD", "Washington", "na", "mid" ], [ "LAX", "Los Angeles", "na", "high" ], [ "SEA", "Seattle", "na", "mid" ], [ "YYZ", "Toronto", "na", "mid" ], [ "YVR", "Vancouver", "na", "mid" ], [ "SYD", "Sydney", "oc", "high" ], [ "MEL", "Melbourne", "oc", "mid" ], [ "PER", "Perth", "oc", "mid" ], [ "AKL", "Auckland", "oc", "mid" ], [ "GOI", "Goa", "in", "mid" ], [ "SXR", "Srinagar", "in", "low" ], [ "IXZ", "Port Blair", "in", "low" ], [ "COK", "Kochi", "in", "low" ], [ "JAI", "Jaipur", "in", "low" ], [ "DEL", "Delhi", "in", "mid" ], [ "BOM", "Mumbai", "in", "mid" ], [ "BLR", "Bengaluru", "in", "mid" ] ], AW_FROM = [ [ "DEL", "Delhi" ], [ "BOM", "Mumbai" ], [ "BLR", "Bengaluru" ], [ "MAA", "Chennai" ], [ "HYD", "Hyderabad" ], [ "CCU", "Kolkata" ], [ "COK", "Kochi" ], [ "AMD", "Ahmedabad" ], [ "PNQ", "Pune" ], [ "GOI", "Goa" ] ], AW_REGION = {
 in: "India",
 sa: "South Asia",
 me: "Gulf and Middle East",
 sea: "South-east Asia",
 ea: "East Asia",
 eu: "Europe",
 af: "Africa",
 saf: "Africa",
 na: "North America",
 oc: "Australia and New Zealand"
}, AW_REP = [ "DXB", "DOH", "MLE", "SIN", "BKK", "DPS", "HKG", "HND", "ICN", "IST", "LHR", "CDG", "FRA", "JFK", "SFO", "SYD", "MRU", "GOI" ], AW_CH = {
 qrOwn: [ [ 2e3, 13e3, 26e3 ], [ 4e3, 2e4, 42500 ], [ 6e3, 27500, 55e3 ], [ 8e3, 35e3, 7e4 ], [ 1e4, 4e4, 8e4 ], [ 99999, 47500, 95e3 ] ],
 cxOwn: [ [ 750, 7e3, 16e3 ], [ 2750, 9e3, 27e3 ], [ 5e3, 2e4, 6e4 ], [ 7500, 27e3, 91e3 ], [ 99999, 38e3, 119e3 ] ],
 vsKE: [ [ 500, 5500, 14500 ], [ 1e3, 7e3, 15500 ], [ 1500, 1e4, 21500 ], [ 2250, 11500, 35500 ], [ 3e3, 15e3, 4e4 ], [ 4e3, 20500, 6e4 ], [ 5e3, 25500, 75e3 ], [ 6e3, 31500, 85e3 ], [ 7e3, 37e3, 1e5 ], [ 12e3, 5e4, 14e4 ] ],
 acAtl: [ [ 1e3, 7500, 12500 ], [ 2e3, 15e3, 22500 ], [ 4e3, 3e4, 4e4 ], [ 6e3, 42500, 7e4 ], [ 99999, 5e4, 95e3 ] ],
 acPac: [ [ 2500, 25e3, 47500 ], [ 5e3, 4e4, 75e3 ], [ 7e3, 6e4, 92500 ], [ 99999, 75e3, 13e4 ] ],
 tkOwn: [ 25e3, 5e4, 2e4, 35e3 ],
 evaAsia: [ 17500, 25e3 ],
 tkPart: {
  me: [ 38e3, 63e3 ],
  eu: [ 35e3, 6e4 ],
  eu1: [ 3e4, 55e3 ],
  ea: [ 55e3, 1e5 ],
  sea: [ 55e3, 1e5 ],
  na: [ 6e4, 1e5 ],
  oc: [ 8e4, 175e3 ],
  af: [ 45e3, 95e3 ],
  saf: [ 55e3, 11e4 ],
  sa: [ 25e3, 35e3 ]
 },
 fbEu: [ 3e4, 85e3 ]
}, AW_TAX = {
 airindia: [ [ 1500, 6e3 ], [ 2500, 9e3 ], "Low", "Airport and government charges. On its own awards Air India's cash part is usually small." ],
 krisflyer: [ [ 3e3, 8e3 ], [ 4e3, 12e3 ], "Low", "Taxes plus a small carrier charge." ],
 qatar: [ [ 3e3, 9e3 ], [ 6e3, 24e3 ], "Medium", "Taxes plus Qatar's carrier charge. Delhi–Doha starts near ₹2,500; Delhi–Paris in business was ₹23,804 in Oct 2026." ],
 BA: [ [ 2e4, 3e4 ], [ 45e3, 75e3 ], "Low", "British Airways adds a large surcharge on its own flights. Qatar via Doha usually costs far less in cash." ],
 JL: [ [ 15e3, 22e3 ], [ 2e4, 3e4 ], "Medium", "JAL's fuel surcharge from India starts near US$238." ],
 CX: [ [ 4e3, 9e3 ], [ 6e3, 14e3 ], "Low", "Cathay revises its surcharge every two weeks." ],
 UL: [ [ 2500, 6e3 ], [ 4e3, 9e3 ], "Low", "" ],
 MH: [ [ 2500, 6e3 ], [ 4e3, 9e3 ], "Low", "" ],
 QF: [ [ 6e3, 12e3 ], [ 1e4, 2e4 ], "Low", "" ],
 AY: [ [ 8e3, 15e3 ], [ 15e3, 3e4 ], "Low", "Finnair adds a carrier charge." ],
 virgin: [ [ 2500, 5e3 ], [ 4e3, 9e3 ], "Low", "Korean Air awards carry modest charges." ],
 asiamiles: [ [ 4e3, 9e3 ], [ 6e3, 14e3 ], "Low", "Cathay revises its surcharge every two weeks." ],
 turkish: [ [ 4e3, 1e4 ], [ 6e3, 18e3 ], "Low", "Turkish adds a carrier charge on its own flights." ],
 turkishP: [ [ 2e3, 6e3 ], [ 3e3, 9e3 ], "Low", "Small on Air India flights; much higher on Lufthansa, Swiss or Austrian." ],
 aiDom: [ [ 700, 1500 ], [ 900, 2e3 ], "Low", "Airport and government charges on a domestic flight." ],
 aeroplan: [ [ 4500, 9e3 ], [ 5500, 12e3 ], "Medium", "Includes Aeroplan's partner booking fee of CAD 39 a person; higher on Lufthansa, Swiss or Austrian." ],
 flyingblue: [ [ 12e3, 2e4 ], [ 2e4, 35e3 ], "Low", "Flying Blue passes on Air France and KLM surcharges." ],
 eva: [ [ 4e3, 9e3 ], [ 5e3, 12e3 ], "Low", "Taxes plus EVA's US$33 booking charge per ticket; evaair.com shows the exact total before you transfer." ]
}, AW_ALSO = [ [ "Etihad Guest", "Prices change with demand, so the planner doesn't estimate them. Check its miles calculator before you transfer.", "https://www.etihad.com/en-us/etihadguest/miles-calculator" ], [ "Emirates Skywards", "Prices change with demand and surcharges are high from India. Check on emirates.com.", "https://www.emirates.com" ], [ "United MileagePlus", "No fuel surcharges, but partner prices change with demand. Check on united.com.", "https://www.united.com" ] ], AW_BUY = {
 amex: 1,
 amexPT: 1,
 amexPC: 1,
 amexMRCC: 1,
 amexPR: 1
}, AW_BUYRULE = {
 price: .4,
 step: 1e3,
 max: 1e4,
 src: "https://www.americanexpress.com/en-in/benefits/rewards/membership-rewards/"
}, AW_HOTEL = [ {
 id: "marriott",
 name: "Marriott Bonvoy",
 p: /Marriott/,
 ppn: {
  low: 15e3,
  mid: 25e3,
  high: 45e3
 },
 fifth: !0,
 conf: "Medium",
 note: "Prices change by date. Book five award nights and the fifth is free."
}, {
 id: "accor",
 name: "ALL Accor",
 p: /Accor/,
 eur: {
  low: 70,
  mid: 120,
  high: 220
 },
 conf: "Low",
 note: "Every 2,000 points take €40 off the bill, at any Accor hotel and any date."
}, {
 id: "ihg",
 name: "IHG One Rewards",
 p: /IHG/,
 ppn: {
  low: 15e3,
  mid: 25e3,
  high: 5e4
 },
 conf: "Low",
 note: "Reward nights start at 5,000 points; prices change by date."
}, {
 id: "wyndham",
 name: "Wyndham Rewards",
 p: /Wyndham/,
 ppn: {
  low: 15e3,
  mid: 15e3,
  high: 3e4
 },
 conf: "Medium",
 note: "Fixed prices of 5,000, 15,000, 30,000 or 45,000 points a night since 15 Sep 2026."
}, {
 id: "hilton",
 name: "Hilton Honors",
 p: /Hilton/,
 ppn: {
  low: 3e4,
  mid: 5e4,
  high: 8e4
 },
 conf: "Low",
 note: "Nights start at 5,000 points; Silver members and above get the fifth award night free."
} ];
const AW_FARE = {
 DXB: [ 18171, 80849 ],
 SIN: [ 17407, null ],
 BKK: [ 14217, 70326 ],
 LHR: [ 28156, 98348 ],
 HND: [ 46150, 142188 ],
 ICN: [ 34364, null ],
 HKG: [ 24847, 111287 ],
 JFK: [ 53931, 233573 ],
 SYD: [ 49411, 194302 ],
 CDG: [ 33532, 115892 ],
 MLE: [ 8966, null ],
 DPS: [ 23969, null ],
 IST: [ 27053, 47484 ],
 SFO: [ 56606, null ]
}, AW_FARE_REG = {
 me: "DXB",
 sea: "BKK",
 ea: "HKG",
 eu: "LHR",
 na: "JFK",
 oc: "SYD",
 sa: "MLE"
}, AW_FARE_FROM = {
 MLE: "BOM"
}, AW_FARE_DATE = "10 Feb 2027", AW_FARE_CHECKED = "20 Nov 2026";
const TG = [
{ id: "ae", n: "United Arab Emirates", r: "me", ap: ["DXB", "AUH"], cur: "AED", tier: "mid",
 visa: "Most Indians need a tourist visa arranged before travel, through an airline, hotel or agent. If you hold a valid US visa or green card, or an EU visa or residence permit, you can get a 14-day visa on arrival (extendable by 14 days). The UAE has said UK residence alone will stop qualifying.", vc: "High", vurl: "https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/tourist-visa",
 pay: "Visa, Mastercard and Amex are widely accepted, and contactless is the norm. RuPay and Diners acceptance is patchy, so keep a Visa or Mastercard as backup.",
 cash: "Little cash is needed. Keep a few small dirham notes for souks, abras and tips.", cl: 1,
 tip: "Not expected. 10–15% in restaurants if no service charge is added; round up taxis.",
 tax: "5% VAT. Tourists can reclaim VAT on purchases at shops in the Planet tax-free scheme, validated at kiosks before departure; a processing fee is deducted.",
 go: "Dubai Metro and buses use the nol card; the Red Line runs from Airport Terminals 1 and 3 to the city. Abu Dhabi uses Hafilat cards.",
 ride: "Careem, Uber and the RTA taxi app (S'hail) in Dubai.",
 act: "Burj Khalifa (cheaper in non-prime slots), desert safari, Dubai Frame, Sheikh Zayed Grand Mosque (free), Louvre Abu Dhabi, Yas Island theme parks (multi-park tickets save).",
 best: [11, 12, 1, 2, 3], peak: [12, 1, 2, 3], avoid: [6, 7, 8],
 sea: "November to March is pleasant; June to August is very hot. Hotel prices peak over Christmas, New Year and big events.",
 hot: "Every major chain: Marriott, Hilton, IHG, Accor, Hyatt, Wyndham, Radisson, plus Taj and ITC. Points stretch furthest outside Dec–Feb.",
 tips: "Always pay in dirhams, not rupees. The Entertainer app and hotel-bank dining offers cut restaurant bills; Dubai Summer Surprises (July–August) brings sales.",
 src: ["https://u.ae/en/information-and-services/visa-and-emirates-id/Types-of-visas/tourist-visa", "https://www.business-standard.com/immigration/uae-changes-visa-rules-for-indians-who-can-still-get-visa-on-arrival-126070100476_1.html", "https://www.rta.ae/wps/portal/rta/ae/public-transport/nol", "https://visitabudhabi.ae/en/plan-your-trip/essential-info/taxes-service-charges-and-tipping", "https://tax.gov.ae/en/services/tourist.refunds.aspx", "https://www.visitdubai.com/en/plan-your-trip/practical-information"] },
{ id: "th", n: "Thailand", r: "sea", ap: ["BKK", "HKT"], cur: "THB", tier: "low",
 visa: "Visa-free for 30 days for tourism since mid-September 2026 (cut from 60). Longer stays need an e-visa. Every visitor must fill the free Thailand Digital Arrival Card (TDAC) within 72 hours of arrival.", vc: "High", vurl: "https://www.thaievisa.go.th/",
 pay: "Visa and Mastercard work in hotels, malls and larger restaurants. Amex is hit and miss; RuPay and Diners are unreliable. Street food, markets and tuk-tuks are cash.",
 cash: "Plan on cash for a good share of daily spend. Thai ATMs charge foreign cards about THB 220 a withdrawal, so take out larger amounts less often.", cl: 3,
 tip: "Optional: round up or leave 5–10% for good service if no service charge is added.",
 tax: "VAT refund at international airports: at least THB 2,000 per shop per day on one form, THB 5,000 in total; show goods to customs before check-in.",
 go: "Bangkok: Airport Rail Link from Suvarnabhumi (about THB 15–45), BTS Skytrain and MRT. Some lines accept contactless Visa and Mastercard; others need a Rabbit card or token.",
 ride: "Grab and Bolt; Bolt is often cheaper in Bangkok.",
 act: "Grand Palace (THB 500), Wat Pho and Wat Arun, floating markets, Phi Phi or James Bond Island tours from Phuket, Chiang Mai temples and night markets.",
 best: [11, 12, 1, 2], peak: [12, 1, 2], avoid: [8, 9],
 sea: "November to February is dry and cooler but busiest. March to May is hot. June to October is the rainy season, with the heaviest rain around August–September.",
 hot: "Marriott, IHG, Accor and Hilton are all strong; Accor's ibis and Novotel suit points, and Bangkok and Phuket have many Marriott resorts.",
 tips: "Pay in baht and say no to conversion into rupees. Book island tours and transfers through Klook or the hotel and compare. Use Grab for food too.",
 src: ["https://www.thaievisa.go.th/", "https://wise.com/gb/blog/atms-in-thailand", "https://newdelhi.thaiembassy.org/en/content/latest-update-on-revision-to-thailand-s-visa-exemp", "https://tdac.immigration.go.th/", "https://vrtweb.rd.go.th/81.html", "https://www.royalgrandpalace.th/en/visit/practical-information", "https://www.tourismthailand.org/", "https://www.grab.com/th/en/"] },
{ id: "sg", n: "Singapore", r: "sea", ap: ["SIN"], cur: "SGD", tier: "high",
 visa: "Indians need a Singapore visa, applied through an authorised agent. Submit the free SG Arrival Card within 3 days before arrival. A 96-hour visa-free transit applies if you hold certain visas and an onward ticket.", vc: "High", vurl: "https://www.ica.gov.sg/information-and-e-services/entry-and-departure/entering-singapore/visa-guidelines/visa-guideline-detail/india",
 pay: "Almost everything takes cards and contactless; hawker centres increasingly too. Amex and Diners are less widely taken than Visa and Mastercard.",
 cash: "Keep SGD 50–100 for older hawker stalls.", cl: 1,
 tip: "Not customary; bills carry a 10% service charge plus 9% GST.",
 tax: "GST refund through the electronic Tourist Refund Scheme: spend at least SGD 100 (up to 3 same-day receipts from one shop) and claim at Changi kiosks.",
 go: "MRT and buses accept contactless Visa and Mastercard directly (tap the same card in and out). The MRT reaches Changi Airport.",
 ride: "Grab, Gojek, TADA and metered taxis.",
 act: "Gardens by the Bay, Sentosa (Universal Studios), Singapore Zoo and Night Safari, Marina Bay light show (free), hawker food trail.",
 best: [2, 3, 4, 7, 8, 9], peak: [6, 7, 12], avoid: [],
 sea: "Hot and humid all year with showers. Prices rise in June school holidays, the October Grand Prix and December.",
 hot: "Marriott, Hilton, IHG, Accor, Hyatt and Shangri-La. Rooms are expensive, so points beat cash here more often than in most of Asia.",
 tips: "Your contactless card is your transit card. Book attractions as bundles. Pay in SGD at terminals.",
 src: ["https://www.ica.gov.sg/information-and-e-services/entry-and-departure/entering-singapore/visa-guidelines/visa-guideline-detail/india", "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/consumers/tourist-refund-scheme", "https://simplygo.com.sg/travel-fares/", "https://www.visitsingapore.com/things-to-do/top-things-to-do/"] },
{ id: "my", n: "Malaysia", r: "sea", ap: ["KUL"], cur: "MYR", tier: "low",
 visa: "Indians are visa-exempt for 30 days until 31 December 2026; from 1 January 2027 a visa or eVisa is needed before arrival. Submit the Malaysia Digital Arrival Card (MDAC) before you land.", vc: "High", vurl: "https://malaysiavisa.imi.gov.my/",
 pay: "Visa and Mastercard are widely accepted in cities; Amex at bigger hotels and malls. Hawker stalls and smaller towns need cash.",
 cash: "Moderate cash for food stalls and markets.", cl: 2,
 tip: "Not expected; service charge is often added.",
 tax: "No tourist refund scheme (Malaysia uses SST, not GST).",
 go: "KLIA Ekspres to KL Sentral (about 30 minutes). Rapid KL rail and buses use Touch 'n Go or tokens; contactless bank cards work on some lines.",
 ride: "Grab is the main app.",
 act: "Petronas Towers skybridge, Batu Caves (free), Penang heritage and food, Langkawi SkyCab, Cameron Highlands tea estates.",
 best: [2, 3, 6, 7, 8], peak: [6, 7, 8, 12], avoid: [11, 12],
 sea: "Warm all year. The east coast and islands are rainy roughly November to February; the west coast gets more rain April–October.",
 hot: "Marriott, Hilton, IHG and Accor are strong, with excellent-value luxury hotels in KL for points or cash.",
 tips: "Luxury hotels in KL are some of the cheapest in the world for cash; compare before spending points. Pay in ringgit.",
 src: ["https://malaysiavisa.imi.gov.my/", "https://imigresen-online.imi.gov.my/mdac/main", "https://myrapid.com.my/bus-train/rapid-kl/integrated-fare-table/", "https://grab.com/my/transport/", "https://www.tourism.gov.my/"] },
{ id: "id", n: "Indonesia (Bali)", r: "sea", ap: ["DPS"], cur: "IDR", tier: "low",
 visa: "Indians can get an e-Visa on Arrival (e-VOA) online before travel for IDR 500,000, valid 30 days and extendable once. Fill the arrival card within 3 days before landing; Bali also charges a tourist levy of IDR 150,000.", vc: "High", vurl: "https://evisa.imigrasi.go.id/front/info/evoa",
 pay: "Visa and Mastercard work in hotels, villas and bigger restaurants; card payments sometimes carry a 2–3% surcharge. Warungs and markets are cash.",
 cash: "Fair amount of cash needed. Use bank ATMs inside banks or malls to avoid card skimmers.", cl: 3,
 tip: "Not expected; 5–10% for good service is appreciated. Many bills include service.",
 tax: "VAT refund at registered shops: each receipt must carry at least IDR 50,000 in VAT, and the VAT across receipts must total IDR 500,000; claim at the Ngurah Rai airport counter on departure day.",
 go: "No metro: use private drivers (hire for a full day) or ride apps. Airport to Seminyak or Ubud by app car or prepaid taxi.",
 ride: "Grab and Gojek (some areas restrict app pickups).",
 act: "Ubud rice terraces and temples, Mount Batur sunrise trek, Uluwatu temple and Kecak dance, Nusa Penida day trip, snorkelling and diving.",
 best: [4, 5, 6, 9, 10], peak: [7, 8, 12], avoid: [1, 2],
 sea: "Dry season April–October, wet season November–March. July, August and the year-end holidays are busiest.",
 hot: "Marriott (many Bali resorts), Accor, Hilton, IHG and Hyatt. Villa stays rarely earn points.",
 tips: "Hire a driver for a whole day instead of separate taxis. Pay in rupiah, check card surcharges first, and keep small notes.",
 src: ["https://evisa.imigrasi.go.id/front/info/evoa", "https://lovebali.baliprov.go.id/faq", "https://pajak.go.id/tax-refund-tourists", "https://www.indonesia.travel/gb/en/general-information/weather-climate-seasons", "https://www.indonesia.travel/gb-en/general-information/payment-system/", "https://lovebali.baliprov.go.id/"] },
{ id: "vn", n: "Vietnam", r: "sea", ap: ["SGN", "HAN"], cur: "VND", tier: "low",
 visa: "Indians need an e-visa from the official portal: up to 90 days, single or multiple entry. Use only the government site; copycat sites charge more.", vc: "High", vurl: "https://evisa.gov.vn/",
 pay: "Cards work at hotels, malls and tour operators; small eateries, markets and street food are cash.",
 cash: "Plenty of cash for daily spend. Some ATMs cap withdrawals low, so look for banks with higher limits.", cl: 3,
 tip: "Not expected; appreciated for guides and spa staff.",
 tax: "VAT refund for tourists at participating shops, claimed at major airports.",
 go: "Ho Chi Minh City Metro Line 1 runs downtown; elsewhere taxis and app cars. Airport to city by app car or bus.",
 ride: "Grab, Be and Xanh SM (electric taxis).",
 act: "Ha Long Bay cruise, Hoi An old town, Hanoi Old Quarter, Ninh Binh, Mekong Delta, Phu Quoc and Da Nang beaches.",
 best: [3, 4, 10, 11], peak: [12, 1, 2], avoid: [7, 8],
 sea: "Weather differs north to south. North is best in spring and autumn; the south is dry December–April; the central coast is wet in autumn.",
 hot: "Marriott, Accor, IHG and Hilton cover Hanoi, Ho Chi Minh City, Da Nang and Phu Quoc.",
 tips: "Carry small dong notes; cash is king for food. Pay cards in dong, not rupees.",
 src: ["https://evisa.gov.vn/", "https://vietnam.travel/things-to-do/currency-and-payments-vietnam/", "https://vietnam.travel/things-to-do/weather-and-climate-vietnam/", "https://vietnam.travel/plan-your-trip/transport-within-vietnam/"] },
{ id: "lk", n: "Sri Lanka", r: "sa", ap: ["CMB"], cur: "LKR", tier: "low",
 visa: "Indians apply for an online ETA before travel; a free 30-day tourist ETA for Indians was in force in 2026. Apply only on the official ETA site.", vc: "Medium", vurl: "https://eta.gov.lk/",
 pay: "Visa and Mastercard at hotels and larger shops; outside tourist areas mostly cash.",
 cash: "Moderate to high cash for local transport and small places.", cl: 3,
 tip: "10% service charge is common; small extra tips for drivers and guides are customary.",
 tax: "No tourist VAT refund for ordinary shopping.",
 go: "Airport is north of Colombo (allow time for traffic). Scenic trains to Kandy and Ella; book observation seats early.",
 ride: "PickMe and Uber.",
 act: "Sigiriya, Kandy temple, Ella train ride, Yala or Udawalawe safari, Galle Fort and south-coast beaches, whale watching at Mirissa.",
 best: [1, 2, 3, 7, 8], peak: [12, 1, 2, 3, 8], avoid: [5, 6],
 sea: "The west and south coasts are best December–March; the east coast April–September.",
 hot: "Shangri-La, Hilton, Marriott, Hyatt, Accor and ITC Ratnadipa (Club ITC) in Colombo; Taj resorts on the coast.",
 tips: "Hire a car and driver for a round-the-island trip. Pay in rupees (LKR), not INR.",
 src: ["https://eta.gov.lk/", "https://www.srilanka.travel/", "https://pickme.lk/", "https://www.uber.com/lk/en/"] },
{ id: "mv", n: "Maldives", r: "sa", ap: ["MLE"], cur: "USD", tier: "high",
 visa: "Free 30-day tourist visa on arrival with a confirmed booking, return ticket and funds. Fill the IMUGA traveller declaration within 96 hours before arrival.", vc: "High", vurl: "https://www.immigration.gov.mv/visa/tourist-visa",
 pay: "Resorts take Visa, Mastercard and Amex and bill in US dollars; local islands use rufiyaa (MVR).",
 cash: "Little cash at resorts; carry some USD for tips and local islands.", cl: 1,
 tip: "Resorts add a 10% service charge; extra tips are optional.",
 tax: "No tourist refund. Resorts add service charge, 17% tourism GST and a green tax per night.",
 go: "Resort transfers are by speedboat, seaplane or domestic flight from Malé; seaplanes can cost USD 500–1,000+ a person return.",
 ride: "None; transfers are booked through the resort.",
 act: "Snorkelling and diving (manta and whale shark trips), sandbank picnics, sunset dolphin cruise, local-island guesthouse stays for a budget trip.",
 best: [1, 2, 3, 4, 11, 12], peak: [12, 1, 2, 3, 4], avoid: [6, 7],
 sea: "Dry season November–April; May–October brings wind and showers, but resort prices drop sharply.",
 hot: "Marriott (JW, W, Ritz-Carlton, Westin, St. Regis), Hilton (Conrad, Waldorf), Hyatt, IHG and Accor. Points are best used here because cash rates are very high.",
 tips: "Add the transfer cost before you compare resorts; a cheaper speedboat resort can beat a seaplane one. Check that the award includes taxes and transfers.",
 src: ["https://www.immigration.gov.mv/visa/tourist-visa", "https://imuga.immigration.gov.mv/traveller", "https://visitmaldives.com/", "https://www.marriott.com/en-us/destinations/maldives.mi"] },
{ id: "np", n: "Nepal", r: "sa", ap: ["KTM"], cur: "NPR", tier: "low",
 visa: "No visa for Indians. Carry a passport or voter ID; airlines usually want a passport for flights.", vc: "High", vurl: "https://www.immigration.gov.np/page/visa-on-arrival",
 pay: "Cards at bigger hotels and restaurants in Kathmandu and Pokhara; RuPay is accepted at some places. Elsewhere cash.",
 cash: "Mostly cash. Since mid-2026 you can carry Indian ₹200 and ₹500 notes (issued after November 2016) up to ₹25,000 a person; smaller shops may still prefer ₹100 notes or Nepali rupees.", cl: 3,
 tip: "5–10% for good service; tip trekking guides and porters at the end.",
 tax: "No tourist VAT refund.",
 go: "Prepaid taxi from Kathmandu airport; domestic flights or tourist buses to Pokhara.",
 ride: "Pathao and inDrive in Kathmandu.",
 act: "Kathmandu Durbar Square, Boudhanath and Swayambhunath, Pokhara lakeside and paragliding, Chitwan safari, Everest mountain flight, short treks like Poon Hill.",
 best: [3, 4, 10, 11], peak: [10, 11], avoid: [6, 7, 8],
 sea: "October–November gives the clearest mountain views; March–April is also good. June–September is monsoon.",
 hot: "Marriott and Hyatt in Kathmandu; the rest are mostly independent.",
 tips: "Indian debit cards often work at Nepali ATMs; check the fee. Pay in NPR where you can.",
 src: ["https://www.immigration.gov.np/page/visa-on-arrival", "https://www.businesstoday.in/india/story/planning-a-nepal-trip-you-can-now-carry-up-to-rs25000-in-indian-cash-heres-what-changed-545283-2026-07-26", "https://ntb.gov.np/", "https://www.marriott.com/en-us/hotels/ktmmc-kathmandu-marriott-hotel/overview/"] },
{ id: "bt", n: "Bhutan", r: "sa", ap: ["PBH"], cur: "BTN", tier: "mid",
 visa: "No visa for Indians, but you need an entry permit (online or at entry) and must pay the Sustainable Development Fee of ₹1,200 a person a night.", vc: "High", vurl: "https://bhutan.travel/visa",
 pay: "Indian rupees are accepted at par with the ngultrum. Cards work at bigger hotels; carry cash for everything else.",
 cash: "Mostly cash, in rupees or ngultrum. Carry smaller rupee notes; some shops refuse ₹500 and ₹2,000.", cl: 3,
 tip: "Tip guides and drivers at the end; ask your operator for norms.",
 tax: "No tourist refund.",
 go: "Fly into Paro (Druk Air or Bhutan Airlines) or enter by road at Phuentsholing. Travel within Bhutan by hired car and driver.",
 ride: "None; use licensed taxis or your operator's car.",
 act: "Tiger's Nest monastery hike, Punakha Dzong, Dochula Pass, Thimphu, Phobjikha valley, festivals (tsechus).",
 best: [3, 4, 5, 10, 11], peak: [3, 4, 10, 11], avoid: [6, 7, 8],
 sea: "Spring and autumn are clearest; festival dates push up demand.",
 hot: "Taj Tashi (Taj InnerCircle), Six Senses, Amankora, COMO; few points options.",
 tips: "Budget the daily SDF upfront. Carry enough cash; ATMs are limited outside Thimphu and Paro.",
 src: ["https://bhutan.travel/visa", "https://bhutan.travel/faqs", "https://services.bhutan.travel/"] },
{ id: "jp", n: "Japan", r: "ea", ap: ["HND"], cur: "JPY", tier: "high",
 visa: "Indians need a visa, applied through VFS. Single-entry fee is ₹500 (from 1 July 2026) plus VFS charges; e-visas are available for some applicants.", vc: "High", vurl: "https://www.in.emb-japan.go.jp/itpr_en/visa.html",
 pay: "Visa and Mastercard work in cities; contactless is growing. Amex at hotels and department stores; RuPay and Diners are limited.",
 cash: "Keep ¥10,000–20,000 in cash for small eateries, temples and rural areas. 7-Eleven (Seven Bank) and Japan Post ATMs take foreign cards.", cl: 2,
 tip: "Never tip; it can confuse people.",
 tax: "Since November 2026 you pay the tax in the shop and claim it back when you leave: spend ¥5,000+ (before tax) per shop per day, keep every item with you, and complete the customs step at the airport or on Visit Japan Web before check-in.",
 go: "Load a Suica or PASMO in Apple Wallet or buy a Welcome Suica. A 7-day JR Pass costs ¥50,000, often more than single tickets; compare. Haneda is closer to Tokyo than Narita.",
 ride: "GO, Uber (licensed taxis) and DiDi.",
 act: "Tokyo neighbourhoods and food, Kyoto and Nara temples, Mount Fuji and Hakone, Hiroshima and Miyajima, Osaka (Universal Studios Japan). Tokyo Subway Ticket 24/48/72 hours is about ¥800–1,500.",
 best: [3, 4, 5, 10, 11], peak: [3, 4, 8, 11], avoid: [6, 7, 9],
 sea: "Cherry blossom (late March–early April) and autumn colours (November) are the most popular and expensive. June–July is rainy; September has typhoons.",
 hot: "Marriott, Hilton, IHG, Hyatt and Accor. Business hotels like APA or Dormy Inn are good cash value.",
 tips: "Pick yen at terminals and ATMs. Book Shinkansen tickets online for discounts. Use convenience-store ATMs.",
 src: ["https://www.in.emb-japan.go.jp/itpr_en/visa.html", "https://www.japan.travel/en/plan/tax-free-shopping/", "https://www.japan-guide.com/news/tax-free-shopping.html", "https://www.jreast.co.jp/multi/en/suica/", "https://www.sevenbank.co.jp/intlcard/", "https://www.tokyometro.jp/en/ticket/travel/index.html", "https://go.goinc.jp/"] },
{ id: "kr", n: "South Korea", r: "ea", ap: ["ICN"], cur: "KRW", tier: "mid",
 visa: "Indians need a visa (C-3-9 tourist), applied through the Korea Visa Application Centre; about ₹3,600 for single entry under 90 days.", vc: "High", vurl: "https://www.visa.go.kr/",
 pay: "Visa and Mastercard are widely accepted; many places are card-only. Amex and Diners are patchier; RuPay is limited.",
 cash: "Little cash; keep KRW 20,000–50,000 for markets and topping up T-money.", cl: 1,
 tip: "Not customary.",
 tax: "Instant tax refund at many shops on purchases of KRW 15,000–1 million; otherwise refund kiosks at the airport.",
 go: "T-money card (top up with cash) for subway and buses. AREX express to Seoul Station about KRW 9,500.",
 ride: "Kakao T (use the English version) and Uber taxi.",
 act: "Gyeongbokgung Palace (free in hanbok), Bukchon Hanok Village, N Seoul Tower, DMZ tour, Busan's beaches and Gamcheon village, Jeju island.",
 best: [4, 5, 9, 10], peak: [4, 5, 10], avoid: [7, 8],
 sea: "Spring blossom and autumn leaves are best; July–August is hot and wet; winter is cold but good for skiing.",
 hot: "Marriott, Hilton, IHG, Hyatt and Accor in Seoul and Busan.",
 tips: "Install Naver Map or Kakao Map (Google Maps is limited). Use the airport's instant tax refund before check-in.",
 src: ["https://www.visa.go.kr/", "https://english.visitkorea.or.kr/", "https://www.arex.or.kr/", "https://www.t-money.co.kr/", "https://www.kakaomobility.com/"] },
{ id: "hk", n: "Hong Kong", r: "ea", ap: ["HKG"], cur: "HKD", tier: "high",
 visa: "Indians must complete free online Pre-arrival Registration (PAR) before travel; it allows 14-day visits for 6 months.", vc: "High", vurl: "https://www.immd.gov.hk/eng/services/visas/pre-arrival_registration_for_indian_nationals.html",
 pay: "Cards and contactless almost everywhere; contactless Visa and Mastercard also work at MTR gates. Amex at big hotels and stores.",
 cash: "Keep HKD 200–500 for minibuses and small shops.", cl: 1,
 tip: "Restaurants usually add 10% service; round up taxis.",
 tax: "No sales tax, so nothing to refund; shopping prices are already tax-free.",
 go: "Airport Express to Central (about HKD 115, 24 minutes). MTR, trams and Star Ferry; tap your contactless card or use an Octopus.",
 ride: "Uber and the HKTaxi app.",
 act: "The Peak (tram), Star Ferry, Big Buddha by Ngong Ping 360 cable car, Disneyland, dim sum, Temple Street night market.",
 best: [10, 11, 12, 3, 4], peak: [1, 2, 10, 12], avoid: [7, 8, 9],
 sea: "October to December is dry and pleasant; summer is hot, wet and typhoon-prone.",
 hot: "Marriott, Hilton, IHG, Hyatt, Accor and Shangri-La; hotels are expensive, so points are worth more.",
 tips: "Tap your own contactless card on the MTR to skip buying an Octopus.",
 src: ["https://www.immd.gov.hk/eng/services/visas/pre-arrival_registration_for_indian_nationals.html", "https://www.hongkongairport.com/en/transport/to-from-airport/airport-express.page", "https://www.mtr.com.hk/en/customer/tickets/tf_index.html", "https://www.discoverhongkong.com/eng/plan-your-trip/traveller-info/weather.html"] },
{ id: "tw", n: "Taiwan", r: "ea", ap: ["TPE"], cur: "TWD", tier: "mid",
 visa: "Indians need a visitor visa, or a free online Travel Authorization Certificate if you hold a valid visa or residence from the US, Canada, Japan, UK, Schengen, Australia, NZ or Korea.", vc: "High", vurl: "https://www.boca.gov.tw/cp-149-4486-7785a-1.html",
 pay: "Cards at hotels, malls and chains; night markets and small eateries are cash. Amex and RuPay are limited.",
 cash: "Moderate cash for night markets.", cl: 2,
 tip: "Not customary; restaurants add 10%.",
 tax: "VAT refund at participating shops on NT$2,000+ in one day; net refund is about 4%.",
 go: "EasyCard for metro, buses and convenience stores. Airport MRT to Taipei about NT$160.",
 ride: "Uber, Taiwan Taxi and LINE GO.",
 act: "Taipei 101, night markets (Shilin, Raohe), National Palace Museum, Jiufen and Shifen, Sun Moon Lake, Taroko Gorge (check closures).",
 best: [3, 4, 10, 11], peak: [1, 2, 7, 8], avoid: [7, 8, 9],
 sea: "Spring and autumn are most comfortable; summer has typhoons.",
 hot: "Marriott, Hilton, IHG, Hyatt and Accor in Taipei.",
 tips: "Use a contactless card where possible but carry cash for food. Get the EasyCard at the airport.",
 src: ["https://www.boca.gov.tw/cp-149-4486-7785a-1.html", "https://www.taxrefund.net.tw/ttr/", "https://www.easycard.com.tw/en/", "https://eng.taiwan.net.tw/"] },
{ id: "ph", n: "Philippines", r: "sea", ap: ["MNL"], cur: "PHP", tier: "low",
 visa: "Visa-free for 14 days for tourism since June 2025, with a hotel booking, funds and a return ticket; 30 days if you hold a valid US, Japan, Australia, Canada, Schengen, Singapore or UK visa or residence permit. Neither can be extended. Register on eTravel before arrival.", vc: "High", vurl: "https://newdelhipe.dfa.gov.ph/index.php/consular-services/visa",
 pay: "Cards in hotels, malls and city restaurants; island and rural areas are cash.",
 cash: "Moderate to high cash; local ATMs charge about PHP 250 a withdrawal.", cl: 3,
 tip: "5–10% if there is no service charge.",
 tax: "No tourist VAT refund.",
 go: "Manila traffic is heavy; use Grab from the airport. Domestic flights to Palawan, Cebu and Boracay.",
 ride: "Grab.",
 act: "El Nido and Coron island-hopping (Palawan), Boracay beaches, Cebu whale sharks and waterfalls, Bohol's Chocolate Hills, Intramuros in Manila.",
 best: [1, 2, 3, 4, 12], peak: [12, 1, 3, 4], avoid: [8, 9, 10],
 sea: "Dry season November–April; June–October brings rain and typhoons.",
 hot: "IHG, Marriott, Hilton, Accor, Shangri-La and Radisson in Manila, Cebu and resort areas.",
 tips: "Fly domestic early in the day to avoid delays. Carry small peso notes for tricycles and boats.",
 src: ["https://newdelhipe.dfa.gov.ph/index.php/consular-services/visa", "https://etravel.gov.ph/", "https://www.grab.com/ph/", "https://www.pagasa.dost.gov.ph/"] },
{ id: "kh", n: "Cambodia", r: "sea", ap: ["PNH"], cur: "USD", tier: "low",
 visa: "Indians need a visa: the official e-Visa is USD 30, single entry for 30 days, issued in about 3 working days. Avoid look-alike sites.", vc: "High", vurl: "https://www.evisa.gov.kh/",
 pay: "US dollars are used alongside riel. Cards work at good hotels and restaurants, often with a 2–3% surcharge.",
 cash: "Mostly cash. Carry clean, small US dollar notes; change is often given in riel.", cl: 3,
 tip: "Not expected but welcome; USD 1–2 for guides and drivers.",
 tax: "No tourist VAT refund.",
 go: "Siem Reap's new airport (SAI) is about 50 km from town; book a shuttle or hotel transfer. Tuk-tuks for short trips.",
 ride: "Grab and PassApp.",
 act: "Angkor temples (Angkor Pass USD 37 for 1 day, USD 62 for 3 days, USD 72 for 7 days; buy at angkorenterprise.gov.kh), Tonle Sap floating villages, Phnom Penh's palace and museums, Kampot and Kep coast.",
 best: [11, 12, 1, 2], peak: [12, 1], avoid: [5, 9, 10],
 sea: "Cool and dry November–February; very hot in April–May; rainy June–October.",
 hot: "Marriott, Accor (Sofitel), Hyatt (Park Hyatt Siem Reap), IHG and Shangri-La in Phnom Penh and Siem Reap.",
 tips: "Buy the 3-day Angkor Pass if you plan more than one day. Keep small dollar notes; torn notes get refused.",
 src: ["https://www.evisa.gov.kh/", "https://www.angkorenterprise.gov.kh/", "https://www.tourismcambodia.com/"] },
{ id: "cn", n: "China", r: "ea", ap: ["PVG"], cur: "CNY", tier: "mid",
 visa: "Indians need a Chinese visa before travel. Since late October 2026 you apply online, then submit your passport directly to the Chinese mission for your state, with no visa-centre fee; reduced visa fees run to 31 December 2026. Visa-free transit schemes don't cover ordinary holidays.", vc: "High", vurl: "https://in.china-embassy.gov.cn/eng/sggg/202207/t20220705_10715788.htm",
 pay: "China runs on Alipay and WeChat Pay. Link your Visa or Mastercard to Alipay before you go; foreign cards work directly only at big hotels and malls.",
 cash: "Keep some yuan as backup; many places still take cash.", cl: 2,
 tip: "Not customary.",
 tax: "Departure tax refund (about 9% net) at participating shops; some offer instant refunds.",
 go: "Metro everywhere; pay by Alipay transport QR codes. High-speed trains book through Trip.com or the 12306 app.",
 ride: "DiDi (inside Alipay too).",
 act: "Great Wall (Mutianyu), Forbidden City (book ahead with passport), Shanghai's Bund, Xi'an Terracotta Army, Chengdu pandas, Guilin and Yangshuo.",
 best: [4, 5, 9, 10], peak: [5, 10], avoid: [1, 2],
 sea: "Spring and autumn are best. Avoid Chinese New Year and the early-October Golden Week, when the whole country travels.",
 hot: "Marriott, Hilton, IHG, Hyatt and Accor are everywhere, often at low cash rates; compare cash before using points.",
 tips: "Google, WhatsApp and Instagram are blocked; buy a roaming eSIM that bypasses this. Set up Alipay with your card before you fly.",
 src: ["https://in.china-embassy.gov.cn/eng/sggg/202207/t20220705_10715788.htm", "https://www.businesstoday.in/nri/story/china-simplifies-visa-process-for-indians-direct-submissions-lower-fees-and-key-updates-563432-2026-10-24", "https://fgk.chinatax.gov.cn/eng/c101269/c5250095/content.html", "https://www.trade.gov/country-commercial-guides/china-business-travel"] },
{ id: "kz", n: "Kazakhstan", r: "cau", ap: ["ALA"], cur: "KZT", tier: "low",
 visa: "Indians can visit visa-free for up to 14 days (official list updated August 2026). Longer stays need a visa.", vc: "High", vurl: "https://www.gov.kz/org/mfa/press/article/details/6764?lang=en",
 pay: "Cards and contactless are widely accepted in Almaty and Astana.",
 cash: "Little cash in cities; some for markets and mountain trips.", cl: 1,
 tip: "Restaurants often add 10–15% service.",
 tax: "No tourist VAT refund for most shopping.",
 go: "Almaty airport to the city by taxi app; metro and buses in town.",
 ride: "Yandex Go and inDrive.",
 act: "Big Almaty Lake, Medeu and Shymbulak cable car, Charyn Canyon, Kolsai Lakes, Astana's architecture.",
 best: [5, 6, 9], peak: [7, 8], avoid: [1, 2],
 sea: "Late spring and early autumn are best; summers are warm, winters very cold (good for Shymbulak skiing).",
 hot: "Marriott, Hilton, Accor (Rixos) and Radisson in Almaty and Astana.",
 tips: "Air Astana flies nonstop from Delhi; fares are often cheaper than points. Take tenge from bank ATMs.",
 src: ["https://www.gov.kz/org/mfa/press/article/details/6764?lang=en", "https://www.vmp.gov.kz/en/services/visa-service", "https://kazakhstan.travel/"] },
{ id: "az", n: "Azerbaijan", r: "cau", ap: ["GYD"], cur: "AZN", tier: "low",
 visa: "Indians apply for the ASAN e-visa online: USD 20 state fee plus service fee, issued within 3 working days.", vc: "High", vurl: "https://evisa.gov.az/",
 pay: "Visa and Mastercard are widely accepted in Baku; carry cash outside the city.",
 cash: "Some cash for markets and trips out of Baku.", cl: 2,
 tip: "5–10% for good service.",
 tax: "VAT refund on eligible purchases at Baku airport.",
 go: "Aero Express bus from Baku airport to the city; BakuCard for metro and buses.",
 ride: "Bolt and Uber.",
 act: "Old City (Icherisheher), Flame Towers, Heydar Aliyev Center, Gobustan mud volcanoes, Sheki.",
 best: [4, 5, 9, 10], peak: [6, 7, 8], avoid: [],
 sea: "Spring and autumn are mild; summers are hot.",
 hot: "Marriott, Hilton, IHG, Hyatt, Accor and Four Seasons in Baku.",
 tips: "Use Bolt rather than street taxis. Pay in manat.",
 src: ["https://evisa.gov.az/", "https://azerbaijan.travel/practical-information", "https://airport.az/en/facilities/vat-refund/"] },
{ id: "ge", n: "Georgia", r: "cau", ap: ["TBS"], cur: "GEL", tier: "low",
 visa: "Indians apply for an e-Visa (USD 20 plus a small service fee). With a valid US, UK, Schengen or Japanese visa or residence permit you can enter without a Georgian visa; check the allowed stay before you fly.", vc: "High", vurl: "https://www.evisa.gov.ge/",
 pay: "Cards are widely accepted in Tbilisi and Batumi; rural areas and minibuses take cash.",
 cash: "Some cash for markets and countryside.", cl: 2,
 tip: "Service charge is often added; otherwise about 10%.",
 tax: "VAT refund on goods bought at authorised shops, claimed at the airport.",
 go: "Bus 337 or Bolt from Tbilisi airport; Tbilisi metro and buses take contactless cards.",
 ride: "Bolt.",
 act: "Tbilisi old town and sulphur baths, Kazbegi and Gergeti church, Kakheti wine region, Mtskheta, Batumi on the Black Sea, Gudauri skiing.",
 best: [5, 6, 9, 10], peak: [7, 8], avoid: [],
 sea: "Spring and autumn suit cities and wine country; winter suits skiing.",
 hot: "Marriott, Hilton, IHG, Radisson, Wyndham and Accor in Tbilisi and Batumi.",
 tips: "Order Bolt from the airport rather than taking touts. Pay in lari, not rupees.",
 src: ["https://www.evisa.gov.ge/", "https://www.businesstoday.in/nri/visa/story/visa-free-georgia-indian-passport-holders-with-select-visas-get-fast-track-access-details-here-477134-2025-05-21", "https://www.geoconsul.gov.ge/en/entering-georgia", "https://www.tbilisiairport.com/en-EN/departures/page/tax-free", "https://georgia.travel/"] },
{ id: "gb", n: "United Kingdom", r: "eu", ap: ["LHR"], cur: "GBP", tier: "high",
 visa: "Indians need a Standard Visitor visa before travel: £127 for 6 months; decisions usually take about 3 weeks. An ETA does not replace the visa for Indians.", vc: "High", vurl: "https://www.gov.uk/standard-visitor/apply-standard-visitor-visa",
 pay: "Cards and contactless are accepted almost everywhere, including buses (which are cashless). Amex is widely but not universally taken; RuPay and Diners are unreliable.",
 cash: "Very little cash needed.", cl: 1,
 tip: "Restaurants often add a 12.5% discretionary service charge; otherwise 10% for good service.",
 tax: "No VAT refund on shopping you carry home (abolished in Great Britain in 2021).",
 go: "Tap your contactless card on the Tube, buses and trains; daily and weekly caps apply. Heathrow to central London: Elizabeth line about £13, Piccadilly line about £6, Heathrow Express about £25.",
 ride: "Uber, Bolt, FREE NOW and black cabs.",
 act: "British Museum and most big museums (free), Tower of London, Westminster Abbey, London Eye, Stonehenge and Bath, Edinburgh, the Scottish Highlands. The London Pass pays off only if you visit many paid sights.",
 best: [5, 6, 9], peak: [7, 8, 12], avoid: [1, 2],
 sea: "Late spring and early autumn are the sweet spot; summer is busiest; winter days are short.",
 hot: "Every major chain: Marriott, Hilton, IHG, Hyatt, Accor and Radisson, plus Taj in London. London is expensive, so points go a long way.",
 tips: "Use one contactless card for all transit so caps apply. Book trains early on the National Rail site and buy a Railcard if travelling a lot.",
 src: ["https://www.gov.uk/standard-visitor/apply-standard-visitor-visa", "https://tfl.gov.uk/fares/how-to-pay-and-where-to-buy-tickets-and-oyster/pay-as-you-go/contactless-and-mobile-pay-as-you-go", "https://www.gov.uk/tax-on-shopping/taxfree-shopping", "https://www.visitbritain.com/"] },
{ id: "fr", n: "France", r: "eu", ap: ["CDG"], cur: "EUR", tier: "high",
 visa: "Indians need a Schengen visa: €90 for adults plus the VFS fee; decisions usually take about 15 days. Apply for France if it is your main destination.", vc: "High", vurl: "https://france-visas.gouv.fr/en/web/france-visas/india",
 pay: "Cards and contactless are accepted widely. Amex at bigger hotels and shops; RuPay and Diners are unreliable.",
 cash: "Little cash; some for markets and small cafés.", cl: 1,
 tip: "Service is included by law; round up or leave 5–10% for great service.",
 tax: "VAT refund on purchases over €100 at one shop in one day: get the electronic détaxe form and validate it at a PABLO kiosk before you leave the EU.",
 go: "Paris Metro, RER and buses: the Navigo Easy card or the Bonjour RATP app. RER B links CDG to the city (about €14). A weekly Navigo pass suits stays of 5 days or more.",
 ride: "Uber, Bolt, FREE NOW and G7 taxis.",
 act: "Eiffel Tower (book online), Louvre (timed tickets), Versailles, Montmartre, Seine cruise, Mont-Saint-Michel and the Loire, French Riviera. The Paris Museum Pass (2, 4 or 6 days) covers 50+ sites.",
 best: [4, 5, 6, 9, 10], peak: [6, 7, 8, 12], avoid: [],
 sea: "Spring and autumn are ideal; August is busy with tourists while many Parisians are away.",
 hot: "Accor is France's home chain and strongest (Novotel, Mercure, ibis, Pullman, Sofitel); Marriott, Hilton, IHG and Hyatt in Paris and on the Riviera.",
 tips: "Accor points take €40 off per 2,000 at any hotel, which works well in Paris. Ask for the détaxe form when you shop.",
 src: ["https://france-visas.gouv.fr/en/web/france-visas/india", "https://www.douane.gouv.fr/fiche/tax-free-shopping-tourists-visiting-france", "https://www.ratp.fr/en/titres-et-tarifs", "https://www.parismuseumpass.fr/"] },
{ id: "it", n: "Italy", r: "eu", ap: ["FCO", "MXP"], cur: "EUR", tier: "mid",
 visa: "Indians need a Schengen visa: €90 for adults plus the VFS fee; apply for Italy if it is your main destination.", vc: "High", vurl: "https://vistoperitalia.esteri.it/home/en",
 pay: "Cards are widely accepted and must be taken by law, though small places prefer cash. Amex at bigger hotels and shops.",
 cash: "Some cash for cafés, small trattorias and city taxes at hotels.", cl: 2,
 tip: "Bills include a 'coperto' (cover charge); extra tips are optional.",
 tax: "VAT refund on purchases over €70 at one shop: get the tax-free form and validate it at the last EU airport.",
 go: "Rome and Milan metros take contactless cards. Leonardo Express from Fiumicino to Rome Termini about €14. Book Frecciarossa or Italo trains early for low fares.",
 ride: "FREE NOW and Uber (black cars only, limited); taxis from ranks.",
 act: "Colosseum and Roman Forum (book timed tickets), Vatican Museums, Florence's Uffizi, Venice (a day-tripper access fee applies on some dates), Amalfi Coast, Lake Como, Cinque Terre.",
 best: [4, 5, 6, 9, 10], peak: [6, 7, 8], avoid: [],
 sea: "Spring and autumn are ideal; summer is hot and crowded; many coastal places shut in winter.",
 hot: "Marriott, Hilton, IHG, Accor, Hyatt, Radisson and Wyndham; many boutique hotels don't earn points.",
 tips: "Book trains 30–60 days out. Hotels add a city tax per night, payable in cash or card at checkout.",
 src: ["https://vistoperitalia.esteri.it/home/en", "https://www.italia.it/en", "https://www.colosseo.it/en/", "https://taxfree.weareplanet.com/countries/italy", "https://www.comune.venezia.it/en"] },
{ id: "es", n: "Spain", r: "eu", ap: ["MAD", "BCN"], cur: "EUR", tier: "mid",
 visa: "Indians need a Schengen visa: €90 for adults plus the service fee; apply for Spain if it is your main destination.", vc: "High", vurl: "https://www.exteriores.gob.es/Consulados/mumbai/en/ServiciosConsulares/Paginas/Consular/Visados-Schengen.aspx",
 pay: "Cards and contactless are widely accepted; Amex less so in small places.",
 cash: "Little cash needed.", cl: 1,
 tip: "Optional; round up or leave 5–10% for good service.",
 tax: "VAT refund with no minimum spend: ask for the digital DIVA form and validate it at the airport.",
 go: "Madrid and Barcelona metros take contactless cards; Barcelona's Hola Barcelona card covers the airport metro. High-speed trains (AVE, Ouigo, Iryo) link the big cities cheaply when booked early.",
 ride: "Uber, Cabify, Bolt and FREE NOW.",
 act: "Sagrada Família and Park Güell (book ahead), Prado and Royal Palace in Madrid, the Alhambra in Granada (book weeks ahead), Seville, Ibiza and the Balearics.",
 best: [4, 5, 6, 9, 10], peak: [7, 8], avoid: [],
 sea: "Spring and autumn are ideal; July–August is very hot inland and crowded on the coast.",
 hot: "Marriott, Hilton, IHG, Accor, Hyatt, Radisson and Wyndham.",
 tips: "Low-cost trains often beat flights between cities. Spain refunds VAT with no minimum, so ask for DIVA on every purchase.",
 src: ["https://www.exteriores.gob.es/Consulados/mumbai/en/ServiciosConsulares/Paginas/Consular/Visados-Schengen.aspx", "https://taxfree.weareplanet.com/countries/spain", "https://www.tmb.cat/en/barcelona-fares-metro-bus", "https://www.spain.info/en/"] },
{ id: "ch", n: "Switzerland", r: "eu", ap: ["ZRH"], cur: "CHF", tier: "high",
 visa: "Indians need a Schengen visa: €90 for adults plus the VFS fee; processing about 10–15 working days.", vc: "High", vurl: "https://www.schweiz-indien.eda.admin.ch/en/visa-entry-to-and-residence-in-switzerland",
 pay: "Cards and contactless are taken almost everywhere. Prices are in Swiss francs; euros are accepted in places at poor rates.",
 cash: "Little cash needed.", cl: 1,
 tip: "Service is included; rounding up is customary.",
 tax: "VAT refund on purchases over CHF 300 (including VAT) per receipt; get the form stamped by customs when you leave.",
 go: "Trains go everywhere. The Swiss Travel Pass (3 days, 2nd class: CHF 254 in 2026) covers trains, buses, boats and city transport, plus 50% off most mountain trips; compare it with the Half Fare Card for your route. Zurich airport to the city by train takes about 12 minutes.",
 ride: "Uber in the bigger cities; trains are usually better.",
 act: "Jungfraujoch, Lucerne and Mount Pilatus or Titlis, Zermatt and the Matterhorn, Interlaken, the Glacier Express, Lake Geneva.",
 best: [6, 7, 8, 9], peak: [7, 8, 12, 1, 2], avoid: [4, 11],
 sea: "Summer is best for mountains and lakes; winter for skiing; April and November are quiet months between seasons.",
 hot: "Marriott, Hilton, Accor, IHG, Hyatt and Radisson in cities; mountain towns are mostly independent.",
 tips: "Compare the Swiss Travel Pass, Half Fare Card and Saver Day Passes for your route. Supermarket meals save a lot.",
 src: ["https://www.schweiz-indien.eda.admin.ch/en/visa-entry-to-and-residence-in-switzerland", "https://www.sbb.ch/en", "https://www.sbb.ch/en/offers/buy-swiss-travel-pass", "https://www.myswitzerland.com/en-in/planning/", "https://www.estv.admin.ch/estv/en/home.html"] },
{ id: "de", n: "Germany", r: "eu", ap: ["FRA"], cur: "EUR", tier: "mid",
 visa: "Indians need a Schengen visa: €90 for adults plus the VFS fee; decisions usually take about 15 days.", vc: "High", vurl: "https://india.diplo.de/in-en/service/2633538-2633538",
 pay: "Cards are now widely accepted, but some bakeries, cafés and small shops are still cash-only.",
 cash: "Keep €50–100 in cash.", cl: 2,
 tip: "Round up or add 5–10% when paying (tell the server the total).",
 tax: "VAT refund on purchases from about €50 at participating shops; get the form stamped by customs at your last EU airport.",
 go: "The Deutschlandticket (€63 a month in 2026, €66.80 from January 2027) covers all local and regional transport, but not ICE or IC trains. Book Deutsche Bahn long-distance Sparpreis tickets early.",
 ride: "Uber, Bolt and FREE NOW in big cities.",
 act: "Berlin's Museum Island and the Wall, Munich and Neuschwanstein, the Rhine Valley, the Black Forest, Christmas markets (late November–December).",
 best: [5, 6, 9], peak: [7, 8, 12], avoid: [1, 2],
 sea: "Late spring to early autumn is best; December is busy and pricey with Christmas markets; Oktoberfest pushes Munich prices up in late September.",
 hot: "Marriott, Accor, IHG, Hilton, Hyatt, Radisson and Wyndham.",
 tips: "The Deutschlandticket is excellent value if you're staying a week or more. Carry some cash.",
 src: ["https://india.diplo.de/in-en/service/2633538-2633538", "https://int.bahn.de/en", "https://www.globalblue.com/en/shoppers/how-to-shop-tax-free/destinations/germany", "https://www.germany.travel/en/home.html"] },
{ id: "nl", n: "Netherlands", r: "eu", ap: ["AMS"], cur: "EUR", tier: "high",
 visa: "Indians need a Schengen visa: €90 for adults; decisions usually take about 15 days.", vc: "High", vurl: "https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-india",
 pay: "Contactless Visa and Mastercard are accepted almost everywhere; some places are card-only. Amex is less common.",
 cash: "Very little cash needed.", cl: 1,
 tip: "Service is included; round up or leave 5–10%.",
 tax: "VAT refund on purchases over €50 per shop per day; validate at Schiphol (now digital).",
 go: "Tap your contactless card (OVpay) on trains, trams and metros; check in and out with the same card. Schiphol to Amsterdam Centraal about €5.50.",
 ride: "Uber; bikes are the local way.",
 act: "Rijksmuseum and Van Gogh Museum (book), Anne Frank House (book weeks ahead), canal cruise, Keukenhof tulips (mid-March to mid-May), Zaanse Schans windmills.",
 best: [4, 5, 9], peak: [4, 6, 7, 8], avoid: [11, 1, 2],
 sea: "Tulip season (April) is beautiful but busy; summer is peak; autumn and winter are wet and grey.",
 hot: "Marriott, Accor, IHG, Hilton, Hyatt and Radisson; Amsterdam hotels are expensive, so points beat cash.",
 tips: "Use your contactless card instead of buying tickets. Book Anne Frank House tickets as soon as they open.",
 src: ["https://www.netherlandsworldwide.nl/visa-the-netherlands/schengen-visa/apply-india", "https://www.ns.nl/en/travel-information/traveling-with-the-ov-chipkaart/ovpay.html", "https://www.schiphol.nl/en/at-schiphol/services/tax-refund/", "https://www.iamsterdam.com/en"] },
{ id: "at", n: "Austria", r: "eu", ap: ["VIE"], cur: "EUR", tier: "mid",
 visa: "Indians need a Schengen visa, applied through VFS: €90 for adults; allow at least 15 days.", vc: "High", vurl: "https://visa.vfsglobal.com/ind/en/aut/visa-type",
 pay: "Cards widely accepted in cities; some cafés and mountain huts prefer cash.",
 cash: "Keep some cash.", cl: 2,
 tip: "Round up or add 5–10%.",
 tax: "VAT refund on purchases over €75 per shop; get the form stamped by customs when you leave the EU.",
 go: "Vienna public transport: 24, 48 or 72-hour tickets; the S7 train from the airport is cheaper than the CAT express. ÖBB trains link Salzburg and Innsbruck.",
 ride: "Uber and Bolt in Vienna.",
 act: "Schönbrunn Palace, Vienna's opera and coffee houses, Salzburg (Sound of Music tour), Hallstatt, Innsbruck and the Tyrol Alps.",
 best: [5, 6, 9, 10], peak: [7, 8, 12], avoid: [],
 sea: "Late spring to early autumn for cities and lakes; December for Christmas markets; winter for skiing.",
 hot: "Marriott, Hilton, IHG, Accor, Hyatt and Radisson in Vienna and Salzburg.",
 tips: "Standing-room opera tickets cost a few euros. Hallstatt is best visited early or late in the day.",
 src: ["https://visa.vfsglobal.com/ind/en/aut/visa-type", "https://www.austria.info/en-us/planning/entry-and-customs-regulations/", "https://www.wienerlinien.at/en/tickets", "https://www.oebb.at/en/", "https://bmf.gv.at/en/topics/customs/travellers/vat-refund.html"] },
{ id: "gr", n: "Greece", r: "eu", ap: ["ATH"], cur: "EUR", tier: "mid",
 visa: "Indians need a Schengen visa through the Greece Visa Application Centre: €90 for adults.", vc: "High", vurl: "https://www.mfa.gr/missionsabroad/en/india-en/visas",
 pay: "Cards accepted in hotels, shops and restaurants; small islands, kiosks and tavernas may want cash.",
 cash: "Some cash, more on smaller islands.", cl: 2,
 tip: "5–10% for good service.",
 tax: "VAT refund (24% VAT) on purchases over €50 per shop; validate at customs before you check bags.",
 go: "Athens metro line 3 to the airport; ferries to the islands (book in summer).",
 ride: "Uber (taxis via the app) and FREE NOW.",
 act: "Acropolis and Acropolis Museum, Santorini sunsets, Mykonos, Crete, Meteora monasteries, island-hopping by ferry.",
 best: [5, 6, 9, 10], peak: [7, 8], avoid: [1, 2],
 sea: "May–June and September–October are warm and less crowded; July–August is hot and pricey; many islands close in winter.",
 hot: "Marriott, Hilton, IHG, Accor, Hyatt, Radisson and Wyndham, mostly in Athens and on big islands.",
 tips: "Book Acropolis tickets for early morning. Ferries are cheaper than island flights; book summer ferries early.",
 src: ["https://www.mfa.gr/missionsabroad/en/india-en/visas", "https://www.aia.gr/en/traveller/procedures/customs-tax-refund", "https://www.oasa.gr/en/tickets/", "https://www.visitgreece.gr/"] },
{ id: "pt", n: "Portugal", r: "eu", ap: ["LIS"], cur: "EUR", tier: "mid",
 visa: "Indians need a Schengen visa through VFS: €90 for adults.", vc: "High", vurl: "https://www.vfsglobal.com/one-pager/portugal/india/english/index.html",
 pay: "Cards widely accepted; some small places only take Portuguese cards or cash.",
 cash: "Some cash.", cl: 2,
 tip: "Optional; 5–10% for good service.",
 tax: "VAT refund on purchases over €50 per invoice (before tax) at participating shops.",
 go: "Lisbon metro from the airport; Viva Viagem card for metro, trams and ferries. The Lisboa Card covers transport and sights.",
 ride: "Uber and Bolt (cheap by European standards).",
 act: "Lisbon's Alfama and tram 28, Belém, Sintra palaces, Porto and the Douro valley, the Algarve beaches.",
 best: [4, 5, 6, 9, 10], peak: [7, 8], avoid: [],
 sea: "Spring and autumn are ideal; summer is hot and busy in the Algarve.",
 hot: "Marriott, Hilton, IHG, Accor, Hyatt and Radisson.",
 tips: "Avoid Euronet ATMs, which charge high fees. Uber and Bolt are often cheaper than taxis.",
 src: ["https://www.vfsglobal.com/one-pager/portugal/india/english/index.html", "https://www.lisbonairport.pt/en/lis/services-shopping/essential-services/vat-refund", "https://www.visitportugal.com/en"] },
{ id: "no", n: "Norway", r: "eu", ap: ["OSL"], cur: "NOK", tier: "high",
 visa: "Indians need a Schengen visa: €90 for adults; apply for Norway if it is your main destination.", vc: "High", vurl: "https://www.udi.no/en/want-to-apply/visit-and-holiday/visitors-visa-to-norway/",
 pay: "Nearly cashless: cards and phone payments work almost everywhere. Visa and Mastercard are common; Amex and Diners much less.",
 cash: "Almost no cash needed.", cl: 1,
 tip: "Not expected; 5–10% for great service.",
 tax: "VAT refund on purchases over about NOK 315 per shop (NOK 290 for food); ask for a tax-free form and claim at the refund office when you leave.",
 go: "Flytoget or regional trains from Oslo airport; Ruter tickets in the app for Oslo transport. The Bergen line and Flåm railway are highlights; book Vy trains early for 'minipris' fares.",
 ride: "Uber and Bolt in Oslo; taxis are very expensive.",
 act: "Northern Lights in Tromsø (September–March), Norway in a Nutshell fjord tour, Bergen, Geiranger fjord, Lofoten Islands, Preikestolen hike.",
 best: [6, 7, 8, 9, 1, 2, 3], peak: [6, 7, 8], avoid: [11],
 sea: "June–August for fjords and the midnight sun; late September to March for the Northern Lights. May and September are cheaper.",
 hot: "Hotels are mostly Nordic chains (Scandic, Thon, Strawberry); Radisson, Marriott, Hilton and Clarion (Choice) cover cities. Points save a lot because rates are high.",
 tips: "Eat supermarket lunches and big hotel breakfasts; restaurants are pricey. Buy alcohol only at Vinmonopolet shops.",
 src: ["https://www.udi.no/en/want-to-apply/visit-and-holiday/visitors-visa-to-norway/", "https://www.visitnorway.com/plan-your-trip/travel-tips-a-z/", "https://ruter.no/en/about-our-tickets/ticket-prices", "https://www.globalblue.com/en/shoppers/how-to-shop-tax-free/destinations/norway"] },
{ id: "fi", n: "Finland", r: "eu", ap: ["HEL"], cur: "EUR", tier: "mid",
 visa: "Indians need a Schengen visa: €90 for adults (€45 for children 6–11) plus the service fee.", vc: "High", vurl: "https://finlandabroad.fi/web/ind/find-out-if-you-need-a-visa",
 pay: "Nearly cashless; contactless is accepted almost everywhere.",
 cash: "Almost no cash needed.", cl: 1,
 tip: "Not expected; service is included.",
 tax: "Tax-free shopping at participating shops on purchases over €40.",
 go: "Train from Helsinki airport to the city in about 30 minutes; HSL app or contactless for local transport. Fly or take the night train to Lapland.",
 ride: "Uber and Bolt in Helsinki.",
 act: "Northern Lights and husky or reindeer safaris in Lapland (Rovaniemi, Santa Claus Village), Helsinki and Suomenlinna, saunas, lakeland summer cottages.",
 best: [6, 7, 12, 1, 2, 3], peak: [12, 7], avoid: [11, 4],
 sea: "December–March for snow and Northern Lights in Lapland; June–August for long days and lakes.",
 hot: "Scandic is the main chain; Marriott, Hilton, Radisson and Accor in Helsinki.",
 tips: "Book Lapland in December very early or travel in January–March for lower prices. Finnair flies nonstop from Delhi; Finnair Plus and Qatar Avios work on it.",
 src: ["https://finlandabroad.fi/web/ind/find-out-if-you-need-a-visa", "https://www.visitfinland.com/en/practical-tips/currency-tipping-and-paying-in-finland/", "https://www.hsl.fi/en/travelling/visitors", "https://www.finavia.fi/en/airports/helsinki-airport/access"] },
{ id: "us", n: "United States", r: "na", ap: ["JFK", "SFO"], cur: "USD", tier: "high",
 visa: "Indians need a B1/B2 visitor visa: US$185 application fee, and a further 'visa integrity fee' was legislated in 2025, so check the current total. Interview waits in India can be long, so apply early.", vc: "High", vurl: "https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html",
 pay: "Cards and contactless everywhere; Amex is widely accepted. Some places add a card surcharge.",
 cash: "Little cash; a few dollars for tips is handy.", cl: 1,
 tip: "Expected: 18–20% at restaurants, 15–20% for taxis and app rides, US$1–2 per bag for porters.",
 tax: "Sales tax (varies by state, often 6–10%) is added at the till and isn't refunded to tourists.",
 go: "New York subway and buses: tap any contactless card with OMNY (US$3 a ride, capped at US$35 for 7 days on the same card). Cities beyond New York usually need app rides or a hire car.",
 ride: "Uber and Lyft.",
 act: "New York (Statue of Liberty, Broadway, museums), national parks (an America the Beautiful pass covers entry fees), Las Vegas and the Grand Canyon, California's coast, Orlando's theme parks. CityPASS bundles save on big-city sights.",
 best: [4, 5, 6, 9, 10], peak: [6, 7, 8, 12], avoid: [],
 sea: "Spring and autumn suit most cities; summer for national parks; New York in December is festive but expensive.",
 hot: "Every chain, with huge Marriott, Hilton, IHG, Hyatt and Wyndham coverage. Hotel taxes and 'resort fees' can add 15–30%.",
 tips: "Prices exclude tax and tip, so budget 25–30% over the menu. Check whether a resort fee applies on award nights.",
 src: ["https://travel.state.gov/content/travel/en/us-visas/tourism-visit/visitor.html", "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/wait-times.html", "https://www.mta.info/fares-tolls/subway-bus", "https://www.nps.gov/planyourvisit/passes.htm"] },
{ id: "ca", n: "Canada", r: "na", ap: ["YYZ", "YVR"], cur: "CAD", tier: "high",
 visa: "Indians need a visitor visa: CAD 100 plus CAD 85 for biometrics. Processing from India can take weeks, so apply early.", vc: "High", vurl: "https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html",
 pay: "Cards and contactless everywhere.",
 cash: "Little cash needed.", cl: 1,
 tip: "15–20% at restaurants (on the pre-tax amount) and for taxis.",
 tax: "GST/HST (5–15% by province) is added at the till; no general tourist refund.",
 go: "Toronto: UP Express from Pearson to downtown (CAD 12.35); TTC and GO accept contactless cards. Vancouver: Canada Line SkyTrain from YVR.",
 ride: "Uber and Lyft.",
 act: "Niagara Falls, Banff and Lake Louise, Jasper, Vancouver and Whistler, Toronto's CN Tower, Montreal and Quebec City. A Parks Canada Discovery Pass covers national parks for a year.",
 best: [6, 7, 8, 9], peak: [7, 8], avoid: [],
 sea: "June–September for the Rockies and lakes; late September for autumn colours; December–March for skiing.",
 hot: "Marriott, Hilton, IHG, Hyatt, Wyndham and Accor (Fairmont) are strong.",
 tips: "Book Banff and Lake Louise hotels months ahead for summer. Prices exclude tax.",
 src: ["https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada.html", "https://www.ttc.ca/Fares-and-passes", "https://www.upexpress.com/en/ways-to-pay/up-express-fares", "https://parks.canada.ca/voyage-travel/admission"] },
{ id: "mx", n: "Mexico", r: "na", ap: ["MEX"], cur: "MXN", tier: "mid",
 visa: "Indians need a Mexican visa, unless you hold a valid multiple-entry visa from the US, Canada, Japan, the UK or a Schengen country, or residence there.", vc: "High", vurl: "https://embamex.sre.gob.mx/india/index.php/es/consulares/traveling-to-mexico",
 pay: "Cards in cities and resorts; markets, street food and small shops are cash.",
 cash: "Moderate cash; withdraw pesos at bank ATMs, not airport exchange counters.", cl: 2,
 tip: "10–15% at restaurants.",
 tax: "No general tourist VAT refund.",
 go: "Mexico City Metro and Metrobus are cheap; use app rides from the airport.",
 ride: "Uber and DiDi.",
 act: "Mexico City's centre and museums, Teotihuacan pyramids, Cancún and Tulum, Chichén Itzá, cenotes, Oaxaca.",
 best: [11, 12, 1, 2, 3, 4], peak: [12, 1, 3], avoid: [9, 10],
 sea: "Dry season November–April; rains from June and hurricane risk on the coasts, highest September–October.",
 hot: "Marriott, Hilton, IHG, Hyatt and Accor; Cancún all-inclusives are often bookable with points.",
 tips: "Pay in pesos, not dollars. Most Indian visitors fly via the US or Europe, so a valid US visa unlocks both trips.",
 src: ["https://embamex.sre.gob.mx/india/index.php/es/consulares/traveling-to-mexico", "https://visitmexico.com/en/pagina/clima", "https://visitmexico.com/en/pagina/movilidad"] },
{ id: "au", n: "Australia", r: "oc", ap: ["SYD", "MEL"], cur: "AUD", tier: "high",
 visa: "Indians need a Visitor visa (subclass 600), applied online; fees start from about AUD 250, so check the official estimator.", vc: "High", vurl: "https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas",
 pay: "Cards and contactless everywhere; many shops add a 1–2% card surcharge, higher on Amex.",
 cash: "Almost no cash needed.", cl: 1,
 tip: "Not expected; 5–10% for great service.",
 tax: "Tourist Refund Scheme: spend AUD 300+ with one business (same ABN) within 60 days of departure; claim at the airport, ideally through the TRS app.",
 go: "Sydney: tap any contactless card (Opal network); the airport train adds a station access fee of about AUD 21. Melbourne: free tram zone in the CBD; SkyBus to the airport.",
 ride: "Uber, DiDi and Ola.",
 act: "Sydney Opera House and Harbour, Blue Mountains, Great Barrier Reef from Cairns, Great Ocean Road, Uluru, Gold Coast theme parks.",
 best: [3, 4, 5, 9, 10, 11], peak: [12, 1], avoid: [],
 sea: "Seasons are reversed: spring (September–November) and autumn (March–May) are ideal; December–January is peak.",
 hot: "Accor is the biggest chain in Australia; Marriott, Hilton, IHG, Hyatt and Taj (Sydney) too.",
 tips: "Use the TRS app to save time at the airport. Buy a Myki or use contactless in Melbourne; check the card surcharge before paying.",
 src: ["https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/visitor-600/tourist-stream-overseas", "https://www.abf.gov.au/entering-and-leaving-australia/tourist-refund-scheme", "https://transportnsw.info/tickets-opal/opal/opal-benefits", "https://www.australia.com/en-in"] },
{ id: "nz", n: "New Zealand", r: "oc", ap: ["AKL"], cur: "NZD", tier: "high",
 visa: "Indians need a Visitor Visa: about NZD 441 plus the NZD 100 International Visitor Levy.", vc: "High", vurl: "https://www.immigration.govt.nz/visas/visitor-visa/",
 pay: "Cards and contactless everywhere; some places add surcharges.",
 cash: "Almost no cash needed.", cl: 1,
 tip: "Not expected.",
 tax: "No tourist GST refund; 15% GST is included in prices.",
 go: "Auckland: AT HOP card or contactless; airport bus to the city. A hire car or campervan is the best way to tour.",
 ride: "Uber.",
 act: "Queenstown adventure sports, Milford Sound, Hobbiton, Rotorua geothermal parks, Tongariro Crossing, Franz Josef glacier.",
 best: [2, 3, 4, 11, 12], peak: [12, 1, 2], avoid: [],
 sea: "Seasons are reversed: summer (December–February) is peak; March–April is mild and quieter; June–August suits skiing.",
 hot: "Accor, IHG, Hilton and Marriott in cities; outside them it's mostly independent motels.",
 tips: "A campervan doubles as your hotel. Drive on the left; an Indian licence in English is accepted for up to 12 months.",
 src: ["https://www.immigration.govt.nz/visas/visitor-visa/", "https://www.customs.govt.nz/personal/travel-to-and-from-nz/duty-free-and-gst-free/", "https://at.govt.nz/bus-train-ferry/fares-and-tickets/", "https://www.newzealand.com/in/"] },
{ id: "qa", n: "Qatar", r: "me", ap: ["DOH"], cur: "QAR", tier: "mid",
 visa: "Visa-free for up to 30 days with a passport valid 6 months, a return ticket, a hotel booked through Discover Qatar and Qatari health insurance (about QAR 50 a month). Check Visit Qatar's tool before you go.", vc: "High", vurl: "https://visitqatar.com/intl-en/plan-your-trip/visas",
 pay: "Cards and contactless widely accepted.",
 cash: "A little cash for souqs.", cl: 1,
 tip: "Optional; about 10% for good service.",
 tax: "No VAT, so no refund.",
 go: "Doha Metro Red Line from Hamad airport; a day pass costs about QAR 6.",
 ride: "Uber and Karwa taxis.",
 act: "Museum of Islamic Art, National Museum, Souq Waqif, desert safari and inland sea, Corniche walk.",
 best: [11, 12, 1, 2, 3], peak: [12, 1, 2], avoid: [6, 7, 8],
 sea: "November–March is pleasant; summer is extremely hot.",
 hot: "Marriott, Accor, IHG, Hilton, Hyatt and Radisson.",
 tips: "A Qatar Airways stopover package can add cheap hotel nights to a long-haul ticket.",
 src: ["https://visitqatar.com/intl-en/plan-your-trip/visas", "https://www.goodreturns.in/classroom/qatar-visa-for-indians-2026-entry-rules-health-insurance-transit-options-011-1515741.html", "https://visitqatar.com/intl-en/plan-your-trip/getting-around/doha-metro", "https://www.karwa.qa/"] },
{ id: "om", n: "Oman", r: "me", ap: ["MCT"], cur: "OMR", tier: "mid",
 visa: "Check the Royal Oman Police eVisa eligibility tool: options depend on your situation, and holders of US, UK or Schengen visas may qualify for easier entry.", vc: "Medium", vurl: "https://evisa.rop.gov.om/visa-eligibility",
 pay: "Cards at hotels, malls and larger restaurants; souqs and small shops prefer cash.",
 cash: "Moderate cash.", cl: 2,
 tip: "5–10% for good service.",
 tax: "5% VAT; no working tourist refund yet.",
 go: "Hire a car to explore (fuel is cheap); Mwasalat buses and taxis in Muscat.",
 ride: "OTaxi and Marhaba in Muscat.",
 act: "Sultan Qaboos Grand Mosque, Mutrah Souq, Wahiba Sands desert camp, Wadi Shab, Nizwa fort, Jebel Shams, dolphin cruises.",
 best: [11, 12, 1, 2, 3], peak: [12, 1, 2], avoid: [6, 7, 8],
 sea: "November–March is pleasant; summer is very hot except in Salalah (monsoon, June–September).",
 hot: "Marriott, Accor, Hilton, IHG, Hyatt and Radisson.",
 tips: "A hire car is cheaper than tours for wadis and forts.",
 src: ["https://evisa.rop.gov.om/visa-eligibility", "https://www.muscatairport.co.om/en/content/to-from", "https://mwasalat.om/", "https://www.experienceoman.om/"] },
{ id: "sa", n: "Saudi Arabia", r: "me", ap: ["RUH", "JED"], cur: "SAR", tier: "mid",
 visa: "Indians aren't on the standard tourist eVisa list; if you hold a valid US, UK or Schengen visa (used once), you may get an eVisa or visa on arrival. Otherwise apply through the embassy.", vc: "High", vurl: "https://www.visitsaudi.com/en/plan-your-trip/visa-regulations",
 pay: "Cards and contactless widely accepted (Mada network locally).",
 cash: "Little cash needed in cities.", cl: 1,
 tip: "Optional; 5–10%.",
 tax: "15% VAT; a tourist refund scheme has been announced but check before relying on it.",
 go: "Riyadh Metro is new; otherwise app rides. Long distances: fly or take the Haramain train between Jeddah, Makkah and Madinah.",
 ride: "Uber, Careem and Jeeny.",
 act: "AlUla and Hegra, Diriyah, Jeddah's Al-Balad, Edge of the World near Riyadh, Red Sea diving.",
 best: [11, 12, 1, 2, 3], peak: [12, 1, 2], avoid: [6, 7, 8],
 sea: "Winter is best; summer is extremely hot. Ramadan dates shift each year.",
 hot: "Marriott, Accor, Hilton, IHG, Hyatt, Radisson and Taj.",
 tips: "AlUla prices spike during winter festivals; book early.",
 src: ["https://www.visitsaudi.com/en/plan-your-trip/visa-regulations", "https://zatca.gov.sa/en/RulesRegulations/VAT/Pages/default.aspx", "https://www.riyadhtransport.com/"] },
{ id: "eg", n: "Egypt", r: "naf", ap: ["CAI"], cur: "EGP", tier: "low",
 visa: "Indians can apply for the official e-Visa before travel (US$30 single entry, US$65 multiple). A visa on arrival is possible only if you also hold a valid US, UK, Schengen, Japan, Canada, Australia or New Zealand visa, or GCC residence.", vc: "High", vurl: "https://visa2egypt.gov.eg/eVisa/FAQ",
 pay: "Cards at hotels and bigger tourist businesses; most daily spend is cash.",
 cash: "High cash use, including small notes for tips (baksheesh).", cl: 3,
 tip: "Baksheesh is expected for guides, drivers, hotel staff and toilet attendants.",
 tax: "No tourist VAT refund in practice.",
 go: "Uber from Cairo airport; Cairo Metro is cheap. Overnight sleeper train or domestic flights to Luxor and Aswan.",
 ride: "Uber and Careem.",
 act: "Giza pyramids and the Grand Egyptian Museum, Luxor's temples and Valley of the Kings, Nile cruise between Luxor and Aswan, Abu Simbel, Red Sea diving at Hurghada or Sharm.",
 best: [11, 12, 1, 2, 3], peak: [12, 1, 2], avoid: [6, 7, 8],
 sea: "October–April is best for sightseeing; summer is very hot.",
 hot: "Marriott, Accor, Hilton, IHG, Hyatt and Radisson in Cairo, Luxor and the Red Sea.",
 tips: "Agree prices before any service. Carry plenty of small notes.",
 src: ["https://visa2egypt.gov.eg/eVisa/FAQ", "https://wise.com/in/blog/egypt-visa-for-indians", "https://www.uber.com/eg/en/", "https://egypt.travel/en"] },
{ id: "jo", n: "Jordan", r: "me", ap: ["AMM"], cur: "JOD", tier: "mid",
 visa: "Visa on arrival costs JOD 40; buying a Jordan Pass before arrival and staying the minimum nights it requires (2 nights per its FAQ) waives it. Check current rules for Indian passports before booking.", vc: "Medium", vurl: "https://moi.gov.jo/en/pages/visa_e_applications",
 pay: "Cards in Amman and at hotels; cash elsewhere.",
 cash: "Moderate cash.", cl: 2,
 tip: "Customary for guides and drivers; about 10% at restaurants if no service charge.",
 tax: "No tourist refund.",
 go: "Hire a car or driver for Petra, Wadi Rum and the Dead Sea; JETT buses link Amman and Petra.",
 ride: "Careem and Uber in Amman.",
 act: "Petra (Petra by Night extra), Wadi Rum desert camps, floating in the Dead Sea, Jerash, Aqaba diving. The Jordan Pass (JOD 70–80) covers 40+ sites.",
 best: [3, 4, 5, 10, 11], peak: [3, 4, 10, 11], avoid: [7, 8],
 sea: "Spring and autumn are ideal; summer is very hot; winter can be cold and wet.",
 hot: "Marriott, Accor, Hilton, Hyatt, IHG and Radisson in Amman, Petra and the Dead Sea.",
 tips: "Buy the Jordan Pass before you fly: it covers the visa fee and Petra entry.",
 src: ["https://moi.gov.jo/en/pages/visa_e_applications", "https://www.jordanpass.jo/contents/Prices.aspx", "https://international.visitjordan.com/"] },
{ id: "ke", n: "Kenya", r: "af", ap: ["NBO"], cur: "KES", tier: "mid",
 visa: "Indians apply for an online Electronic Travel Authorisation (eTA) before travel: US$30. Use only the official site.", vc: "High", vurl: "https://etakenya.go.ke/eligibility",
 pay: "Cards at hotels, lodges and safari operators; M-Pesa runs local payments.",
 cash: "Moderate cash, partly in US dollars, for tips.", cl: 2,
 tip: "Safari guides expect about US$10–20 per traveller a day.",
 tax: "No tourist refund.",
 go: "Lodges arrange road or bush-flight transfers; app rides in Nairobi.",
 ride: "Uber and Bolt.",
 act: "Masai Mara (Great Migration, July–October), Amboseli with Kilimanjaro views, Nairobi National Park and Giraffe Centre, Diani beach.",
 best: [1, 2, 7, 8, 9, 10], peak: [7, 8, 9, 12], avoid: [4, 5],
 sea: "July–October for the migration; January–February is also good; April–May is the long rains.",
 hot: "Marriott, Hilton, Radisson, Accor and Hyatt in Nairobi; safari lodges are mostly independent.",
 tips: "Compare safari packages including park fees, which can be US$100–200 a day.",
 src: ["https://etakenya.go.ke/eligibility", "https://masaimara.ke/entry-fees/", "https://magicalkenya.com/"] },
{ id: "za", n: "South Africa", r: "saf", ap: ["JNB"], cur: "ZAR", tier: "mid",
 visa: "Indians need a visitor visa through VFS. The visa fee is waived for Indians; you pay only the VFS fee (about ₹2,040 in Delhi and Mumbai). Allow at least 5–7 working days.", vc: "High", vurl: "https://www.dha.gov.za/index.php/immigration-services/types-of-visas",
 pay: "Cards and contactless widely accepted.",
 cash: "Some cash for tips and petrol-station attendants.", cl: 2,
 tip: "10–15% at restaurants; tip petrol attendants and car guards.",
 tax: "VAT refund on goods over R250 taken out of the country; claim at the airport.",
 go: "Gautrain from Johannesburg airport; Uber in cities. Self-drive suits the Garden Route and Kruger.",
 ride: "Uber and Bolt.",
 act: "Cape Town and Table Mountain, Cape Winelands, Kruger safari, the Garden Route, Robben Island, penguins at Boulders Beach.",
 best: [4, 5, 9, 10, 11], peak: [12, 1], avoid: [],
 sea: "June–September is best for Kruger game viewing; October–April for Cape Town beaches.",
 hot: "Marriott (Protea), Accor, IHG, Hilton, Hyatt, Radisson and Taj Cape Town.",
 tips: "The rand is weak against the rupee, so dining and wine are great value.",
 src: ["https://www.dha.gov.za/index.php/immigration-services/types-of-visas", "https://www.vfsglobal.com/one-pager/southafrica/india/english/index.html", "https://www.sars.gov.za/types-of-tax/value-added-tax/vat-refunds-for-tourists-and-foreign-enterprises/", "https://www.southafrica.net/gl/en/travel/article/the-best-time-to-visit-south-africa"] },
{ id: "mu", n: "Mauritius", r: "saf", ap: ["MRU"], cur: "MUR", tier: "mid",
 visa: "Indians get a free visa on arrival with a return ticket, accommodation and enough funds.", vc: "High", vurl: "https://passport.govmu.org/passport/?page_id=605",
 pay: "Cards at hotels and bigger businesses; cash for markets and buses.",
 cash: "Some cash.", cl: 2,
 tip: "Optional; tip for good service.",
 tax: "VAT refund on eligible goods through tax-free shops, claimed at the airport.",
 go: "Prebook an airport transfer or hire a car; buses are cheap but slow.",
 ride: "Few apps; use taxis or hotel transfers.",
 act: "Le Morne and Île aux Cerfs beaches, Black River Gorges, Chamarel Seven Coloured Earth, dolphin and snorkelling trips, Grand Bassin (Ganga Talao).",
 best: [5, 6, 9, 10, 11], peak: [12, 1, 4], avoid: [2],
 sea: "May–November is cooler and drier; December–April is hot and humid, with cyclone risk.",
 hot: "Marriott, Accor, Hilton, IHG, Radisson and Taj; many all-inclusive resorts.",
 tips: "Half-board or all-inclusive deals often beat paying for meals at resorts.",
 src: ["https://passport.govmu.org/passport/?page_id=605", "https://www.mra.mu/download/VATLeafletNo10.pdf", "https://www.tourism-mauritius.mu/"] },
{ id: "sc", n: "Seychelles", r: "af", ap: ["SEZ"], cur: "SCR", tier: "high",
 visa: "No visa for Indians: a free visitor's permit on arrival, but you must get a Travel Authorisation online before you fly.", vc: "High", vurl: "https://seychelles.govtas.com/en",
 pay: "Cards at hotels and operators; cash for taxis and small shops.",
 cash: "Some cash.", cl: 2,
 tip: "Appreciated, not mandatory.",
 tax: "No tourist refund.",
 go: "Ferries or short flights between Mahé, Praslin and La Digue; taxis are pricey, buses cheap.",
 ride: "None; use taxis.",
 act: "Anse Source d'Argent on La Digue (by bicycle), Vallée de Mai on Praslin, snorkelling, island hopping.",
 best: [4, 5, 10, 11], peak: [12, 1, 7, 8], avoid: [],
 sea: "April–May and October–November are calmest.",
 hot: "Marriott, Hilton, Four Seasons, Hyatt and Kempinski; plenty of guesthouses.",
 tips: "Stay on Praslin or La Digue to save on day-trip ferries.",
 src: ["https://seychelles.govtas.com/en", "https://www.ics.gov.sc/permits/visitors-permit", "https://seychelles.com/"] },
{ id: "tr", n: "Turkey", r: "eu", ap: ["IST"], cur: "TRY", tier: "low",
 visa: "Indians need a visa. The online e-Visa works only if you hold a valid US, UK, Schengen or Ireland visa or residence permit; otherwise apply at the Turkish mission or VFS.", vc: "High", vurl: "https://www.evisa.gov.tr/en/apply/",
 pay: "Cards are widely accepted in cities; contactless common. Keep lira for bazaars and small shops.",
 cash: "Moderate cash. Prices change fast with inflation; withdraw at bank ATMs and avoid Euronet.", cl: 2,
 tip: "5–10% at restaurants; round up taxis.",
 tax: "VAT refund at participating shops; get a tax-free invoice and validate at customs.",
 go: "Istanbulkart for metro, trams, buses and ferries. From Istanbul Airport take the M11 metro or Havaist bus.",
 ride: "BiTaksi and Uber (taxis).",
 act: "Hagia Sophia and the Blue Mosque, Topkapı Palace, Bosphorus ferry, Grand Bazaar, Cappadocia balloons, Pamukkale, Ephesus, Antalya's coast. The Museum Pass Istanbul saves queues and money.",
 best: [4, 5, 9, 10], peak: [6, 7, 8], avoid: [],
 sea: "Spring and autumn are ideal; summer is hot and busy on the coast.",
 hot: "Marriott, Hilton, IHG, Accor, Radisson and Wyndham, with many hotels in Istanbul and Antalya.",
 tips: "Turkish Airlines flies from Delhi and Mumbai; its own award to Istanbul is 25,000 miles in economy. Use public ferries instead of tour cruises on the Bosphorus.",
 src: ["https://www.evisa.gov.tr/en/apply/", "https://istanbulkart.istanbul/", "https://hava.ist/", "https://muze.gov.tr/", "https://www.globalblue.com/tax-free-shopping/turkey"] },
{ id: "cz", n: "Czech Republic", r: "eu", ap: ["PRG"], cur: "CZK", tier: "low",
 visa: "Indians need a Schengen visa: €90 for adults (€45 for ages 6–11).", vc: "High", vurl: "https://mzv.gov.cz/newdelhi/en/ko/consular_and_visa_fees/index.mobi",
 pay: "Cards and contactless widely accepted; prices are in koruna (CZK), not euros.",
 cash: "Some cash for small places.", cl: 2,
 tip: "About 10% at restaurants.",
 tax: "VAT refund on purchases over CZK 2,001 per shop.",
 go: "Prague transport: buy cheaper tickets in the PID Lítačka app (24-hour CZK 140, 72-hour CZK 340). Bus and metro from the airport.",
 ride: "Uber and Bolt.",
 act: "Prague Castle, Charles Bridge, Old Town Square and the Astronomical Clock, Vltava river cruise, Český Krumlov, Karlovy Vary.",
 best: [5, 6, 9, 10], peak: [6, 7, 8, 12], avoid: [1, 2],
 sea: "Spring and early autumn are best; December brings Christmas markets.",
 hot: "Marriott, Hilton, IHG, Accor and Radisson in Prague.",
 tips: "Don't change money on the street or at Euronet ATMs. Always pay in CZK.",
 src: ["https://mzv.gov.cz/newdelhi/en/ko/consular_and_visa_fees/index.mobi", "https://prague.eu/en/public-transport/", "https://www.globalblue.com/en/shoppers/how-to-shop-tax-free/destinations/czech-republic", "https://www.visitczechia.com/en-us/travel-info"] },
{ id: "hu", n: "Hungary", r: "eu", ap: ["BUD"], cur: "HUF", tier: "low",
 visa: "Indians need a Schengen visa through VFS: €90 for adults.", vc: "High", vurl: "https://visa.vfsglobal.com/ind/en/hun",
 pay: "Cards and contactless widely accepted in Budapest; prices in forint (HUF).",
 cash: "Some cash.", cl: 2,
 tip: "10–15% if service isn't included.",
 tax: "VAT refund on qualifying purchases at tax-free shops (VAT is 27%).",
 go: "100E airport bus to the centre; Budapest transport passes or contactless tickets via the BudapestGO app.",
 ride: "Bolt.",
 act: "Parliament, Buda Castle and Fisherman's Bastion, Széchenyi and Gellért thermal baths, Danube night cruise, ruin bars.",
 best: [4, 5, 9, 10], peak: [6, 7, 8, 12], avoid: [1, 2],
 sea: "Spring and autumn are pleasant; December has Christmas markets.",
 hot: "Marriott, Hilton, IHG, Accor and Radisson.",
 tips: "Pay in forint, not euros. Compare a Budapest Card with single tickets.",
 src: ["https://visa.vfsglobal.com/ind/en/hun", "https://www.bkk.hu/en/", "https://visitbudapest.travel/"] },
{ id: "hr", n: "Croatia", r: "eu", ap: ["ZAG", "DBV"], cur: "EUR", tier: "mid",
 visa: "Indians need a Schengen visa (Croatia is in Schengen): €90 for adults.", vc: "High", vurl: "https://mvep.gov.hr/services-for-citizens/consular-information/visas/visa-fees/22806",
 pay: "Cards and contactless widely accepted.",
 cash: "Some small euro notes for islands and markets.", cl: 2,
 tip: "About 10% for good service.",
 tax: "VAT refund on purchases over €100 per shop, validated at customs.",
 go: "Airport buses in Zagreb, Split and Dubrovnik; Jadrolinija ferries and catamarans between islands.",
 ride: "Uber and Bolt in cities.",
 act: "Dubrovnik city walls, Plitvice Lakes, Krka waterfalls, Split's Diocletian's Palace, Hvar island hopping.",
 best: [5, 6, 9, 10], peak: [7, 8], avoid: [1, 2],
 sea: "May–June and September are warm and less crowded; July–August is peak; many coastal places close in winter.",
 hot: "Marriott, Hilton, Radisson and Accor, mostly in Zagreb, Split and Dubrovnik.",
 tips: "Buy Dubrovnik city-walls tickets online and go early. Book Plitvice timed entry ahead in summer.",
 src: ["https://mvep.gov.hr/services-for-citizens/consular-information/visas/visa-fees/22806", "https://www.globalblue.com/en/shoppers/how-to-shop-tax-free/destinations/croatia", "https://croatia.hr/en-gb"] },
{ id: "is", n: "Iceland", r: "eu", ap: ["KEF"], cur: "ISK", tier: "high",
 visa: "Indians need a Schengen visa: €90 for adults; apply for Iceland if it is your main destination.", vc: "High", vurl: "https://island.is/en/get-a-visa",
 pay: "Cards everywhere, even for small amounts. Use a card with a PIN for unattended fuel pumps.",
 cash: "Almost no cash needed.", cl: 1,
 tip: "Not expected.",
 tax: "VAT refund on receipts of ISK 12,000 or more; validate at Keflavík before check-in.",
 go: "Flybus or Strætó bus 55 from Keflavík; a hire car is the best way to see the country.",
 ride: "Taxis only; no main ride apps.",
 act: "Golden Circle, the South Coast's waterfalls and black-sand beach, Blue Lagoon or Sky Lagoon, Northern Lights (September–March), glacier hikes, whale watching.",
 best: [6, 7, 8, 9, 2, 3], peak: [6, 7, 8], avoid: [12, 1],
 sea: "Summer has the midnight sun and easy driving; September–March is for the Northern Lights, with short days and tough roads in deep winter.",
 hot: "Hilton, Marriott (Edition) and Radisson in Reykjavík; Icelandair and Keahotels elsewhere. Rooms are expensive, so points save a lot.",
 tips: "Buy alcohol at the airport duty-free on arrival. Supermarket food (Bónus, Krónan) saves a fortune.",
 src: ["https://island.is/en/get-a-visa", "https://www.straeto.is/en/route-planner/bus-kefairport", "https://www.skatturinn.is/english/individuals/customs-matters/travelling-to-iceland/tax-free-vat-refund/", "https://www.visiticeland.com/"] }
];
AIRPORTS.PNH || (AIRPORTS.PNH = [ 11.55, 104.84, "KH", "AS" ]);
[ [ "MNL", "Manila", "sea", "low" ], [ "PNH", "Phnom Penh", "sea", "low" ], [ "PVG", "Shanghai", "ea", "mid" ], [ "ALA", "Almaty", "cau", "low" ], [ "GYD", "Baku", "cau", "low" ], [ "TBS", "Tbilisi", "cau", "low" ], [ "MEX", "Mexico City", "na", "mid" ], [ "CAI", "Cairo", "naf", "low" ], [ "AMM", "Amman", "me", "mid" ], [ "RUH", "Riyadh", "me", "mid" ], [ "JED", "Jeddah", "me", "mid" ], [ "KEF", "Reykjavík", "eu", "high" ], [ "OSL", "Oslo", "eu", "high" ], [ "ZAG", "Zagreb", "eu", "mid" ], [ "DBV", "Dubrovnik", "eu", "mid" ], [ "PRG", "Prague", "eu", "low" ], [ "BUD", "Budapest", "eu", "low" ], [ "LIS", "Lisbon", "eu", "mid" ], [ "PBH", "Paro", "sa", "mid" ] ].forEach((d => AW_DEST.some((x => x[0] === d[0])) || AW_DEST.push(d)));
AW_REGION.cau = "Central Asia and the Caucasus", AW_REGION.naf = "North Africa", AW_CH.tkPart.naf = [ 4e4, 75e3 ];
const TGX = {
 ae: { cities: [ [ "Dubai", "Skyline, beaches, malls, desert safaris" ], [ "Abu Dhabi", "Grand Mosque, Louvre, Yas Island parks" ], [ "Ras Al Khaimah", "Mountains, Jebel Jais zipline, quieter resorts" ] ], dom: "Dubai Metro and buses (nol card); intercity buses link Dubai and Abu Dhabi (about 2 hours, roughly AED 25–35); app taxis everywhere.", c: [ 9e3, 5500 ], vf: 7e3, days: 5 },
 th: { cities: [ [ "Bangkok", "Temples, food, shopping" ], [ "Phuket", "Beaches and island tours" ], [ "Krabi", "Railay, Phi Phi and limestone cliffs" ], [ "Chiang Mai", "Old city temples, night markets, elephant sanctuaries" ] ], dom: "Cheap domestic flights on Thai AirAsia, Thai Lion, Nok Air and Thai Airways; overnight trains Bangkok–Chiang Mai; ferries and speedboats between islands.", c: [ 4500, 3e3 ], vf: 0, days: 6 },
 sg: { cities: [ [ "Singapore", "Marina Bay, Sentosa, Gardens by the Bay, hawker food" ] ], dom: "MRT and buses with your contactless card; add a side trip to Bintan or Batam by ferry, or Malaysia by bus.", c: [ 14e3, 6e3 ], vf: 3e3, days: 4 },
 my: { cities: [ [ "Kuala Lumpur", "Petronas Towers, Batu Caves, food streets" ], [ "Penang", "George Town heritage and hawker food" ], [ "Langkawi", "Duty-free island, beaches, SkyCab" ], [ "Malacca", "Colonial old town" ] ], dom: "AirAsia, Batik Air and Malaysia Airlines for domestic flights; ETS fast trains on the west coast; buses are cheap and comfortable.", c: [ 5e3, 3e3 ], vf: 3e3, vn: "Visa-free entry ends on 31 December 2026; the eVisa fee from 2027 is an estimate until Malaysia publishes it.", days: 5 },
 id: { cities: [ [ "Ubud", "Rice terraces, temples, yoga" ], [ "Seminyak and Canggu", "Beach clubs, cafés, surfing" ], [ "Uluwatu", "Cliff temples and beaches" ], [ "Nusa Penida", "Day trip for cliffs and snorkelling" ] ], dom: "Hire a car with driver by the day (about IDR 600,000–800,000); fast boats to Nusa Penida and the Gili Islands; domestic flights on Garuda, Lion Air and Citilink to Lombok, Labuan Bajo and Java.", c: [ 6e3, 3e3 ], vf: 3500, days: 6 },
 vn: { cities: [ [ "Hanoi", "Old Quarter, street food, base for Ha Long Bay" ], [ "Ha Long Bay or Ninh Binh", "Overnight cruise or limestone river valleys" ], [ "Hoi An and Da Nang", "Lantern town and beaches" ], [ "Ho Chi Minh City", "Markets, history, Mekong Delta trips" ] ], dom: "Cheap domestic flights on VietJet and Vietnam Airlines; sleeper trains along the coast; limousine vans between Hanoi and Ha Long or Ninh Binh.", c: [ 3500, 2500 ], vf: 2100, days: 8 },
 lk: { cities: [ [ "Colombo", "City, food, shopping" ], [ "Kandy", "Temple of the Tooth, hill country gateway" ], [ "Ella and Nuwara Eliya", "Tea country and the scenic train" ], [ "Galle", "Fort town and south-coast beaches" ], [ "Sigiriya", "Rock fortress and cultural triangle" ] ], dom: "Hire a car and driver for a loop (about USD 50–70 a day); scenic trains Kandy–Ella (book reserved seats); domestic flights are few.", c: [ 4500, 2500 ], vf: 0, days: 7 },
 mv: { cities: [ [ "North and South Malé atolls", "Speedboat-reachable resorts, lower transfer cost" ], [ "Baa and Ari atolls", "Mantas, whale sharks; seaplane access" ], [ "Maafushi", "Local-island guesthouses for a budget stay" ] ], dom: "Speedboat, seaplane or domestic flight plus boat from Malé; public ferries to local islands are very cheap but slow.", c: [ 25e3, 6e3 ], vf: 0, xt: [ "Resort transfers (ferry, speedboat or seaplane)", [ 1500, 15e3, 6e4 ] ], days: 4 },
 np: { cities: [ [ "Kathmandu", "Durbar Squares, stupas, Thamel" ], [ "Pokhara", "Lakeside, paragliding, Annapurna views" ], [ "Chitwan", "Jungle safari" ], [ "Nagarkot", "Himalayan sunrise" ] ], dom: "Short domestic flights (Buddha Air, Yeti) to Pokhara and Lukla; tourist buses Kathmandu–Pokhara (about 7 hours); hired cars for flexibility.", c: [ 3500, 2e3 ], vf: 0, days: 5 },
 bt: { cities: [ [ "Paro", "Tiger's Nest hike" ], [ "Thimphu", "Capital, Buddha Dordenma" ], [ "Punakha", "Dzong, Dochula Pass" ], [ "Phobjikha", "Glacial valley, black-necked cranes" ] ], dom: "Road travel by hired car and driver; Phuentsholing to Thimphu is about 5–6 hours. Domestic flights are limited.", c: [ 6e3, 4200 ], vf: 0, days: 5 },
 jp: { cities: [ [ "Tokyo", "Neighbourhoods, food, Disney, day trips" ], [ "Kyoto", "Temples, geisha district, gardens" ], [ "Osaka", "Street food, Universal Studios, Nara day trip" ], [ "Hakone or Fuji Five Lakes", "Mount Fuji views, onsen" ], [ "Hiroshima and Miyajima", "Peace Memorial, island shrine" ] ], dom: "Shinkansen bullet trains (Tokyo–Kyoto about 2h15, roughly ¥14,000); compare a JR Pass with single tickets. Low-cost flights on Peach, Jetstar Japan and Skymark for Hokkaido and Okinawa.", c: [ 11e3, 6500 ], vf: 1500, days: 8 },
 kr: { cities: [ [ "Seoul", "Palaces, markets, K-culture" ], [ "Busan", "Beaches, seafood, Gamcheon village" ], [ "Jeju", "Volcanic island, beaches, hikes" ], [ "Gyeongju", "Ancient capital, temples" ] ], dom: "KTX high-speed trains (Seoul–Busan about 2h30); cheap domestic flights to Jeju on Jeju Air, T'way and Korean Air; express buses everywhere.", c: [ 8e3, 5e3 ], vf: 4500, days: 6 },
 hk: { cities: [ [ "Hong Kong Island", "Peak, Central, Star Ferry" ], [ "Kowloon", "Markets, harbour views, food" ], [ "Lantau", "Big Buddha, Disneyland, Tai O" ], [ "Macau (side trip)", "Ferry or bridge bus, casinos and old town" ] ], dom: "MTR covers everything; ferries or the bridge bus to Macau (about an hour); high-speed rail to Shenzhen and Guangzhou (China visa needed).", c: [ 12e3, 6e3 ], vf: 0, days: 4 },
 tw: { cities: [ [ "Taipei", "Taipei 101, night markets, hot springs" ], [ "Jiufen and Shifen", "Old town and sky lanterns" ], [ "Taichung and Sun Moon Lake", "Lakes and tea" ], [ "Kaohsiung", "Harbour city, south" ] ], dom: "High-speed rail Taipei–Kaohsiung in about 1h30; TRA trains and buses for the east coast.", c: [ 7e3, 4e3 ], vf: 3e3, days: 5 },
 ph: { cities: [ [ "Manila", "Intramuros, food, gateway" ], [ "El Nido and Coron (Palawan)", "Island hopping, lagoons" ], [ "Boracay", "White Beach, water sports" ], [ "Cebu and Bohol", "Whale sharks, waterfalls, Chocolate Hills" ] ], dom: "Domestic flights on Cebu Pacific, Philippine Airlines and AirAsia are the only practical way between islands; ferries for short hops.", c: [ 5e3, 3e3 ], vf: 0, days: 7 },
 kh: { cities: [ [ "Siem Reap", "Angkor temples" ], [ "Phnom Penh", "Royal Palace, history museums" ], [ "Kampot and Kep", "Pepper farms, coast" ] ], dom: "Buses and minivans between cities (Phnom Penh–Siem Reap about 6 hours); short domestic flights; tuk-tuks in town.", c: [ 3500, 2500 ], vf: 2600, days: 4 },
 cn: { cities: [ [ "Beijing", "Great Wall, Forbidden City" ], [ "Shanghai", "Bund, modern skyline, Disney" ], [ "Xi'an", "Terracotta Army" ], [ "Chengdu", "Pandas, Sichuan food" ], [ "Guilin and Yangshuo", "River scenery" ] ], dom: "High-speed trains link almost every city (Beijing–Shanghai about 4h30); book in the 12306 app or Trip.com. Domestic flights are plentiful.", c: [ 7e3, 4500 ], vf: 3500, days: 8 },
 kz: { cities: [ [ "Almaty", "Mountains, lakes, cafés" ], [ "Astana", "Futuristic capital" ], [ "Charyn Canyon and Kolsai Lakes", "Day or overnight trips from Almaty" ] ], dom: "Air Astana and FlyArystan domestic flights; Talgo trains Almaty–Astana; tours or hired cars for canyons and lakes.", c: [ 6e3, 3500 ], vf: 0, days: 5 },
 az: { cities: [ [ "Baku", "Old City, Flame Towers, seaside boulevard" ], [ "Gobustan and Absheron", "Mud volcanoes, fire mountain" ], [ "Sheki", "Mountain town, Khan's Palace" ] ], dom: "Day tours or Bolt for nearby sights; trains and buses to Sheki and Ganja.", c: [ 6e3, 3500 ], vf: 2500, days: 4 },
 ge: { cities: [ [ "Tbilisi", "Old town, sulphur baths" ], [ "Kazbegi", "Mountains and Gergeti church" ], [ "Kakheti (Sighnaghi)", "Wine region" ], [ "Batumi", "Black Sea resort" ] ], dom: "Marshrutka minibuses and shared taxis; trains Tbilisi–Batumi; private drivers are affordable for day trips.", c: [ 4500, 3e3 ], vf: 1800, days: 6 },
 gb: { cities: [ [ "London", "Museums, royal sights, theatre" ], [ "Edinburgh", "Castle, Royal Mile, festivals" ], [ "Scottish Highlands", "Loch Ness, Skye" ], [ "Bath and the Cotswolds", "Roman baths, villages" ], [ "Manchester or Liverpool", "Football, music" ] ], dom: "Trains between cities (book advance fares; a Railcard cuts a third); coaches (National Express, Megabus) are cheapest; domestic flights to Scotland on easyJet and BA.", c: [ 16e3, 8e3 ], vf: 16e3, vn: "£135 for up to six months, from 8 April 2026.", days: 7 },
 fr: { cities: [ [ "Paris", "Eiffel Tower, Louvre, Montmartre" ], [ "Nice and the Riviera", "Beaches, Monaco day trip" ], [ "Lyon", "Food capital" ], [ "Loire Valley", "Châteaux" ], [ "Mont-Saint-Michel", "Island abbey" ] ], dom: "TGV high-speed trains (Paris–Nice about 6 hours, Paris–Lyon 2 hours); book Ouigo for low fares; low-cost flights within Europe.", c: [ 15e3, 8e3 ], vf: 11500, vn: "€90 Schengen fee plus the VFS service charge.", days: 7 },
 it: { cities: [ [ "Rome", "Colosseum, Vatican" ], [ "Florence", "Renaissance art, Tuscany day trips" ], [ "Venice", "Canals (check access-fee days)" ], [ "Amalfi Coast", "Cliff villages" ], [ "Milan and Lake Como", "Fashion, lakes" ] ], dom: "Frecciarossa and Italo fast trains (Rome–Florence about 1h30, Florence–Venice about 2 hours); regional trains are cheap; buses and ferries on the Amalfi Coast.", c: [ 12e3, 7e3 ], vf: 11500, days: 8 },
 es: { cities: [ [ "Barcelona", "Gaudí, beaches" ], [ "Madrid", "Museums, nightlife" ], [ "Seville and Granada", "Andalusian palaces, flamenco" ], [ "Valencia", "Paella, City of Arts" ], [ "Ibiza or Mallorca", "Islands" ] ], dom: "AVE, Ouigo and Iryo high-speed trains (Madrid–Barcelona about 2h30); cheap Vueling and Ryanair flights to the islands.", c: [ 11e3, 6500 ], vf: 11500, days: 7 },
 ch: { cities: [ [ "Zurich", "Lake and old town" ], [ "Lucerne", "Titlis, Pilatus, lake" ], [ "Interlaken", "Jungfraujoch, adventure" ], [ "Zermatt", "Matterhorn" ], [ "Geneva and Montreux", "Lake Geneva" ] ], dom: "Trains go everywhere on time; the Swiss Travel Pass or Half Fare Card cuts costs; scenic trains (Glacier Express, Bernina) need seat reservations.", c: [ 2e4, 1e4 ], vf: 11500, days: 6 },
 de: { cities: [ [ "Berlin", "History, museums, nightlife" ], [ "Munich", "Bavarian culture, Neuschwanstein trip" ], [ "Frankfurt and the Rhine", "Castles, wine" ], [ "Hamburg", "Port city" ], [ "Black Forest", "Forests and villages" ] ], dom: "ICE trains between cities (book Sparpreis early); the Deutschlandticket covers regional trains and city transport; FlixBus is cheapest.", c: [ 11e3, 7e3 ], vf: 11500, days: 6 },
 nl: { cities: [ [ "Amsterdam", "Canals, museums" ], [ "Rotterdam", "Modern architecture" ], [ "Zaanse Schans and Giethoorn", "Windmills, canal village" ], [ "Keukenhof (spring)", "Tulips" ] ], dom: "Trains everywhere with contactless OVpay; short distances; easy add-on to Belgium by train.", c: [ 15e3, 8e3 ], vf: 11500, days: 4 },
 at: { cities: [ [ "Vienna", "Palaces, music, cafés" ], [ "Salzburg", "Mozart, Sound of Music" ], [ "Hallstatt", "Lakeside village" ], [ "Innsbruck", "Alps" ] ], dom: "ÖBB Railjet trains (Vienna–Salzburg about 2h30); Westbahn is cheaper; Postbus for lakes and villages.", c: [ 11e3, 7e3 ], vf: 11500, days: 5 },
 gr: { cities: [ [ "Athens", "Acropolis, Plaka" ], [ "Santorini", "Caldera sunsets" ], [ "Mykonos", "Beaches, nightlife" ], [ "Crete", "Beaches, Knossos" ], [ "Meteora", "Monasteries on rocks" ] ], dom: "Ferries between islands (book in summer); short flights on Aegean and Sky Express; trains or buses to Meteora.", c: [ 1e4, 6e3 ], vf: 11500, days: 7 },
 pt: { cities: [ [ "Lisbon", "Hills, trams, Belém" ], [ "Sintra", "Palaces (day trip)" ], [ "Porto", "Port wine, Douro Valley" ], [ "Algarve", "Beaches and cliffs" ] ], dom: "Alfa Pendular trains Lisbon–Porto about 3 hours; buses to the Algarve; hire a car for the coast.", c: [ 9e3, 5500 ], vf: 11500, days: 6 },
 tr: { cities: [ [ "Istanbul", "Mosques, bazaars, Bosphorus" ], [ "Cappadocia", "Balloons, cave hotels" ], [ "Pamukkale", "Travertine terraces" ], [ "Antalya", "Turquoise coast" ], [ "Ephesus (Izmir)", "Roman ruins" ] ], dom: "Cheap domestic flights on Turkish Airlines, AJet and Pegasus (Istanbul–Cappadocia about 1h15); overnight buses are comfortable.", c: [ 6e3, 4e3 ], vf: 7e3, days: 7 },
 cz: { cities: [ [ "Prague", "Castle, old town, beer" ], [ "Český Krumlov", "Fairytale town" ], [ "Karlovy Vary", "Spa town" ] ], dom: "Trains and RegioJet buses are cheap; easy links to Vienna and Budapest.", c: [ 7e3, 4500 ], vf: 11500, days: 4 },
 hu: { cities: [ [ "Budapest", "Parliament, thermal baths, Danube" ], [ "Szentendre", "Artists' village day trip" ], [ "Lake Balaton", "Summer lake resort" ] ], dom: "Trains and FlixBus; Budapest pairs well with Vienna and Prague by train.", c: [ 7e3, 4500 ], vf: 11500, days: 4 },
 hr: { cities: [ [ "Dubrovnik", "Old town walls" ], [ "Split", "Diocletian's Palace, island gateway" ], [ "Hvar", "Island nightlife and beaches" ], [ "Plitvice Lakes", "Waterfalls" ], [ "Zagreb", "Capital" ] ], dom: "Buses along the coast; Jadrolinija and catamaran ferries to islands; hire a car for Plitvice.", c: [ 1e4, 6e3 ], vf: 11500, days: 6 },
 is: { cities: [ [ "Reykjavík", "Base, Blue Lagoon nearby" ], [ "Golden Circle", "Geysers, waterfalls" ], [ "South Coast (Vík)", "Black-sand beach, glaciers" ], [ "Jökulsárlón", "Glacier lagoon" ] ], dom: "Hire a car (4x4 in winter) for the Ring Road; otherwise guided tours from Reykjavík; domestic flights to Akureyri.", c: [ 22e3, 11e3 ], vf: 11500, days: 6 },
 no: { cities: [ [ "Oslo", "Museums, fjord" ], [ "Bergen", "Fjord gateway" ], [ "Flåm", "Railway and fjord cruise" ], [ "Tromsø", "Northern Lights" ], [ "Lofoten", "Dramatic islands" ] ], dom: "Vy trains (Oslo–Bergen about 7 hours, scenic); Norwegian, SAS and Widerøe domestic flights for the north; Hurtigruten coastal ferries.", c: [ 18e3, 11e3 ], vf: 11500, days: 7 },
 fi: { cities: [ [ "Helsinki", "Design, saunas, Suomenlinna" ], [ "Rovaniemi", "Santa Claus Village, huskies" ], [ "Levi or Saariselkä", "Northern Lights, igloos" ] ], dom: "Night trains Helsinki–Rovaniemi (Santa Claus Express); Finnair domestic flights to Lapland.", c: [ 12e3, 7500 ], vf: 11500, days: 5 },
 us: { cities: [ [ "New York", "Manhattan, museums, Broadway" ], [ "San Francisco", "Golden Gate, Napa trips" ], [ "Los Angeles", "Hollywood, beaches" ], [ "Las Vegas", "Shows, Grand Canyon trips" ], [ "Orlando", "Disney and Universal" ] ], dom: "Domestic flights on Southwest, United, Delta, American and JetBlue; Amtrak on the north-east corridor; hire a car for parks and the west.", c: [ 18e3, 9e3 ], vf: 16e3, vn: "US$185 application fee. A US$250 visa integrity fee, charged when the visa is issued, has started at some consulates; budget for it.", days: 10 },
 ca: { cities: [ [ "Toronto", "CN Tower, Niagara trip" ], [ "Vancouver", "Mountains meet sea, Whistler" ], [ "Banff and Lake Louise", "Rockies" ], [ "Montreal and Quebec City", "French-Canadian culture" ] ], dom: "Air Canada, WestJet, Porter and Flair domestic flights; VIA Rail for scenic trips; hire a car for the Rockies.", c: [ 15e3, 8e3 ], vf: 11500, days: 9 },
 mx: { cities: [ [ "Mexico City", "Museums, food, Teotihuacan" ], [ "Cancún and Tulum", "Beaches, cenotes, Mayan ruins" ], [ "Oaxaca", "Food and culture" ], [ "Guadalajara", "Tequila country" ] ], dom: "Low-cost flights on Volaris, Viva Aerobus and Aeroméxico; ADO buses on the Yucatán; Tren Maya in the south-east.", c: [ 7e3, 4500 ], vf: 0, days: 7 },
 au: { cities: [ [ "Sydney", "Harbour, beaches, Blue Mountains" ], [ "Melbourne", "Laneways, Great Ocean Road" ], [ "Cairns", "Great Barrier Reef, rainforest" ], [ "Gold Coast and Brisbane", "Theme parks, beaches" ], [ "Uluru", "Red centre" ] ], dom: "Long distances: fly Qantas, Virgin Australia or Jetstar (Sydney–Melbourne about 1h30); hire a car for the Great Ocean Road.", c: [ 14e3, 8e3 ], vf: 14e3, days: 10 },
 nz: { cities: [ [ "Auckland", "City, harbour, Waiheke" ], [ "Rotorua", "Geothermal parks, Māori culture" ], [ "Queenstown", "Adventure, Milford Sound" ], [ "Wellington", "Capital, food" ] ], dom: "Air New Zealand and Jetstar domestic flights; InterIslander ferry; campervans and hire cars are the classic way to tour.", c: [ 13e3, 8e3 ], vf: 23e3, vn: "From NZ$441, which includes the NZ$100 visitor levy.", days: 10 },
 qa: { cities: [ [ "Doha", "Museums, Souq Waqif, Corniche" ], [ "Inland Sea (Khor Al Adaid)", "Desert and dunes" ] ], dom: "Doha Metro and Karwa buses; desert trips by tour.", c: [ 1e4, 5e3 ], vf: 1e3, days: 3 },
 om: { cities: [ [ "Muscat", "Grand Mosque, Mutrah" ], [ "Nizwa and Jebel Akhdar", "Forts, mountains" ], [ "Wahiba Sands", "Desert camp" ], [ "Salalah (June–Sept)", "Monsoon greenery" ] ], dom: "Hire a car (fuel is cheap); Oman Air and SalamAir to Salalah; Mwasalat intercity buses.", c: [ 8e3, 5e3 ], vf: 4500, days: 5 },
 sa: { cities: [ [ "Riyadh", "Diriyah, Edge of the World" ], [ "AlUla", "Hegra tombs, desert canyons" ], [ "Jeddah", "Al-Balad old town, Red Sea" ] ], dom: "Saudia, flynas and flyadeal domestic flights; Haramain high-speed train Jeddah–Makkah–Madinah; hire a car in AlUla.", c: [ 1e4, 5500 ], vf: 12e3, days: 5 },
 eg: { cities: [ [ "Cairo and Giza", "Pyramids, Grand Egyptian Museum" ], [ "Luxor", "Temples, Valley of the Kings" ], [ "Aswan and Abu Simbel", "Nile, temples" ], [ "Hurghada or Sharm El Sheikh", "Red Sea diving" ] ], dom: "EgyptAir domestic flights; sleeper train Cairo–Luxor–Aswan; Nile cruises Luxor–Aswan (3–4 nights).", c: [ 5e3, 3e3 ], vf: 2600, days: 7 },
 jo: { cities: [ [ "Amman", "Citadel, food" ], [ "Petra", "Rose-red city" ], [ "Wadi Rum", "Desert camps" ], [ "Dead Sea", "Floating, spas" ], [ "Aqaba", "Red Sea" ] ], dom: "Hire a car or driver; JETT buses Amman–Petra–Aqaba; Royal Jordanian to Aqaba.", c: [ 7e3, 4500 ], vf: 0, days: 5 },
 ke: { cities: [ [ "Nairobi", "National park, Giraffe Centre" ], [ "Masai Mara", "Big Five, migration" ], [ "Amboseli", "Elephants, Kilimanjaro views" ], [ "Diani", "Beach" ] ], dom: "Safari vehicles or bush flights (Safarilink, AirKenya) to the parks; Madaraka Express train Nairobi–Mombasa.", c: [ 1e4, 7e3 ], vf: 2600, days: 6 },
 za: { cities: [ [ "Cape Town", "Table Mountain, peninsula" ], [ "Cape Winelands", "Stellenbosch, Franschhoek" ], [ "Kruger", "Safari" ], [ "Garden Route", "Road trip" ] ], dom: "Cheap domestic flights on FlySafair, Airlink and Lift; self-drive the Garden Route and Kruger.", c: [ 8e3, 5e3 ], vf: 2e3, days: 9 },
 mu: { cities: [ [ "North (Grand Baie)", "Beaches, nightlife" ], [ "West (Flic en Flac, Le Morne)", "Sunsets, dolphins" ], [ "South (Chamarel)", "Waterfalls, coloured earth" ], [ "East (Île aux Cerfs)", "Lagoon islands" ] ], dom: "Hire a car or driver; buses are cheap but slow; Air Mauritius to Rodrigues.", c: [ 12e3, 5e3 ], vf: 0, days: 6 },
 sc: { cities: [ [ "Mahé", "Main island, beaches, Victoria" ], [ "Praslin", "Vallée de Mai, Anse Lazio" ], [ "La Digue", "Anse Source d'Argent by bicycle" ] ], dom: "Cat Cocos ferries and Air Seychelles hops between Mahé and Praslin; boat to La Digue; bicycles on La Digue.", c: [ 18e3, 6e3 ], vf: 1e3, days: 6 }
};
TG.forEach((c => Object.assign(c, TGX[c.id] || {})));
[ [ "tw", "EVA Air flies Delhi–Taipei nonstop from 1 December 2026, five times a week. On EVA's own chart Delhi is in its Asia zone, so 25,000 miles one-way buys business to Taipei or onward to Japan or Seoul; HSBC points move to EVA 1:1." ], [ "jp", "Air India flies Mumbai–Tokyo Haneda nonstop (since June 2026) as well as Delhi–Haneda." ], [ "gr", "IndiGo flies nonstop to Athens from Mumbai and Delhi; before, every route needed a change." ], [ "ch", "SWISS flies Bengaluru–Zurich nonstop from 28 October 2026, five times a week, besides Mumbai and Delhi." ], [ "cn", "IndiGo flies Kolkata–Shanghai daily nonstop." ], [ "ca", "Air India adds seasonal Mumbai–Toronto nonstops from 25 October 2026 to 26 March 2027, three a week, besides Delhi–Toronto and Delhi–Vancouver." ] ].forEach((([i, t]) => { const C = TG.find((x => x.id === i)); C && (C.nonstop = t); }));
const TGY = {
 ae: [ "Arabic; English is spoken almost everywhere.", "Tourist SIMs and eSIMs from e& (Etisalat) and du at the airport; bring your passport.", 3, "Easy. Indian vegetarian restaurants are everywhere, and most menus mark vegetarian dishes." ],
 th: [ "Thai; English in hotels and tourist areas, less elsewhere.", "AIS and TrueMove H tourist SIMs at the airport arrival halls, or an eSIM before you fly.", 2, "Fairly easy. Look for vegetarian 'jay' food, and ask for no fish sauce (mai sai nam pla). Indian restaurants in Bangkok, Phuket and Pattaya." ],
 sg: [ "English is an official language.", "Singtel, StarHub and M1 tourist SIMs at Changi, or an eSIM.", 3, "Very easy. Little India, plus vegetarian stalls in most hawker centres." ],
 my: [ "Malay; English is widely spoken.", "CelcomDigi, Maxis (Hotlink) or U Mobile prepaid SIMs at the airport.", 3, "Very easy. A large Indian community means banana-leaf and South Indian vegetarian restaurants in every city." ],
 id: [ "Indonesian; English in Bali's tourist areas.", "Telkomsel, XL or Indosat tourist SIMs at the airport, or an eSIM. Bring your passport.", 2, "Easy in Bali: Ubud and Canggu have many vegetarian cafés, and Indian restaurants are in Kuta and Seminyak. Tofu and tempeh dishes elsewhere." ],
 vn: [ "Vietnamese; English is limited even in good hotels. Download Google Translate's Vietnamese pack and use its conversation mode.", "Viettel, Vinaphone or Mobifone SIMs at the airport (registered with your passport), or an eSIM.", 2, "Fairly easy. Buddhist vegetarian ('chay') restaurants are common, and Indian restaurants are in Hanoi, Da Nang and Ho Chi Minh City. Most dishes use fish sauce, so ask." ],
 lk: [ "Sinhala and Tamil; English is common in tourism.", "Dialog tourist SIM at the airport; Mobitel and Hutch also work.", 3, "Very easy. Rice and curry, dosa and Indian food everywhere." ],
 mv: [ "Dhivehi; English is spoken at resorts and in Malé.", "Dhiraagu or Ooredoo at Malé airport; resorts have Wi-Fi.", 2, "Easy at resorts, which cater to Indian guests; limited on local islands." ],
 np: [ "Nepali; Hindi is widely understood.", "Nepal Telecom or Ncell SIMs with a passport; Indian SIMs on roaming also work.", 3, "Very easy. Dal bhat and Indian food everywhere." ],
 bt: [ "Dzongkha; English is widely spoken and Hindi understood.", "B-Mobile or TashiCell SIMs with a passport or permit.", 3, "Very easy. Ema datshi (chilli and cheese) and Indian food are common." ],
 jp: [ "Japanese; English is limited beyond big stations and hotels.", "eSIM is easiest; data-only SIMs and pocket Wi-Fi at airports.", 1, "Hard. Most dishes use fish stock (dashi). Look for shojin ryori (temple food), Indian restaurants and the HappyCow app." ],
 kr: [ "Korean; English is limited. Papago translates better than Google here.", "SK Telecom, KT or LG U+ tourist SIM or eSIM at Incheon. Naver Map or KakaoMap work better than Google Maps.", 1, "Hard. Kimchi and stocks often contain fish. Temple food and Indian restaurants in Seoul (Itaewon)." ],
 hk: [ "Cantonese and English are official.", "csl, 3HK or SmarTone tourist SIMs, or an eSIM.", 2, "Moderate. Buddhist vegetarian restaurants, and Indian food in Tsim Sha Tsui." ],
 tw: [ "Mandarin; English is moderate in Taipei.", "Chunghwa Telecom, Taiwan Mobile or FarEasTone counters at the airport.", 3, "Easy. Buddhist vegetarian buffets are everywhere; look for the sign 素." ],
 ph: [ "Filipino and English; English is widely spoken.", "Globe or Smart SIMs; every SIM must be registered with your passport.", 2, "Moderate. Most local dishes contain meat; Indian restaurants in Manila." ],
 kh: [ "Khmer; English in Siem Reap and Phnom Penh tourist areas.", "Cellcard, Smart or Metfone SIMs at the airport.", 2, "Moderate. Ask for no fish sauce; Indian restaurants in Siem Reap and Phnom Penh." ],
 cn: [ "Mandarin; very little English. Google, WhatsApp and Gmail are blocked.", "An eSIM or roaming pack bought outside China routes data through your home network, so Google and WhatsApp work; a local SIM doesn't. Set up Alipay or WeChat Pay with your card before you go.", 2, "Moderate. Buddhist vegetarian (素) restaurants; Indian food in the big cities." ],
 kz: [ "Kazakh and Russian; English is limited.", "Beeline, Kcell or Tele2 SIMs with a passport.", 1, "Hard. Food is meat-heavy; Indian restaurants in Almaty and Astana." ],
 az: [ "Azerbaijani and Russian; English is limited.", "Azercell or Bakcell SIMs at the airport.", 2, "Moderate. Vegetable dishes and Indian restaurants in Baku." ],
 ge: [ "Georgian; many young people in Tbilisi speak English, older people Russian.", "Magti or Silknet SIMs, cheap and good coverage.", 2, "Moderate. Khachapuri, lobio (beans), badrijani (aubergine) and pkhali are vegetarian." ],
 gb: [ "English.", "EE, Vodafone, O2 or Three; eSIM is easiest. UK SIMs don't include EU roaming.", 3, "Very easy. Indian food everywhere." ],
 fr: [ "French; English in tourist areas.", "Orange, SFR, Bouygues or Free. An EU SIM works across the EU at home prices.", 2, "Moderate. Vegetarian options are improving; Indian restaurants around Gare du Nord in Paris." ],
 it: [ "Italian; English in tourist areas.", "TIM, Vodafone, WindTre or Iliad; an EU SIM works across the EU.", 3, "Easy. Pizza, pasta and risotto, though check for anchovies or meat stock." ],
 es: [ "Spanish; English is moderate.", "Movistar, Vodafone or Orange; an EU SIM works across the EU.", 2, "Moderate. Tortilla and patatas bravas, but ham is in many dishes. Indian restaurants in Madrid and Barcelona." ],
 ch: [ "German, French and Italian; English is widely spoken.", "Swisscom, Sunrise or Salt. Switzerland is outside EU roaming, so an EU SIM may charge extra.", 3, "Easy but expensive. Fondue and rösti; Zurich has a long tradition of vegetarian restaurants." ],
 de: [ "German; English is widely spoken.", "Telekom, Vodafone or O2; an EU SIM works across the EU.", 3, "Easy. Vegetarian is common in cities, and Indian restaurants are everywhere." ],
 nl: [ "Dutch; almost everyone speaks English.", "KPN, Vodafone or Odido; an EU SIM works across the EU.", 3, "Easy. Plenty of vegetarian and Indian options." ],
 at: [ "German; English is common.", "A1, Magenta or Drei; an EU SIM works across the EU.", 2, "Moderate. Käsespätzle and vegetarian dishes; Indian restaurants in Vienna." ],
 gr: [ "Greek; English is widely spoken in tourism.", "Cosmote, Vodafone or Nova; an EU SIM works across the EU.", 3, "Easy. Greek salad, gemista, spanakopita and fava." ],
 pt: [ "Portuguese; English in Lisbon, Porto and the Algarve.", "MEO, Vodafone or NOS; an EU SIM works across the EU.", 2, "Moderate. Food is seafood- and meat-heavy, but Lisbon has many Indian and Nepali restaurants." ],
 no: [ "Norwegian; nearly everyone speaks English.", "Telenor or Telia. Norway is covered by EU roaming.", 2, "Moderate and expensive. Supermarkets help; Indian restaurants in Oslo." ],
 fi: [ "Finnish and Swedish; English is widely spoken.", "Elisa, DNA or Telia; an EU SIM works across the EU.", 2, "Moderate. Vegetarian dishes are clearly labelled." ],
 us: [ "English.", "AT&T, T-Mobile or Verizon prepaid, or an eSIM.", 3, "Easy. Indian restaurants in every city." ],
 ca: [ "English, and French in Quebec.", "Rogers, Bell or Telus prepaid (pricey), or an eSIM.", 3, "Easy. Large Indian communities in Toronto and Vancouver." ],
 mx: [ "Spanish; English is limited outside resorts.", "Telcel has the best coverage; AT&T Mexico is another option.", 2, "Moderate. Beans, cheese and vegetable tacos; ask whether lard (manteca) is used." ],
 au: [ "English.", "Telstra has the best coverage outside cities; Optus and Vodafone also work.", 3, "Easy. Indian food everywhere." ],
 nz: [ "English and Māori.", "Spark, One NZ or 2degrees.", 3, "Easy. Indian food is common." ],
 qa: [ "Arabic; English is widely spoken.", "Ooredoo or Vodafone Qatar tourist SIMs at Hamad airport.", 3, "Easy. Indian restaurants everywhere." ],
 om: [ "Arabic; English is common.", "Omantel or Ooredoo SIMs at the airport.", 3, "Easy. Indian restaurants everywhere." ],
 sa: [ "Arabic; English in cities and hotels.", "STC, Mobily or Zain SIMs at the airport.", 3, "Easy in cities, which have many Indian restaurants." ],
 eg: [ "Arabic; English in tourist areas.", "Vodafone, Orange, e& or WE at official airport shops.", 3, "Easy. Koshari, ful and ta'ameya (falafel)." ],
 jo: [ "Arabic; English is widely understood.", "Zain, Orange or Umniah SIMs at the airport.", 3, "Easy. Hummus, falafel and mutabal." ],
 ke: [ "Swahili and English; English is official.", "Safaricom (which also runs M-Pesa) or Airtel.", 3, "Easy. A long-established Indian community in Nairobi and Mombasa." ],
 za: [ "English and ten other official languages.", "Vodacom or MTN; SIMs must be registered (RICA) with your passport.", 3, "Easy. A large Indian community, especially in Durban." ],
 mu: [ "English, French and Creole.", "my.t (Mauritius Telecom) or Emtel at the airport.", 3, "Very easy. Most Mauritians are of Indian descent, so vegetarian Indian food is common." ],
 sc: [ "English, French and Creole.", "Cable & Wireless or Airtel at the airport.", 2, "Moderate. Creole food is seafood-heavy; resorts cater well." ],
 tr: [ "Turkish; English in tourist areas.", "Turkcell, Vodafone or Türk Telekom tourist lines at the airport.", 2, "Fairly easy. Mezes, lentil soup and gözleme, though check for meat stock." ],
 cz: [ "Czech; English in Prague.", "O2, T-Mobile or Vodafone; an EU SIM works across the EU.", 2, "Moderate. Fried cheese and potato dishes; Indian restaurants in Prague." ],
 hu: [ "Hungarian; English among younger people.", "Telekom, One or Yettel; an EU SIM works across the EU.", 2, "Moderate. Lángos and vegetable stews, but much is meat-based." ],
 hr: [ "Croatian; English is widely spoken.", "Hrvatski Telekom, A1 or Telemach; an EU SIM works across the EU.", 2, "Moderate. Pizza and pasta on the coast." ],
 is: [ "Icelandic; nearly everyone speaks English.", "Síminn, Nova or Vodafone. Iceland is covered by EU roaming.", 1, "Hard and expensive. Supermarkets help; Indian restaurants in Reykjavík." ]
};
TG.forEach((c => { const y = TGY[c.id]; y && (c.lang = y[0], c.sim = y[1], c.vegL = y[2], c.veg = y[3]); }));
// Release T1 (6 Dec 2026): Tanzania, and notes for Indian travellers: Indian food, India connections and the main airport.
// An expression, not a declaration, so it is merged into TG (sent with the Travel data) and adds no runtime name.
(() => {
 TG.push({ id: "tz", n: "Tanzania", r: "af", ap: [ "JRO", "ZNZ", "DAR" ], cur: "TZS", tier: "mid",
  visa: "Indians need a visa: apply for the e-visa on the official Tanzania Immigration portal before you fly (an ordinary single-entry tourist visa is about USD 50, a multiple-entry visa costs more; the fee can depend on nationality and visa type, so check the portal; a visa on arrival exists but can mean queues). From 1 October 2026 every visitor also needs Tanzania's inbound travel insurance: USD 44 an adult, half for children 3–17, free under 3, bought online from NIC if you first land on the mainland or ZIC if you first land in Zanzibar. One policy covers both: a trip to the mainland and Zanzibar needs only the policy for your first point of entry. Carry a yellow fever certificate if you arrive from a yellow-fever country, or transit through one for 12 hours or more (Tanzania's Ministry of Health wording), such as Kenya or Ethiopia.", vc: "Medium", vurl: "https://visa.immigration.go.tz/",
  pay: "Cards work at bigger hotels, lodges and safari operators, often with a 3–5% surcharge. National park fees are paid by card, not cash. Markets, small shops, local transport and tips are cash.",
  cash: "Carry recent, undamaged US dollar notes (older series are often refused) for tips and some lodges, and shillings from airport ATMs for daily spending.", cl: 3,
  tip: "Expected on safari: a daily tip for the driver-guide and a smaller one for camp staff (operators publish a guide), plus 5–10% in restaurants.",
  tax: "18% VAT is included in most prices; there is no tourist VAT refund.",
  go: "Safaris start from Arusha in 4x4 vehicles with a driver-guide. Short flights (Air Tanzania, Precision Air, Coastal, Auric) link Arusha, the Serengeti airstrips, Dar es Salaam and Zanzibar; fast ferries run Dar es Salaam–Zanzibar in about 2 hours.",
  ride: "Uber and Bolt in Dar es Salaam; elsewhere use hotel-arranged taxis and agree the fare first.",
  act: "Serengeti game drives and the Great Migration, Ngorongoro Crater, Tarangire's elephants, a Kilimanjaro trek or day hike from Moshi, Stone Town and a spice farm in Zanzibar, Nungwi and Kendwa beaches.",
  best: [ 1, 2, 6, 7, 8, 9, 10 ], peak: [ 7, 8, 12 ], avoid: [ 4, 5 ],
  sea: "June to October is the dry season and the best for game viewing; the migration's river crossings are usually July to September. January–February is calving season in the southern Serengeti. April and May bring the long rains, when some camps close.",
  hot: "A few chain hotels in Dar es Salaam, Arusha and Zanzibar (Marriott brands, Hyatt Regency, Meliá, Riu); safari camps are mostly independent, so points help less here.",
  tips: "Book through a licensed safari operator and check exactly what the price includes: park and concession fees, vehicle, guide, water. Park fees are high (Serengeti about USD 84 a day per adult in 2026), so a driving loop of Tarangire, Ngorongoro and the Serengeti costs less than a fly-in safari. Pay in shillings for small things.",
  src: [ "https://visa.immigration.go.tz/", "https://www.norway.no/en/tanzania/norway-tanzania/news-events/mandatory-travel-insurance/", "https://www.airtanzania.co.tz/images/publications/YELLOW_FEVER.pdf", "https://blog.wego.com/tanzania-travel-insurance/", "https://atta.travel/resource/tanzania-s-mandatory-travel-insurance-implementation-update.html", "https://www.twowanderingsoles.com/blog/tanzania-safari-cost", "https://www.safaribookings.com/tanzania-safari-costs", "https://www.lonelyplanet.com/news/what-to-eat-and-drink-in-tanzania" ],
  cities: [ [ "Arusha", "Safari base, coffee farms, Arusha National Park" ], [ "Tarangire and Ngorongoro", "Elephant herds, then the crater floor's big five" ], [ "Serengeti", "Open plains, big cats and the migration" ], [ "Zanzibar", "Stone Town, spice tours, Nungwi and Kendwa beaches" ], [ "Moshi", "Kilimanjaro gateway and day hikes" ] ],
  dom: "A safari vehicle with a driver-guide between the parks (Arusha to the Serengeti is a full day by road); short flights to Zanzibar from Arusha or Kilimanjaro, or the fast ferry from Dar es Salaam.",
  c: [ 9e3, 4500 ], vf: 4500, mi: 3900, mn: "Tanzania inbound travel insurance (USD 44 an adult, half for children 3–17)", xt: [ "Safari extra for 3 days: park fees, vehicle and guide (lodge nights are in Hotel)", [ 55e3, 11e4, 25e4 ] ], days: 8,
  lang: "Swahili; English is spoken in tourism.", sim: "Vodacom or Airtel SIMs at the airport with your passport (registration is biometric), or an eSIM.", vegL: 3, veg: "Easy. A long-settled Indian community means Gujarati and South Indian vegetarian food in Dar es Salaam, Zanzibar and Arusha; safari lodges cater to vegetarians if told in advance." });
 const AP_HOW = "Open the Priority Pass, LoungeKey or DragonPass app (whichever your card uses) and search the airport code: it lists the lounges, restaurants, spas and sleep rooms your membership covers, with opening hours and time limits.";
 const I = {
  ae: { ind: [ [ "Saravanaa Bhavan", "Karama and Bur Dubai, South Indian vegetarian" ], [ "Bikanervala", "Karama and several malls, sweets and North Indian vegetarian" ], [ "Meena Bazaar, Bur Dubai", "Indian sweet shops, chaat and grocers" ] ], mand: "BAPS Hindu Mandir at Abu Mureikhah, Abu Dhabi (free; register online for a time slot) and the Hindu Temple in Jebel Ali, Dubai. Karama and Bur Dubai have Indian groceries, tailors and jewellers.", apt: "Dubai (DXB): Priority Pass lists marhaba lounges in Terminals 1, 2 and 3, Ahlan lounges in Terminals 1 and 3, and Sleep 'n Fly sleep lounges with beds and showers in Terminals 1 and 3. Lounge stays are usually capped at 3 hours.", isrc: [ "https://prioritypass.com/airport-guides/dubai-international", "https://prioritypass.com/airport-guides/dubai-international/terminal-3" ] },
  th: { ind: [ [ "Saravana Bhavan", "Silom Road and Sukhumvit Soi 22, South Indian vegetarian" ], [ "Saras", "Sukhumvit Soi 20, vegetarian thalis and dosas" ], [ "Chotivala", "Pratunam, vegetarian with a Jain menu" ], [ "Pahurat (Little India)", "Near Chinatown: Punjabi vegetarian food, sweets, and langar at the gurdwara" ] ], mand: "Sri Maha Mariamman Temple on Silom Road; Pahurat for fabrics and Indian shops; Phuket and Pattaya also have many Indian restaurants.", apt: "Bangkok (BKK): since 1 April 2025 the Priority Pass and LoungeKey lounges are run by Miracle and Coral (airline lounges left both programmes); a Plaza Premium lounge opened in August 2026 and was added to Priority Pass and DragonPass. The Coral Executive Lounge on domestic Concourse A offers a short massage.", isrc: [ "https://www.happyfares.in/vegetarian-jain-food/bangkok", "https://mainlymiles.com/2026/09/13/plaza-premium-opens-two-lounges-at-bangkok-suvarnabhumi/", "https://layoverindex.com/bkk/lounges/" ] },
  sg: { ind: [ [ "Komala Vilas", "Serangoon Road, Little India, South Indian vegetarian" ], [ "Ananda Bhavan", "Little India and other branches, vegetarian" ], [ "Murugan Idli Shop", "Little India, idli and dosa" ] ], mand: "Little India (Serangoon Road) with Sri Veeramakaliamman Temple and Mustafa Centre, open 24 hours for groceries, electronics and gold; Sri Mariamman Temple in Chinatown.", apt: "Singapore (SIN): Priority Pass lists SATS Premier lounges in Terminals 1–3, marhaba in Terminals 1 and 3, Plaza Premium in Terminal 1, and the Ambassador Transit Lounge in Terminals 2 and 3, next to the Ambassador Transit Hotel (rooms by the hour); a few restaurants in Terminals 1 and 2 also accept Priority Pass. Children under 6 enter some lounges free.", isrc: [ "https://prioritypass.com/airport-guides/singapore-changi", "https://suitesmile.com/blog/2026/07/16/priority-pass-dragonpass-lounges-singapore-changi-airport/" ] },
  my: { ind: [ [ "Brickfields (Little India), Kuala Lumpur", "Banana-leaf rice and vegetarian restaurants near KL Sentral" ], [ "Annalakshmi", "Brickfields, vegetarian, pay-as-you-wish lunch" ] ], mand: "Batu Caves (free; steep stairs, dress modestly) and Sri Mahamariamman Temple in Chinatown, Kuala Lumpur; Penang's Little India in George Town.", apt: "Kuala Lumpur (KUL): " + AP_HOW, isrc: [] },
  id: { ind: [ [ "Queen's Tandoor", "Seminyak, North Indian with vegetarian and Jain dishes (since 2004)" ], [ "Gateway of India", "Kuta, Seminyak, Sanur and Ubud, vegetarian and Jain options" ], [ "Spice Mantraa", "Kuta and Seminyak" ] ], mand: "Bali is mostly Hindu: temples such as Tanah Lot and Uluwatu, offerings in every street, and Nyepi (the day of silence, usually in March) when the airport closes for 24 hours.", apt: "Bali (DPS): " + AP_HOW, isrc: [ "https://thehoneycombers.com/bali/best-indian-restaurants-in-bali/", "https://pickyourtrail.com/tourism/bali/indian-restaurants-in-seminyak" ] },
  vn: { ind: [ [ "Ganesh Indian Restaurant", "Hanoi, Ho Chi Minh City and Hoi An" ] ], mand: "Mariamman Hindu Temple in Ho Chi Minh City; Indian restaurants cluster in Hanoi's Old Quarter and District 1 in Ho Chi Minh City.", apt: "Ho Chi Minh City (SGN) and Hanoi (HAN): " + AP_HOW, isrc: [] },
  jp: { ind: [ [ "Nirvanam", "Toranomon and Kamiyacho, Tokyo, South Indian with a lunch buffet" ], [ "Nataraj", "Shibuya, Harajuku and Ogikubo, all-vegetarian Indian" ], [ "Nishi-Kasai", "East Tokyo's Indian neighbourhood, with Tokyo Mithai Wala for sweets" ] ], mand: "Nishi-Kasai has the largest Indian community in Tokyo, with grocers and a Diwali festival.", apt: "Tokyo (HND): " + AP_HOW, isrc: [ "https://www.timeout.com/tokyo/restaurants/nirvanam", "https://tokyocheapo.com/food-and-drink/international-food/where-to-find-the-authentic-taste-of-india-in-tokyo/", "https://bento.com/dbinx/r-indian.html" ] },
  gb: { ind: [ [ "Wembley (Ealing Road) and Southall Broadway", "Rows of vegetarian Gujarati, Punjabi and South Indian restaurants and sweet shops" ], [ "Saravanaa Bhavan", "Several London branches, South Indian vegetarian" ] ], mand: "BAPS Shri Swaminarayan Mandir in Neasden, London (free); Leicester's Golden Mile for Diwali lights.", apt: "London (LHR): " + AP_HOW, isrc: [] },
  us: { ind: [ [ "Curry Hill (Lexington Avenue), Manhattan", "Saravanaa Bhavan and other South Indian vegetarian places" ], [ "Jackson Heights, Queens", "Indian restaurants, sweets and jewellers" ], [ "Oak Tree Road, Edison, New Jersey", "Large Indian food and shopping street" ] ], mand: "BAPS Swaminarayan Akshardham in Robbinsville, New Jersey; Indian neighbourhoods in Fremont and Sunnyvale (Bay Area), Devon Avenue (Chicago) and Artesia (Los Angeles).", apt: "New York (JFK) and San Francisco (SFO): " + AP_HOW, isrc: [] },
  tz: { ind: [ [ "Chowpatty", "Sewa Street (Temple Road), Dar es Salaam, vegetarian thalis" ], [ "Chapan Bhog", "Kisutu Street, Dar es Salaam, Gujarati and South Indian vegetarian" ], [ "Radha Food House", "Stone Town, Zanzibar, vegetarian thalis" ] ], mand: "Kisutu Street in Dar es Salaam is the old Hindu quarter, lined with temples; Zanzibar's Stone Town has Indian-built merchant houses and Hindu temples.", apt: "Kilimanjaro (JRO), Zanzibar (ZNZ) and Dar es Salaam (DAR): " + AP_HOW, isrc: [ "https://www.happycow.net/africa/tanzania/dar_es_salaam/print", "https://worldtravelguide.net/guides/africa/tanzania/dar-es-salaam/restaurants", "https://www.huffpost.com/entry/15-places-to-eat-well-in-_b_8196340" ] }
 };
 TG.forEach((c => Object.assign(c, I[c.id] || {})));
})();
// Release T2 (6 Dec 2026): Indian food, India connections and airport notes for the remaining countries.
(() => {
 const H = " Open the Priority Pass, LoungeKey or DragonPass app (whichever your card uses) and search the airport code for the lounges, restaurants, spas and sleep rooms your membership covers.";
 const I = {
  lk: { ind: [ [ "Wellawatte and Bambalapitiya, Colombo", "Tamil vegetarian eateries such as Saraswathi Lodge and Shanmugas" ], [ "Everywhere", "Rice and curry, dosa and vadai are easy vegetarian picks" ] ], mand: "The Ramayana trail: Seetha Amman Temple near Nuwara Eliya and Ravana Falls near Ella; Hindu kovils across Colombo and Jaffna.", apt: "Colombo (CMB): Priority Pass lists the Lotus First Class Lounge after passport control near Gates 6–7 (open 24 hours, up to 6 hours' stay, children under 2 free) and an airport café that gives a meal in place of a lounge visit.", isrc: [ "https://www.prioritypass.com/lounges/sri-lanka/colombo-bandaranaike-intl/col-lotus-first-class-lounge" ] },
  mv: { ind: [ [ "Resorts", "Resorts used to Indian guests have Indian chefs and make Jain or vegetarian meals on request; ask before you book a meal plan" ], [ "Malé", "A few Indian restaurants near the waterfront" ] ], mand: "Many resort staff come from India and Sri Lanka, so Indian meals and Hindi are often easy to find." },
  np: { ind: [ [ "Everywhere", "Dal bhat, Indian thalis and vegetarian food are standard" ] ], mand: "Pashupatinath Temple in Kathmandu, Janaki Mandir in Janakpur (Sita's birthplace), Muktinath and Lumbini. Indian rupees are widely accepted in small notes; check before relying on ₹500 notes." },
  bt: { ind: [ [ "Everywhere", "Indian food is common, and hotels make vegetarian meals easily" ] ], mand: "The Indian rupee is accepted at par with the ngultrum, and Indians pay a much lower Sustainable Development Fee than most visitors." },
  kr: { ind: [ [ "Itaewon, Seoul", "Indian and Nepali restaurants" ], [ "Dongdaemun, Seoul", "Nepali and Indian restaurants near Dongdaemun History & Culture Park station" ] ], mand: "Korean legend says Queen Heo Hwang-ok came from Ayodhya to marry King Suro of Gimhae; a memorial to her stands in Ayodhya.", apt: "Seoul (ICN): Priority Pass lists Matina and Sky Hub lounges in Terminals 1 and 2 (stays usually up to 3 hours; children under 3 enter Matina free).", isrc: [ "https://prioritypass.com/airport-guides/seoul-incheon-international" ] },
  hk: { ind: [ [ "Chungking Mansions, Tsim Sha Tsui", "Dozens of low-cost Indian and Pakistani eateries and money changers" ], [ "Woodlands", "Tsim Sha Tsui East, long-running South Indian vegetarian" ] ], mand: "The Hindu Temple in Happy Valley and the Khalsa Diwan Sikh gurdwara in Wan Chai, which serves free langar.", apt: "Hong Kong (HKG): independent lounges in Terminal 1 such as Plaza Premium, Kyra, Aspire and Premium Lounge usually accept Priority Pass and DragonPass.", isrc: [ "https://www.prioritypass.com/zh-Hant-TW/lounges/hong-kong/hong-kong-international-chek-lap-kok" ] },
  tw: { ind: [ [ "Taipei", "Indian restaurants in Xinyi (near Taipei 101) and Zhongshan; Buddhist vegetarian buffets (look for 素) everywhere" ] ] },
  ph: { ind: [ [ "Makati and Paco, Manila", "Indian restaurants and groceries near the Hindu Temple of Manila" ] ], mand: "A long-settled Indian community, many of Punjabi origin, lives in Manila and other cities." },
  kh: { ind: [ [ "Siem Reap and Phnom Penh", "Several Indian restaurants around Pub Street and the Riverside" ] ], mand: "Angkor Wat was built as a Hindu temple to Vishnu, and the Archaeological Survey of India has restored Ta Prohm." },
  cn: { ind: [ [ "Beijing and Shanghai", "Indian restaurants in Sanlitun (Beijing) and Jing'an (Shanghai); Buddhist vegetarian (素) restaurants near temples" ] ], mand: "Luoyang's White Horse Temple has an Indian-style shrine built with India's help, and Xi'an's Big Wild Goose Pagoda was built for the texts Xuanzang brought back from India." },
  kz: { ind: [ [ "Almaty and Astana", "A few Indian restaurants in the centre and near the universities, where many Indian medical students study" ] ] },
  az: { ind: [ [ "Baku", "A handful of Indian restaurants around the old town and Fountain Square" ] ], mand: "Ateshgah fire temple at Surakhani, near Baku, was built by Indian traders and carries inscriptions in Sanskrit and Punjabi." },
  ge: { ind: [ [ "Tbilisi and Batumi", "Indian restaurants near the universities, where many Indian medical students study" ] ], mand: "Georgian food has many vegetarian dishes: lobio (beans), badrijani (aubergine with walnut) and khachapuri." },
  fr: { ind: [ [ "La Chapelle and Passage Brady, Paris", "Paris's Little India and Little Jaffna, with Saravanaa Bhavan on Rue du Faubourg Saint-Denis" ] ], mand: "Sri Manicka Vinayakar Alayam temple in La Chapelle holds a large Ganesha festival each late summer. Puducherry was French until 1954." },
  it: { ind: [ [ "Rome and Milan", "Plenty of Indian restaurants; pizza, pasta and risotto make vegetarian eating easy" ] ], mand: "A large Punjabi Sikh community works on farms in Lazio and Lombardy; the gurdwara at Novellara, near Reggio Emilia, is one of Europe's biggest." },
  es: { ind: [ [ "Raval (Barcelona) and Lavapiés (Madrid)", "South Asian restaurants and groceries" ] ], mand: "Ask for dishes 'sin carne ni pescado' (no meat or fish); many tapas such as patatas bravas and tortilla are vegetarian." },
  ch: { ind: [ [ "Interlaken", "Many Indian restaurants used to Indian tour groups" ], [ "Restaurant Bollywood, Jungfraujoch", "Indian buffet at the top of the Jungfrau railway" ] ], mand: "A statue of Yash Chopra stands in Interlaken, and Gstaad, Saanen and the Jungfrau region appear in many Bollywood films." },
  de: { ind: [ [ "Frankfurt, Berlin and Munich", "Indian restaurants and groceries, many near the main stations" ] ], mand: "Sri Kamadchi Ampal Temple in Hamm is one of the largest Hindu temples in Europe." },
  nl: { ind: [ [ "The Hague (Transvaal)", "Hindustani-Surinamese roti, bara and Indian groceries" ], [ "Amsterdam", "Indian restaurants in De Pijp and around Centraal" ] ], mand: "Hundreds of thousands of Hindustani Surinamese, descended from Indian indentured workers, live in the Netherlands, mostly around The Hague.", apt: "Amsterdam (AMS): YOTELAIR has hourly cabins airside, and a small Rijksmuseum gallery is free past security." + H },
  at: { ind: [ [ "Vienna", "Indian restaurants across the centre; Naschmarkt for vegetarian street food" ] ] },
  gr: { ind: [ [ "Athens", "A few Indian restaurants near Plaka and Omonia" ] ], mand: "Greek food has many vegetarian dishes: gemista (stuffed vegetables), spanakopita, fava and horiatiki salad." },
  pt: { ind: [ [ "Martim Moniz and Mouraria, Lisbon", "Indian, Goan and Nepali restaurants and groceries" ] ], mand: "Goa was Portuguese until 1961, and dishes like vindaloo come from the Portuguese vinha d'alhos." },
  no: { ind: [ [ "Grønland, Oslo", "Indian and Pakistani restaurants and groceries" ] ] },
  fi: { ind: [ [ "Helsinki", "Indian and Nepali restaurants in the centre" ] ] },
  ca: { ind: [ [ "Brampton and Gerrard India Bazaar (Toronto area)", "Punjabi, Gujarati and South Indian food" ], [ "Surrey and the Punjabi Market (Vancouver area)", "Punjabi restaurants and sweet shops" ] ], mand: "Canada has one of the largest Indian diasporas; the Komagata Maru memorial stands at Coal Harbour in Vancouver." },
  mx: { ind: [ [ "Mexico City (Polanco, Roma, Condesa)", "A few Indian restaurants; vegetarian Mexican food (beans, cheese, mushrooms) is easy" ] ] },
  au: { ind: [ [ "Harris Park, Sydney", "Little India: dosa, chaat and sweet shops" ], [ "Dandenong, Melbourne", "The Little India Cultural Precinct" ] ], mand: "Sri Venkateswara Temple at Helensburgh, south of Sydney, and Indian festivals such as Diwali in every big city." },
  nz: { ind: [ [ "Sandringham, Auckland", "Indian restaurants and groceries" ] ], mand: "Auckland and Wellington hold large Diwali festivals each year." },
  qa: { ind: [ [ "Doha (Al Sadd, Najma, Bin Mahmoud)", "Hundreds of Indian restaurants, including South Indian vegetarian" ] ], mand: "Indians are one of the largest communities in Qatar, so Indian groceries and Hindi are easy to find.", apt: "Doha (DOH): Priority Pass stopped working at Hamad on 15 May 2026. The Al Maha lounges accept DragonPass, LoungeKey, Mastercard Travel Pass and Visa Airport Companion. The Oryx Airport Hotel is airside for transit passengers, and quiet rooms are free.", noPP: 1, isrc: [ "https://layoverindex.com/doh/lounges/", "https://www.qatarairways.com/en-bg/lounges/oryx-lounge.html" ] },
  om: { ind: [ [ "Ruwi, Muscat", "Indian restaurants, sweet shops and groceries" ] ], mand: "Shri Shiva (Motishwar) Temple in Old Muscat is one of the oldest Hindu temples in the Gulf; there is also a Krishna temple in Darsait." },
  sa: { ind: [ [ "Batha (Riyadh) and Sharafiyah (Jeddah)", "Indian and Kerala restaurants" ] ], mand: "Indians are the largest expatriate community in Saudi Arabia." },
  eg: { ind: [ [ "Cairo (Zamalek, Garden City)", "A few Indian restaurants; koshary, ful and falafel are naturally vegetarian" ] ], mand: "The Maulana Azad Centre for Indian Culture in Cairo runs yoga and cultural events." },
  jo: { ind: [ [ "Amman (Abdoun, Rainbow Street)", "A few Indian restaurants; falafel, hummus and mutabbal are easy vegetarian picks" ] ], apt: "Amman (AMM): Priority Pass lists two lounges at Queen Alia Airport." + H },
  ke: { ind: [ [ "Westlands and Parklands, Nairobi", "A large Indian community, with Gujarati vegetarian (Chowpaty) and North Indian (Haandi) restaurants" ] ], mand: "BAPS Swaminarayan Mandir in Nairobi; Mombasa's old town has Hindu and Jain temples." },
  za: { ind: [ [ "Durban (Grey Street area, Victoria Street Market)", "The largest Indian-origin community outside India; try a vegetarian bunny chow" ] ], mand: "Gandhi's Phoenix Settlement near Durban, and Pietermaritzburg station, where he was thrown off a train in 1893." },
  mu: { ind: [ [ "Everywhere", "Dholl puri, farata and vegetarian curries are everyday food" ] ], mand: "About two thirds of Mauritians are of Indian origin. Grand Bassin (Ganga Talao) is a Hindu pilgrimage lake, and Aapravasi Ghat in Port Louis, a UNESCO site, is where indentured workers from India landed." },
  sc: { ind: [ [ "Victoria", "A few Indian restaurants and an Indian business community" ] ], mand: "Arul Mihu Navasakthi Vinayagar Temple in Victoria." },
  tr: { ind: [ [ "Istanbul (Sultanahmet, Taksim)", "Several Indian restaurants in the tourist areas; meze and lentil soup are vegetarian" ] ], apt: "Istanbul (IST): the iGA Lounge (international mezzanine) and the Pop up Lounge by iGA accept Priority Pass and DragonPass, usually for up to 3 hours; iGA Sleepod pods and YotelAir cabins are paid.", isrc: [ "https://layoverindex.com/ist/lounges/", "https://www.istairport.com/en/flights/airport-guides/transfer-passenger-guide/services/special-passenger-services/iga-lounge" ] },
  cz: { ind: [ [ "Prague", "Indian restaurants in the Old Town and New Town" ] ] },
  hu: { ind: [ [ "Budapest", "Indian restaurants in the centre; lángos and vegetable stews for vegetarians" ] ] },
  hr: { ind: [ [ "Zagreb and Dubrovnik", "A few Indian restaurants; pizza and pasta are easy vegetarian picks on the coast" ] ] },
  is: { ind: [ [ "Hraðlestin, Reykjavik", "A small Indian restaurant chain" ] ], mand: "Food is expensive; supermarkets (Bónus, Krónan) help vegetarians keep costs down." },
  us: { apt: "New York (JFK) and San Francisco (SFO):" + H },
  gb: { apt: "London (LHR): Priority Pass covers at least one lounge in every terminal, run by Plaza Premium, Club Aspire or No1 Lounges, plus restaurant credit at a few places; stays are usually up to 3 hours and children under 2 enter free.", isrc: [ "https://layoverindex.com/lhr/lounges/", "https://prioritypass.com/airport-guides/london-heathrow" ] }
 };
 TG.forEach((c => {
  const x = I[c.id];
  x && Object.assign(c, x, {
   isrc: (c.isrc || []).concat(x.isrc || [])
  });
 }));
})();
// 16 Dec (ChatGPT trip-guide review): a short Don't-miss list where an entry step is easy to forget; each line repeats a fact already in that guide's visa notes.
(() => { const AL = {"th": ["Fill the free Thailand Digital Arrival Card (TDAC) online within 72 hours before you land."], "sg": ["Submit the free SG Arrival Card online in the 3 days before you land."], "my": ["Submit the free Malaysia Digital Arrival Card (MDAC) online before you land."], "id": ["Fill Indonesia's arrival card online in the 3 days before you land.", "Bali charges a tourist levy of IDR 150,000 a person."], "mv": ["Fill the IMUGA traveller declaration online within 96 hours before you land."], "hk": ["Complete the free online Pre-arrival Registration (PAR) before you travel."], "sc": ["Get the Seychelles Travel Authorisation online before you fly."], "ke": ["Apply for Kenya's eTA online (US$30) before you fly, on the official site only."], "bt": ["Get the entry permit and pay the Sustainable Development Fee (₹1,200 a person a night)."], "ph": ["Register on eTravel before you arrive."], "lk": ["Apply for the ETA only on the official site; look-alike sites charge extra."], "qa": ["Visa-free entry needs a hotel booked through Discover Qatar and Qatari health insurance."], "tz": ["Buy Tanzania's inbound travel insurance (USD 44 an adult) for your first point of entry; one policy covers the mainland and Zanzibar.", "Yellow fever certificate if you arrive from, or transit 12 hours or more through, a yellow-fever country."]}; TG.forEach((c => { AL[c.id] && (c.al = AL[c.id]); })); })();
// 16 Dec (Ankit: more on lounges and airport facilities): Priority Pass outlets at each country's main airports, from Priority
// Pass's own directory (16 Dec 2026): L lounges, E restaurants, R sleep pods and rest rooms, S spas, O other; each [name, where, hours].
// Doha is left out: our note says Priority Pass stopped at Hamad in May 2026, while its directory still lists the Al Maha lounges.
(() => { const PP = {"DXB":{"L":[["Ahlan Lounge","T3 Concourse B","24h"],["Marhaba Lounge","T3 Concourse B","24h"],["Ahlan Lounge","T3 Concourse A","24h"],["Plaza Premium Lounge","T3 Concourse A","24h"],["Marhaba Lounge","T3 Concourse A","24h"],["Ahlan Lounge @C13","T3 Concourse C","24h"],["Ahlan Lounge","T1 Concourse D","24h"],["Ahlan Business Class Lounge","T1 Concourse D","24h"],["SkyTeam Lounge","T1 Concourse D","02:00-20:00"],["Marhaba Lounge","T1 Concourse D","24h"],["Marhaba Lounge","T2","24h"]],"R":[["Sleepover (sleep cabins)","T3 Concourses A, B and C; T1 Concourse D","24h"]],"S":[["Be Relax Spa","T3 Concourses A and B; T1 Concourse D","24h"],["XpresSpa","T3 Concourse B","24h"]],"O":[["Game Space gaming lounge","T3 Concourse B","24h"]]},"AUH":{"L":[["Pearl Lounge","Terminal A","24h"]],"E":[["TGI Fridays","Terminal A","24h"]],"S":[["XpresSpa","Terminal A","24h"]]},"BKK":{"L":[["Plaza Premium Lounge","Concourse G","24h"],["Miracle Business and First Class Lounges","Concourses A, C, D, F, G and Satellite 1","24h"],["The Coral Finest Business Class Lounge","Concourses C and D","24h"],["Miracle Lounge","Domestic Concourse D","05:30-22:00"],["The Coral Executive Lounge","Domestic Concourse A","05:00-22:00"]]},"HKT":{"L":[["The Coral Executive Lounge","International","09:00-00:00"],["The Coral Finest Business Class Lounge (Vista)","International","06:00-00:00"],["Coral Beach and Coral Executive Lounges","Domestic","06:00-22:00"],["Bangkok Airways Blue Ribbon Lounge","Domestic","07:30-19:30"]]},"SIN":{"L":[["SATS Premier Lounge","T1, T2 and T3","24h"],["Marhaba Lounge","T1 and T3","24h"],["Plaza Premium Lounge","T1","24h"],["Ambassador Transit Lounge","T2 and T3","24h"],["Blossom Lounge","T4","24h"],["Changi Lounge","Jewel (landside)","06:00-22:00"]],"E":[["Kaveri Indian Vegetarian (and Kaveri Express)","T1, T2 and T3","24h"],["Chutney Mary Indian Fast Food","T2","05:00-22:00"],["Harry's","T1 and T3","24h"],["The Kitchen by Wolfgang Puck","T3","06:00-01:00"],["Tiger Bar & Restaurant","T1","24h"],["Mango Tree Kitchen","T1","06:00-23:59"],["Crystal Jade","T1 and T4",""],["Heineken World Bar","T1 and T2","06:00-23:59"],["The Satay Club by Harry's","T2","24h"],["Asian Street Kitchen","T2","06:00-01:00"],["Tiger Den","T4","24h"]],"S":[["Be Relax Spa","T3","06:00-23:59"],["Natureland","T2","24h"],["Hub & Spoke","T2","07:30-22:00"]]},"KUL":{"L":[["Sphere Lounge","KLIA T1","07:00-23:00"],["Travel Club Lounge","KLIA T1 Satellite and T2","24h"],["Sky Suite Airport Lounge","KLIA T1 Satellite and T2","24h"],["Plaza Premium Lounge","KLIA T1 Contact Pier and T2","24h"],["Capsule Transit MAX","KLIA T2","24h"]],"E":[["Travellers Bar & Grill @ Sama Sama Hotel","KLIA T1","16:00-01:00"]],"R":[["Capsule Transit sleep pods (3-hour bed per visit)","KLIA T1, and T2 airside and landside","24h"],["Kepler Club (sleep rooms)","KLIA T1 and T1 Satellite","24h"]]},"DPS":{"L":[["Concordia Lounge","International","06:00-02:00"],["Blue Sky Premier Lounge","Domestic","05:30-21:30"],["Prayana Lounge","Domestic","05:00-22:00"]],"E":[["Flight Club DPS","International","05:00-01:00"]]},"SGN":{"L":[["Rose Business Lounge","International","24h"],["Jasmine Halal Lounge","International","24h"],["SH Premium, The SENS and Lotus Premier lounges","Domestic Terminal 3",""],["Le Saigonnais Business Lounge","Domestic Terminal 1","06:00-23:55"]]},"CMB":{"L":[["Lotus First Class Lounge","Main Terminal","24h"],["Palm Strip Lounge","Main Terminal","24h"]],"E":[["Soo Ceylon Café and Tea Lounge","Main Terminal","24h"]]},"MLE":{"L":[["Huvandhumaa Lounge","Seaplane Terminal","06:00-17:30"],["Moonimaa Lounge","Domestic Terminal","06:00-23:00"]]},"KTM":{"L":[["Horizon Lounge by Soaltee","International","06:00-01:00"],["Executive Lounge","International","06:00-23:00"]]},"HND":{"L":[["Sky Lounge South","T3 (international)","24h"],["TIAT Lounge","T3 (international)","01:00-05:00"],["Power Lounge Premium","T2","06:30-23:59"],["Lounge Us","T2","06:00-21:30"],["Power Lounges","T1 and T2","09:00-16:00"],["Forest Lounge","T1","06:00-19:00"],["Airport Cafe Lounge NODOKA","Haneda Airport Garden (landside)","24h"]],"E":[["All Day Dining Grande Aile","Haneda Airport Garden","11:00-15:00"]],"S":[["Foot Bath Cafe & Body Care LUCK","T1 and Airport Garden","10:00-20:00"]]},"ICN":{"L":[["Sky Hub Lounge","T1, T1 Concourse and T2","T2 east 24h; others to 21:30 or 22:00"],["Matina Lounge","T1 and T2","06:00-22:00"]]},"TPE":{"L":[["Plaza Premium Lounge The Blossom (Zone D)","T1","24h"],["Plaza Premium Lounge The Jade (Zone C)","T1","05:00-23:00"],["Oriental Club Lounge","T2","24h"],["Plaza Premium Lounges The Crest and The Terroir (Zone A)","T2","05:00-23:00"]],"E":[["homee KITCHEN","T1","06:00-23:00"]]},"MNL":{"L":[["PAGSS Premium Lounge","T1","24h"],["Marhaba Lounge","T1","07:00-00:00"],["A Lounge","T3","24h"],["PAGSS Lounge","T3","00:00-15:00"]]},"KTI":{"L":[["Plaza Premium Lounge","Main Terminal","06:00-00:00"]]},"PVG":{"L":[["China Eastern lounges (No.35, 36, 77, 101, 137) and Juneyao Air lounges (No.72, 86)","T1, T2 and satellites S1/S2",""],["VIP Lounges (several, numbered)","T1, T2 and satellites S1/S2",""]]},"GYD":{"L":[["Absheron Lounge","T1","24h"],["Salam Lounge","T1","24h"],["Baku Club","T1","24h"],["Premium Bank Lounge","T1","24h"],["Mugam Lounge","T2","24h"]]},"TBS":{"L":[["Primeclass Lounge","Main Terminal","24h"]]},"LHR":{"L":[["Plaza Premium Lounge","T2, T3, T4 and T5","T2 05:00-21:30; T5 05:30-21:30; T4 05:00-22:00; T3 06:00-14:00"],["No1 Lounge","T2 and T3","05:00-21:00/22:00"],["My Lounge","T3","05:00-22:00"],["Blush Lounge by Plaza Premium","T4","07:00-10:30"]],"E":[["Evergreen Bar & Restaurant","T3","05:00-22:00"],["The Globe Pub & Kitchen","T5","06:30-21:00"]]},"CDG":{"L":[["YotelAir (cabins; counts as a visit)","T2E","24h"]]},"FCO":{"L":[["Plaza Premium Lounge","T1 and T3","T1 04:30-21:30; T3 05:00-22:30"],["Prima Vista Lounge","T1 and T3 (Portus)","05:15-22:45"],["TAV Primeclass","T1","05:30-22:00"]]},"MXP":{"L":[["Montale Exclusive Lounge","T1","06:00-22:00"],["Pergolesi Classic Lounge","T1","06:00-22:00"],["Alda Merini Classic Lounge","T2","05:00-22:00"]]},"MAD":{"L":[["Neptuno Lounge","T4 Satellite (non-Schengen)","24h"],["Plaza Mayor","T4","05:00-22:00"],["Cibeles","T1","24h"],["Puerta de Alcalá","T2","24h"],["Puerta del Sol","T3","05:00-19:00"],["Aerotel Madrid","T4","06:00-14:00"]],"E":[["Olivia & Bellota","T4","05:30-21:00"],["Soho","T4 Satellite","05:00-00:00"],["Pannus","T3","04:30-21:00"]],"R":[["GettSleep pods","T4 Satellite",""]]},"BCN":{"L":[["Sala VIP Pau Casals","T1","04:30-23:50"],["Premium VIP Lounge","T1","07:00-22:00"],["Sala VIP Miró and Colomer","T1","06:00-21:00"],["Sala VIP Canudas","T2","06:00-21:00"]],"E":[["ALAS","T1","09:00-21:00"],["Oliva & Bellota","T2","05:00-22:00"]]},"ZRH":{"L":[["Aspire Lounge","Main Terminal","05:15-21:00"],["Primeclass Lounge","Main Terminal","06:00-22:30"],["Marhaba Lounge","Main Terminal","05:15-20:00"]]},"FRA":{"L":[["LuxxLounge","T1","06:30-21:30"],["Priority Lounge","T3","06:15-21:15"],["SkyTeam Lounge","T3","06:30-22:00"],["Air France Lounge","T3","05:00-20:00"]]},"AMS":{"L":[["Aspire Lounge No.41","Departure Hall 2","06:00-21:00"],["Aspire Lounge No.26","Departure Hall 1","06:00-21:00"]],"S":[["XpresSpa","Departure Hall 2","07:00-21:00"]]},"ATH":{"L":[["Skyserv Aristotle Onassis Lounge","Hall A","05:00-22:00"],["Skyserv Melina Merkouri Lounge","Hall B","06:00-22:00"],["Goldair Handling Lounges (Extra, Intra, x AIA)","Halls A and B, Satellite",""]]},"LIS":{"L":[["ANA Lounge","T1","04:00-23:00"]]},"OSL":{"E":[["Trattoria Tavolare","Main Terminal","10:00-20:00"]]},"HEL":{"L":[["Plaza Premium Lounge","Main Terminal","06:00-23:59"],["Aspire Lounges (by Gates 13 and 27)","T2","05:00-21:00"]]},"JFK":{"L":[["Air India Lounge","T4","08:00-22:30"],["Primeclass Lounge","T1","09:00-23:59"],["VIP ONE Lounge","T1","08:00-00:00"],["Turkish Airlines Lounge","T1","09:00-00:00"],["Air France Lounge","T1","07:00-00:00"],["Virgin Atlantic Clubhouse","T4","05:00-13:30"],["Lufthansa Business Lounge","T1","17:30-22:30"]],"R":[["Minute Suites (private rooms)","T4 and T8","24h"]],"S":[["Xwell","T4","08:00-22:00"],["Be Relax Spa","T1","11:00-23:00"]],"O":[["Gameway gaming lounge","T5 and T8",""]]},"SFO":{"L":[["Air India Maharajah Lounge","International Terminal A","07:00-23:59"],["Golden Gate Lounge","International Terminal A","07:00-20:00"],["China Airlines Lounge","International Terminal A","08:00-20:30"],["Virgin Atlantic Clubhouse","International Terminal A","09:00-12:00"],["The Club SFO","T1","04:30-23:30"]],"E":[["Mustards Bar & Grill","International Terminal G","07:00-20:00"],["Lark Creek Grill","T2","05:00-22:00"],["Aletitude","T3",""]]},"YYZ":{"L":[["Plaza Premium Lounges (international, US and domestic)","T1 and T3","from 05:30"],["KLM Crown Lounge","T3","08:00-20:30"]],"S":[["Be Relax Spa","T1 and T3","09:00-19:00"]]},"YVR":{"L":[["SkyTeam Lounge (international)","International","24h"],["Plaza Premium Lounges (international, US and domestic)","International and Domestic",""]]},"MEX":{"L":[["The Grand Lounge Elite","T1","24h"],["Lounge 19","T1","24h"],["The Lounge Mexico","T1","24h"],["VIPort Lounge","T1 and T2","24h"],["The Harmony Lounge","T2","24h"],["Celeste Lounge","T1","15:00-23:00"]],"E":[["Modelo Cocina Urbana","T2","24h"]]},"SYD":{"L":[["Plaza Premium Lounge (international departures)","T1","06:00-22:00"],["The House","T1","05:00-22:00"],["Plaza Premium Lounge (international arrivals)","T1","06:00-20:00"],["Plaza Premium Lounge and REX Lounge","T2 (domestic)",""]],"E":[["Peroni Bar","T1","04:00-21:00"],["Bistro Bar 2020 and The Fat Yak","T2",""],["Luke's Bistro & Bar","T3","05:00-20:00"]]},"MEL":{"L":[["Plaza Premium Lounge","T2 (international)","08:30-23:59"],["Aspire Lounge","T2","07:00-23:59"],["Marhaba Lounge","T2","05:00-23:00"],["REX Lounge","T4","06:00-19:00"]],"E":[["Bar Pulpo by MoVida, Pickett's Deli, Urban Provedore, Cafe Sol","T2",""],["Little Lygon","T1","06:00-20:00"],["Stomping Ground and Biggie Smalls","T3",""],["Quikshots","T4","04:30-20:30"]]},"AKL":{"L":[["Strata Lounge","International","04:30-00:30"]]},"MCT":{"L":[["Primeclass Lounge","Main Terminal","24h"]],"S":[["Be Relax Spa","Main Terminal","24h"]]},"RUH":{"L":[["Plaza Premium Lounge","T1","24h"]]},"JED":{"L":[["Plaza Premium Lounge (international departures)","T1","24h"],["naSmiles Lounge","Domestic","24h"]]},"CAI":{"L":[["CAC Lounge by Plaza Premium & EAS","T1, T2 and T3","24h"],["AHLEIN Premium and Emerald Lounges","T2 and T3","24h"]]},"AMM":{"L":[["Crown Lounge","Main Terminal","24h"],["Plaza Premium Lounge","Main Terminal","24h"]]},"NBO":{"L":[["Aspire Nairobi","T1B","24h"],["Plaza Premium Lounge","T1D","24h"],["Turkish Airlines Star Alliance Lounge","T1E","24h"],["Mount Kenya and Mara Lounges","T2","24h"]]},"MRU":{"L":[["Amédée Maingard Lounge","Main Terminal","05:00-00:00"],["Salon Nénuphar","Main Terminal","05:00-23:30"]]},"SEZ":{"L":[["Salon Vallée de Mai","International",""],["Payanke Lounge","Domestic","04:00-23:59"]]},"PRG":{"L":[["Erste Premier Lounge","T1 and T2","05:00/05:30-22:00"]],"E":[["Pilsner Urquell Original Restaurant","T1 and T2","07:00-21:00"],["Bottega Prosecco Bar/Restaurant","T1 and T2",""],["AeroPorto","T2","07:00-21:00"]]},"BUD":{"L":[["Plaza Premium Lounge (non-Schengen)","T2B","05:00-22:00"],["Platinum Lounge","T2A (Schengen) and T2B (non-Schengen)","05:00-22:00"],["SkyCourt Lounge","T2 SkyCourt","04:30-21:00"]]},"ZAG":{"L":[["Primeclass Lounge","Main Terminal","05:00-23:00"]]},"DBV":{"L":[["Adriatic Lounge","Terminal","05:00-22:30"],["Sky Lounge","Terminal","08:30-21:00"]]},"KEF":{"E":[["ELDA","Main Terminal","04:00-23:40"],["Jómfrúin","Main Terminal","04:00-18:00"]]},"JRO":{"L":[["Twiga Lounge by Aspire","Main Terminal","05:00-22:00"]]},"ZNZ":{"L":[["The Premium Lounge (departures)","T2","24h"],["Marhaba Zanzibar","T3","24h"],["Paradise Arrival Business Lounge (arrivals)","T2","24h"]]},"DAR":{"L":[["CIP Lounge","T3","24h"],["Equity Aviation Lounge","T1","05:30-20:00"]]},"HAN":{"L":[["SH Premium Lounge Ha Noi (two lounges)","T2 (international)","06:00-02:00"],["SH Premium Lounge Ha Noi","T1 (domestic)","04:30-23:00"],["ASG Sky Lounge","T1 (domestic)",""]]},"ALA":{}};
 const AP2 = { kh: [ "KTI" ] };
 TG.forEach((c => { const o = {}; (AP2[c.id] || c.ap || []).forEach((a => { PP[a] && (o[a] = PP[a]); })), Object.keys(o).length && (c.pp = o); }));
 const kh = TG.find((c => "kh" === c.id)); kh && (kh.apt = "Phnom Penh: flights now use Techo International Airport (KTI), about 30 km south of the city; it replaced the old Phnom Penh airport (PNH) on 9 September 2025. Allow 40–70 minutes by road to the centre.", kh.isrc = (kh.isrc || []).concat([ "https://recberlin.mfaic.gov.kh/en-us/0d908429-6744-4790-c330-08ddf10f8d98/techo-international-airport-kti-officially-opens" ]));
})();
// 16 Dec: each card's lounge programme abroad, from the bank's own card page, where its lounge text names none
const LNG_CARD = { dcb: "Diners Club", bizblack: "Diners Club", marriott: "Diners Club", infinia: "Priority Pass", regalia: "Priority Pass", tataneu: "Priority Pass", reserve: "Priority Pass", magnus: "Priority Pass", m4b: "Priority Pass", burgprivate: "Priority Pass", pioneerheritage: "Priority Pass", marquee: "LoungeKey", aurum: "DreamFolks", sbielite: "Priority Pass", timesblack: "Priority Pass", amexplat: "Priority Pass", solitaire: "Priority Pass", aviosind: "Priority Pass", mayura: "IDFC FIRST", ashva: "IDFC FIRST" };
const TG_NET = [ [ "vinf", "Visa Infinite" ], [ "vsig", "Visa Signature" ], [ "vplat", "Visa Platinum" ], [ "mwe", "Mastercard World Elite" ], [ "mw", "Mastercard World" ], [ "mplat", "Mastercard Platinum" ], [ "rupay", "RuPay" ], [ "amex", "American Express" ], [ "diners", "Diners Club" ] ], TG_RULES = [ "Always pay and withdraw in the local currency. When a card machine or ATM offers to charge you in rupees, say no: that conversion (DCC) usually costs 3–8% extra.", "Use a card with a low or zero forex markup for spending, and keep a second card on a different network in another bag.", "For cash, a zero-markup debit card or a forex card usually beats a credit card: most credit cards charge a cash fee plus interest from the day you withdraw. IDFC FIRST's Mayura and FIRST Power+ are the exception: ₹199 + GST a withdrawal and no interest until the due date. On other IDFC FIRST cards check the terms first.", "Withdraw larger amounts less often; most foreign ATMs and Indian banks charge per withdrawal. Avoid stand-alone Euronet-style ATMs.", "International credit-card spends sit outside the LRS limit and carry no TCS. Forex cards, debit cards and cash count under LRS, with TCS only above ₹10 lakh in a financial year.", "Book flights and hotels from India on your card's travel portal or with points; pay local bills on the card that returns most abroad.", "Where the country refunds VAT to tourists, keep the tax-free forms and receipts together and get them stamped before you check in your bags." ];

// 16 Dec: HSBC's TravelOne milestone terms count "all types of sales transactions", naming bill payments and insurance
// payments, though neither earns points. They now count toward the ₹12 lakh milestone (and, assumed, the ₹8 lakh waiver).
(() => {
 const c = CARDS.find((x => "travelone" === x.id));
 c && ([ "insurance", "utilities" ].forEach((k => { c.r[k] = (c.r[k] || []).concat([ { r: 0, wv: 1, via: "No points, but counts toward the ₹12L milestone and the ₹8L fee waiver" } ]); })), c.notes.push("Insurance premiums and bill payments earn no points but count toward the ₹12 lakh milestone (HSBC's milestone terms name them); the planner assumes they count toward the ₹8 lakh fee waiver too."), c.msSrc = "https://hsbc.co.in/content/dam/hsbc/in/documents/milestone-benefits-2-tnc.pdf");
})();
// F-21 (28 Nov 2026): product or terms pages for cards that had no source
[ [ "eazydiner", "https://www.indusind.bank.in/in/en/personal/cards/credit-card/eazydiner-credit-card.html" ], [ "primus", "https://www.axis.bank.in/docs/default-source/default-document-library/credit-cards/terms-and-conditions-for-axis-bank-primus-credit-card.pdf" ], [ "sbimileselite", "https://www.sbicard.com/en/personal/credit-cards/travel/sbi-card-miles-elite.page" ], [ "sbimilesprime", "https://www.sbicard.com/en/personal/credit-cards/travel/sbi-card-miles-prime.page" ], [ "sbimiles", "https://www.sbicard.com/en/personal/credit-cards/travel/sbi-card-miles.page" ], [ "powermiles", "https://www.equitasbank.com/personal-banking/pay/credit-cards/powermiles-credit-card" ] ].forEach((([id, url]) => {
 const c = CARDS.find((c => c.id === id));
 c && !c.source && (c.source = url, c.sourceChecked = "2026-11-28");
}));

/* Axis changes effective 1 Jan 2027 (Axis notices and Magnus pages, Dec 2026). Later phases (1 Apr no pooling, 1 Jul fees) are notes only. */
(() => {
 const J = "From 1 Jan 2027", C = id => CARDS.find((c => c.id === id)), rt = (c, o, n) => {
  for (const k in c.r) c.r[k].forEach((l => { l.via && (l.via = l.via.split(o).join(n)); }));
 };
 const m = C("magnus"), b = C("m4b"), at = C("atlas");
 m.tier = { at: 15e4, lo: 6, hi: 12, cap: 2e4 }, m.pools.TE = { cap: 5e4, label: "Travel EDGE 5X on ₹50,000 of bookings a month" };
 b.tier = { at: 15e4, lo: 6, hi: 12, cap: 4e4 }, b.pools.TE = { cap: 1e5, label: "Travel EDGE 5X on ₹1L of bookings a month" };
 rt(m, "35 above ₹1.5L of spend in a month", "24 above ₹1.5L of spend in a month (extra capped at 20,000 points)"), rt(m, "35 above ₹1.5L a month", "24 above ₹1.5L a month");
 rt(b, "35 above ₹1.5L of spend in a month", "24 above ₹1.5L of spend in a month (extra capped at 40,000 points)"), rt(b, "35 above ₹1.5L a month", "24 above ₹1.5L a month");
 const fixN = (c, cap) => c.notes = c.notes.map((n => n.split("everything earns 35 points per ₹200").join("everything earns 24 points per ₹200 (35 until 31 Dec 2026)").split("The 35 points per ₹200 apply only to spend between ₹1.5 lakh and your credit limit plus ₹1.5 lakh in a month; above that the rate drops back to 12. The planner does not apply this ceiling.").join("The 24 points per ₹200 (35 until 31 Dec 2026) apply only to spend between ₹1.5 lakh and your credit limit plus ₹1.5 lakh in a month, and the extra points stop at " + cap + " a month; then the rate drops back to 12. The planner applies the " + cap + "-point cap but not the credit-limit ceiling.")));
 fixN(m, "20,000"), fixN(b, "40,000");
 m.notes.unshift(J + ": 24 points per ₹200 above ₹1.5 lakh a month (was 35), extra points capped at 20,000 a month; Travel EDGE 5X only on the first ₹50,000 of bookings a month, then 12 per ₹200. Transfers stay 5:2.");
 m.notes.push("Coming later (not yet in the numbers): from 1 Apr 2027 Magnus points cannot be pooled with other Axis cards; from 1 Jul 2027 the fee rises to ₹15,000 + GST, waived only with ₹30 lakh of relationship value (excluding demat) in 9 of 12 months, or for Burgundy Salary holders with salary credits in 9 of 12 months.");
 b.notes = b.notes.filter((n => !n.startsWith("Same earn as Magnus, but points move at 5:4")));
 b.notes.unshift(J + ": 24 points per ₹200 above ₹1.5 lakh a month (was 35), extra points capped at 40,000 a month or at spend up to your credit limit + ₹1.5 lakh if lower; Travel EDGE 5X only on the first ₹1 lakh a month. Transfers drop from 5:4 to 5:2 for Group A and 5:3 for Group B, capped at 1.5 lakh and 6 lakh points a year.");
 b.notes.push("Coming later (not yet in the numbers): from 1 Apr 2027 points cannot be pooled with other Axis cards; from 1 Jul 2027 the fee rises to ₹40,000 + GST, waived only with ₹75 lakh of relationship value (excluding demat) in 9 of 12 months, even for cards that pay no fee today.");
 at.notes.unshift(J + ": transfers drop to 2 EDGE Miles for 1 partner mile in Group A and 1:1 in Group B (most partners are 1:2 today). Transfer before 31 Dec 2026 to keep 1:2.");
 at.notes.push("Coming later (not yet in the numbers): the fee doubles to ₹10,000 + GST for renewals on or after 1 Jul 2027.");
 Object.assign(CUR.axisRP, { label: "Axis EDGE points (Magnus for Burgundy)", simple: .4, savvy: .64, max: 1.5, how: J + ": 5:2 to Group A airlines such as KrisFlyer and Air India, 5:3 to Group B (was 5:4)", xa: { cap: 15e4, b: .4 } });
 Object.assign(CUR.axisEM, { label: "Axis EDGE Miles (Atlas)", savvy: 1.4, max: 2, how: J + ": 2:1 to Group A airlines, 1:1 to Group B such as Lufthansa Miles & More (was 1:2); Travel EDGE ₹1 a mile", xa: { cap: 3e4, b: .5 } });
 const setr = (k, A, B) => XFER[k].partners.forEach((p => { const [na, nb] = "A" === p.g ? A : B; p.b / p.a > nb / na && (p.a = na, p.b = nb); }));
 setr("axisRP", [ 5, 2 ], [ 5, 3 ]), setr("axisEM", [ 2, 1 ], [ 1, 1 ]);
 XFER.axisRP.cap = J + ": Group A 1.5 lakh points a year, Group B 6 lakh (was 2 lakh and 8 lakh); resets 1 January. From 1 Apr 2027 these points cannot be pooled with other Axis cards.";
 XFER.axisEM.cap = "Group A 30,000 Miles a year, Group B 1.2 lakh, 1.5 lakh in total. " + J + " Group A moves to 2:1 and Group B to 1:1.";
 const pt = PORTALS.find((p => (p.notes || []).some((n => n.startsWith("Magnus and Magnus for Burgundy: 5X")))));
 pt && (pt.notes = pt.notes.map((n => n.startsWith("Magnus and Magnus for Burgundy: 5X") ? "Magnus: 5X on ₹50,000 of bookings a month, Magnus for Burgundy on ₹1 lakh (from 1 Jan 2027; ₹2 lakh until then). Both move points at 5:2 to Group A airlines from 1 Jan 2027 (Burgundy 5:3 to Group B)." : n)));
 for (const k of [ "krisflyer", "jal", "airindia", "flyingblue" ]) (PROGS[k] && PROGS[k].feeds || []).forEach((f => {
  "axisRP" === f.cur && (f.a = 5, f.b = 2, f.how = f.how.split("5:4").join("5:2 (from 1 Jan 2027)")), "axisEM" === f.cur && (f.a = 2, f.b = 1, f.how = f.how.split("1:2").join("2:1 (from 1 Jan 2027)"));
 }));
 PROGS.jal && PROGS.jal.steps && PROGS.jal.steps.forEach((s => { Array.isArray(s) && "string" == typeof s[1] && (s[1] = s[1].split("Axis 5:4").join("Axis 5:2 (Magnus for Burgundy from 1 Jan 2027)")); }));
 TIPS.offline && (TIPS.offline = TIPS.offline.split("Magnus 35 points per ₹200 once a month passes ₹1.5 lakh").join("Magnus 24 points per ₹200 once a month passes ₹1.5 lakh (from 1 Jan 2027)"));
 REDEEM.axisRP[0] = [ "KrisFlyer, Air India or JAL", "5:2", "0.72", "From 1 Jan 2027 (5:4 until then); Group A cap 1.5 lakh points a year", "0.36" ];
 REDEEM.axisRP[1][3] = "Same 5:2 as other Group A partners from 1 Jan 2027";
 REDEEM.axisRP.splice(2, 0, [ "Lufthansa Miles & More (Group B)", "5:3", "0.84", "From 1 Jan 2027; Group B cap 6 lakh points a year", "0.42" ]);
 REDEEM.axisEM[0] = [ "KrisFlyer, JAL or Air India", "2:1", "0.9", "From 1 Jan 2027 (1:2 until then); Group A cap 30,000 miles a year", "0.45" ];
 REDEEM.axisEM.splice(2, 0, [ "Lufthansa Miles & More (Group B)", "1:1", "1.4", "From 1 Jan 2027; Group B cap 1.2 lakh miles a year", "0.7" ]);
 CHANGES.unshift({ d: "2027-01-01", bank: "Axis", t: "Magnus and Magnus for Burgundy: 24 points per ₹200 above ₹1.5 lakh a month (was 35), extra capped at 20,000 (Magnus) or 40,000 (Burgundy) points a month; Travel EDGE 5X only on ₹50,000 (Magnus) or ₹1 lakh (Burgundy) a month. Burgundy transfers 5:2 Group A, 5:3 Group B.", src: "https://www.axis.bank.in/cards/credit-card/axis-bank-magnus-credit-card" }, { d: "2027-01-01", bank: "Axis", t: "Atlas transfers: 2 EDGE Miles = 1 partner mile in Group A, 1:1 in Group B (was 1:2)." }, { d: "2027-04-01", bank: "Axis", t: "Magnus and Magnus for Burgundy points can no longer be pooled with other Axis cards." }, { d: "2027-07-01", bank: "Axis", t: "Fees: Magnus ₹15,000 + GST (waiver ₹30L relationship value), Magnus for Burgundy ₹40,000 + GST (waiver ₹75L relationship value), Atlas ₹10,000 + GST for renewals from this date." });
 DEADLINES.unshift({ date: "2026-12-31", t: "Axis: transfer at the old ratios before 1 Jan", d: "From 1 Jan 2027 Magnus for Burgundy moves from 5:4 to 5:2 (Group A) and Atlas from 1:2 to 2:1 (Group A). Transfer points you plan to use for flights before 31 Dec, within this year's caps." });
})();

/* Backlog fixes, 2 Dec 2026: rent platform fee (P0-04), unknown forex markups (P2-19/20), BOBCARD Etihad bonus miles (P2-10), Amazon Pay ICICI status and 2026 fees (P1-03). */
(() => {
 const C = id => CARDS.find((c => c.id === id)), PF = 1.18;
 const rc = CATS.find((c => "rent" === c.id));
 rc && (rc.hint = "Paid through a rent platform; its fee of about 1% + GST is taken off");
 CARDS.forEach((c => {
  (c.r.rent || []).forEach((l => {
   if (!(l.r > 0) || /platform|convenience/i.test(l.via || "")) return;
   l.fee = Math.round(100 * ((l.fee || 0) + PF)) / 100, l.via = (l.via || "") + "; plus about 1% + GST platform fee (NoBroker Pay; CRED, PhonePe and Paytm stopped card rent under RBI rules)";
  }));
  null == c.fx && !c.directoryOnly && (c.fx = 4.13, c.fxGuess = 1, (c.notes = c.notes || []).push("Forex markup not found on the issuer's summary page, so the usual 3.5% + GST is assumed for spends abroad."));
 }));
 const et = C("bobetihad");
 et && (et.ms = (et.ms || []).concat([ {
  at: 6e5,
  pts: 6e3,
  label: "500 miles each month with ₹50,000 spend in four or more transactions (₹6L a year, every month)"
 }, {
  at: 16e5,
  pts: 16e3,
  label: "4,000 miles each quarter with ₹4L spend (Etihad's partner page; all four quarters, ₹16L a year)"
 } ]), et.notes = (et.notes || []).filter((n => !/does not publish the conditions/.test(n))).concat([ "Bonus miles counted: 500 a month on ₹50,000 in four or more transactions, 4,000 a quarter on ₹4L (Etihad's partner page; some trackers say ₹3L), and 24,000 a year on ₹12L. Each counts only if your spend is spread evenly." ]));
 const ap = C("amazonpay");
 ap && (ap.notes = (ap.notes || []).concat([ "Still open and lifetime free; ICICI and Amazon renewed the card for seven years in Sep 2025, with forex cut to 1.99% + GST.", "2026 fees: 1% on Amazon Pay wallet loads of ₹5,000 or more, 2% on online gaming, and 1% on transport spends above ₹50,000 a month." ]));
})();

/* Release C, 4 Dec 2026: every card's spend abroad is explicit. Spend abroad must be paid with some card, so the
   engine routes it to the least-bad card in the set even when that is a cost (markup minus earn), and it counts
   toward fee waivers and milestones. Sources: Axis ACE and Flipkart Axis terms (all spends except listed categories
   earn the base cashback), SBI Cashback FAQ (online and card-machine spends earn; no foreign exclusion; Paisabazaar
   and TechnoFino report foreign spends earning), HSBC's Live+ notice (no 1.5% abroad since the 1.99% markup),
   AU and RBL pages (no points abroad). Where the bank's terms exclude no foreign spends, the base rate is assumed;
   where they are silent on a card with no base earn, nothing is counted. */
(() => {
 const C = id => CARDS.find((c => c.id === id));
 const mk = fx => fx ? ({ 4.13: "3.5% + GST", 2.36: "2% + GST", 2.35: "1.99% + GST", 2.34: "1.99% + GST" })[fx] || fx + "% incl. GST" : "no";
 const base = c => (c.r.offline || [])[0] || null;
 const MK = c => c.fx ? "Markup: " + mk(c.fx) + "." : "No markup.";
 const NOTE = {
  terms: (c, r) => "Spends abroad earn the base rate (" + r + "); the bank's terms exclude no foreign spends. " + MK(c),
  assumed: (c, r) => "Spends abroad: assumed to earn the base rate (" + r + "), as the bank's terms exclude no foreign spends; not confirmed in writing. " + MK(c),
  issuer: c => "Spends abroad earn nothing (bank's own page). " + MK(c),
  unclear: c => "Spends abroad are counted as earning nothing because the bank's terms don't say. " + MK(c)
 };
 const set = (id, how, opt) => {
  const c = C(id);
  if (!c || c.r.intl) return;
  const b = base(c), useBase = "terms" === how || "assumed" === how, r = useBase && b ? b.r : 0, rate = (opt && opt.rateTxt) || (b && b.via ? b.via.replace(/;.*$/, "").replace(/^Base /, "").replace(/ (on|outside|elsewhere|eligible)\b.*$/, "").replace(/ \(.*\)$/, "") : r + "%");
  const rule = { r: r, fx: 1, wv: 1, via: (opt && opt.via) || (r > 0 ? rate + " abroad; " + (c.fx ? mk(c.fx) + " markup" : "no markup") : "Earns nothing abroad; " + (c.fx ? mk(c.fx) + " markup" : "no markup")) };
  useBase && b && b.p && (rule.p = Object.assign({}, b.p));
  c.r.intl = [ rule ], c.intlSrc = how;
  const said = (c.notes || []).some((n => /international spends|spends abroad|foreign-currency spends|foreign spends/i.test(n)));
  said && !(opt && opt.note) || (c.notes = c.notes || []).push((opt && opt.note) || NOTE[how](c, rate));
 };
 // the bank's terms decide
 set("ace", "terms", { rateTxt: "1.5% cashback" });
 set("flipkartaxis", "terms", { rateTxt: "1% cashback" });
 set("sbicb", "terms", { via: "1% offline rate on card-machine spends abroad, inside the ₹2,000 offline cap; 3.5% + GST markup", note: "Spends abroad: card-machine payments earn the 1% offline rate and online foreign merchants the 5% online rate (SBI excludes no foreign spends; Paisabazaar and TechnoFino report the same). Markup: 3.5% + GST." });
 set("liveplus", "issuer", { note: "Spends abroad earn nothing: HSBC stopped the 1.5% on foreign spends when it cut the markup to 1.99% + GST." });
 // these three earn nothing abroad and only have spend milestones; whether spend abroad counts toward them is not
 // stated, so it is not counted (wv off)
 [ "auixigo", "rblsafari", "rblsafarilite" ].forEach((id => (set(id, "issuer"), C(id) && C(id).r.intl && delete C(id).r.intl[0].wv)));
 set("phonepeuno", "issuer"), set("phonepeultimo", "issuer");
 // nothing to go on: count no earn
 [ "swiggy", "swiggyblck", "swiggyornge", "jupiteredge", "eazydiner" ].forEach((id => set(id, "unclear")));
 // the terms describe a base rate on all spends with category exclusions only
 [ "tataneu", "tataneusbi", "rupaycb", "axiscash", "titansbi", "sbiprime", "simplyclick", "simplysave", "irctcsbi", "bpclsbi", "octane", "phonepepurple", "eternalsbi", "flipkartsbi", "pixelplay", "pixelgo", "paytmselect", "hdfcfreedom", "bizgrow", "bizpower", "iochdfc", "smartsc", "rblxtra", "energie" ].forEach((id => set(id, "assumed")));
 // UPI-only RuPay cards are not used abroad
 [ "kiwi", "kiwineon" ].forEach((id => {
  const c = C(id);
  c && !c.r.intl && (c.noIntl = 1, (c.notes = c.notes || []).push("A UPI-first RuPay card: not counted for spends abroad."));
 }));
})();

/* Release D, 5 Dec 2026: Kiwi Neon milestones are worked out the way Kiwi's terms describe them (gokiwi.in/neon):
   "3% of eligible spends, minus the cashback already earned under your Kiwi Neon subscription for the year" (4% at
   ₹1L, 5% at ₹1.5L). Eligible spends are all Kiwi spends less exclusions, so online spend at 0.5% gets a bigger top-up
   than Scan & Pay at 2%. The fixed rupee amounts stay as the estimate the search uses before routing is known. */
(() => {
 const k = CARDS.find((c => "kiwineon" === c.id));
 if (!k) return;
 (k.ms || []).forEach((m => {
  m.topup = 5e4 === m.at ? 3 : 1e5 === m.at ? 4 : 15e4 === m.at ? 5 : void 0;
 }));
 k.notes = (k.notes || []).map((n => /Milestone cashback is the tier rate/.test(n) ? "Milestone cashback is the tier rate (3%, 4%, 5%) on all eligible spend up to ₹50,000, ₹1L and ₹1.5L in the membership year, less the cashback already earned, and is not limited by the 1%-of-limit cap. Spend beyond ₹1.5L is counted at the base rate only." : n));
})();

/* Release D, 5 Dec 2026: one-off purchases and the Pay answer earn per full block and respect minimum transactions.
   Points rules described "per ₹N" round down to whole blocks (₹199 on a 5-per-₹200 card earns nothing); Swiggy's 10%/5%
   needs a ₹249 order (otherwise the 1% rule applies); super.money and PIXEL earn nothing under ₹100 (bank pages).
   HDFC's Global Value Programme (1% back abroad, ₹199 + GST a year) needs enrolment, so it is off unless ticked. */
(() => {
 const C = id => CARDS.find((c => c.id === id));
 CARDS.forEach((c => Object.values(c.r || {}).forEach((L => (L || []).forEach((r => {
  if (!r || r.round) return;
  const m = /per (?:full )?₹([\d,]+)/.exec(r.via || "");
  m && (r.round = +m[1].replace(/,/g, ""));
  /₹249 minimum order/.test(r.via || "") && (r.minTxn = 249);
 }))))));
 [ "supermoney", "pixelplay", "pixelgo" ].forEach((id => {
  const c = C(id);
  c && Object.values(c.r).forEach((L => (L || []).forEach((r => r && !r.minTxn && (r.minTxn = 100)))));
 }));
 [ "infinia", "dcb", "bizblack", "regalia", "marriott" ].forEach((id => {
  const c = C(id);
  if (!c) return;
  // 7 Dec 2026: the Global Value Programme is assumed on; the card shows a note to activate it.
  (c.r.intl || []).some((r => /Global Value Programme/.test(r.via || ""))) && (c.notes = (c.notes || []).concat("Abroad figures assume HDFC's Global Value Programme is active: activate it before you travel (₹199 + GST a year) for 1% back on spends abroad, up to ₹1,000 a cycle."));
 }));
})();

/* Release F1: catalogue entries (issuers have not published reward rates) and table entries for the new cards */
(() => {
 DIRECTORY.push({
  id: "paytmau", name: "Paytm AU SFB Credit Card", short: "Paytm AU", bank: "AU", cur: "cash", fee: 0, status: "open", a: "#00baf2", b: "#002e6e", fx: 4.13, directoryOnly: !0, r: {},
  perks: "Lifetime free RuPay card; up to 2% on Paytm UPI, 5% on Paytm Travel and Paytm Gold, 1% on recharges and bills; up to 12 family lounge visits a year (up to 4 people a visit) on round trips of ₹5,000+ booked on Paytm",
  notes: [ "Not scored: AU and Paytm have not published the rate on other card spends or the monthly caps. 1 point = ₹1 in Paytm Gold, ₹0.50 otherwise.", "Forex markup up to 3.5% + GST." ],
  source: "https://paytm.com/loans-credit-cards/credit-cards/ausfb/", checked: "2026-12-08"
 }, {
  id: "nexteria", name: "Union Bank Nexteria", short: "Nexteria", bank: "Union Bank", cur: "cash", fee: 0, status: "open", a: "#1d3c78", b: "#08142c", directoryOnly: !0, r: {},
  perks: "Union Bank's first metal card, on RuPay Ekaa: unlimited domestic and international lounge visits for the cardholder and 2 family visits a quarter (cardholder plus 3); 4 golf rounds a year",
  notes: [ "Not scored: Union Bank's page does not show the fee or the reward rates." ],
  source: "https://www.unionbankofindia.bank.in/en/details/nexteria-credit-card", checked: "2026-12-08"
 });
 const has = id => CARDS.some((c => c.id === id));
 has("tiger") && LOUNGES.push({ card: "tiger", dom: "2 a quarter", intl: "2 a year (Priority Pass)", guest: "None", rule: "No spend condition published" });
 has("ashva") && LOUNGES.push({ card: "ashva", dom: "4 a quarter", intl: "2 a quarter (DreamFolks)", guest: "None", rule: "₹20,000 spend in a calendar month opens the next month's visits; 4 railway lounge visits a quarter on the same condition" });
 has("wowblack") && LOUNGES.push({ card: "wowblack", dom: "1 a quarter", intl: "None", guest: "None", rule: "₹20,000 spend in the month" });
 has("lumiere") && LOUNGES.push({ card: "lumiere", dom: "Unlimited", intl: "Unlimited", guest: "10 a year in India and 10 abroad", rule: "No spend condition; turn on international use before visiting lounges abroad" });
 ELIG.tiger = "IndusInd and Tiger Fintech decide eligibility; no income figure published.";
 ELIG.hellocb = "IDFC FIRST page: interest-free cash withdrawals; check IDFC for income or fixed-deposit terms.";
 ELIG.wowblack = "Backed by an IDFC FIRST fixed deposit; no income proof needed.";
 ELIG.lumiere = "By application on RBL's site; no income figure published.";
 REDEEM.idfcAs = [ [ "Flights and hotels in the IDFC app", "", "0.40", "" ], [ "Vouchers, products, pay with points", "", "0.25", "" ] ];
 REDEEM.rblLum = [ [ "Flights, hotels or 1:1 miles", "", "1.00", "Not convertible to cash" ] ];
})();

/* Release E: lounge and eligibility entries for the new cards (these tables are defined after the card list) */
(() => {
 CARDS.some((c => "idfcwealth" === c.id)) && LOUNGES.push({ card: "idfcwealth", dom: "1 a quarter", intl: "1 a quarter (DreamFolks)", guest: "None", rule: "₹20,000 spend in the previous calendar month; unused visits do not carry over. In India, show the card itself (EliteAssist has run IDFC's domestic lounges since DreamFolks left in September 2025); abroad, show the DreamFolks card or book on DreamFolks' website" });
})();

/* Release E: the same IDFC note on Select (13 Sep 2026 letter keeps points abroad with 0% markup) */
(() => {
 const c = CARDS.find((c => "idfcselect" === c.id));
 c && (c.notes = c.notes || []).push("IDFC's 9 Sep 2026 letter said international spends would stop earning points from 26 Oct 2026; its 13 Sep letter reversed that, so points abroad continue with 0% markup. Some review sites still report the cut.");
})();

/* Release F, 5 Dec 2026: card data sweep. Each change below was checked against the issuer's own page or terms on
   5 Dec 2026, with an independent source where they disagreed. */
(() => {
 const C = id => CARDS.find((c => c.id === id));
 const ck = (id, src) => { const c = C(id); c && (c.checked = "2026-12-05", src && (c.source = src)); return c; };
 const swapNote = (c, re, txt) => { if (!c) return; c.notes = (c.notes || []).filter((n => !re.test(n))); txt && c.notes.push(txt); };
 // IndianOil Axis Premium: Axis's current product page says ₹30,000; the older terms PDF said ₹1 lakh
 swapNote(ck("axisioilprem", "https://www.axis.bank.in/cards/credit-card/indianoil-premium-credit-card"), /fee waiver, but the current product page/, "Axis's current product page (checked 5 Dec 2026) waives the fee at ₹30,000 a year; an older terms PDF said ₹1 lakh, and some review sites still quote it.");
 // Emeralde Private Metal: government payments earn nothing (ICICI's Nov 2024 revision for this card); the 1,000-point cap is per category
 const epm = ck("epm");
 if (epm) {
  epm.r.govt = [ { r: 0, via: "No points on government payments (ICICI's revision for this card, Nov 2024)" } ];
  epm.r.utilities = [ { r: 3, via: "Direct; 1,000 points a cycle cap", p: { UG: 3 } } ];
  epm.pools && epm.pools.UG && (epm.pools.UG.label = "Utilities, 1,000 points a cycle");
  swapNote(epm, /government payments as utilities/, "Earns nothing on fuel, rent, tax and government payments. Grocery, utilities and education each earn up to 1,000 points a cycle; insurance up to 5,000.");
 }
 // Jupiter Edge+: the key fact statement gives 3.5% markup on the RuPay card
 const ju = ck("jupiteredge", "https://jupiter.money/edge-csb-card-kfs");
 if (ju) {
  delete ju.fxGuess;
  swapNote(ju, /Forex markup not found/, "Markup abroad is 3.5% + GST on the RuPay card (Jupiter's key fact statement). Jupiter's terms of 30 Oct 2026 add an Edge+ Mastercard for a one-time ₹999; reviews report 0% markup on it, not modelled here.");
 }
 // Pioneer Heritage: IndusInd's own update page confirms 0% markup from 5 Oct 2024
 swapNote(ck("pioneerheritage", "https://www.indusind.bank.in/in/en/personal/cards/credit-card/pioneer-heritage-credit-card.html"), /Sources disagree on the fee and forex markup/, "IndusInd cut the markup to 0% on 5 Oct 2024 (its own updates page). The annual fee is ₹25,000 + GST, reversed at ₹10 lakh a year; the joining fee is ₹90,000 + GST (IndusInd's MITC). Reviews say new and renewed cards are plastic from April 2026.");
 // checked with no change
 ck("sbielite"), (ck("icicimmt") || {}).checked = "2026-12-11", ck("solitaire"), ck("airtelaxis", "https://www.axis.bank.in/retail/cards/credit-card/airtel-axis-bank-credit-card");
 // spends abroad: written sources now confirm the base rate
 const up = (id, txt) => { const c = C(id); if (!c || "assumed" !== c.intlSrc) return; c.intlSrc = "terms", swapNote(c, /^Spends abroad: assumed/, txt), c.checked = "2026-12-05"; };
 up("tataneu", "Spends abroad earn 1.5% NeuCoins: Tata's launch release says non-Tata purchases, in India or abroad, earn the card's base rate. Markup: 2% + GST.");
 up("simplyclick", "Spends abroad earn 1 point per ₹100: SBI Card's reward FAQ excludes no foreign spends. Markup: 3.5% + GST.");
 up("simplysave", "Spends abroad earn 1 point per ₹150: SBI Card's reward FAQ excludes no foreign spends. Markup: 3.5% + GST.");
})();

/* Release F2, 5 Dec 2026: markups that were guesses and earn-abroad rules that were assumed, checked against
   each issuer's schedule of charges, MITC or reward terms. */
(() => {
 const C = id => CARDS.find((c => c.id === id));
 const D = "2026-12-05";
 const ck = (id, src) => { const c = C(id); c && (c.checked = D, src && !c.source && (c.source = src)); return c; };
 const swap = (c, re, txt) => { if (!c) return; c.notes = (c.notes || []).filter((n => !re.test(n))); txt && c.notes.push(txt); };
 const fxOk = (id, src) => { const c = ck(id, src); c && delete c.fxGuess; return c; };
 const SBI = "https://www.sbicard.com/en/most-important-terms-and-conditions.page";
 const HDFC = "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/personal-mitc/mitc-in-english.pdf";
 const BOB = "https://media.bobcard.co.in//media/gaudahay/bob_mitc_a4-booklet_ver-19jan26_15jan2026.pdf";
 // markups confirmed at 3.5% + GST
 ["octane", "titansbi", "phonepepurple"].forEach((id => fxOk(id, SBI)));
 fxOk("iochdfc", HDFC);
 fxOk("axiscash", "https://www.axis.bank.in/cards/credit-card/cashback-credit-card");
 fxOk("smartsc", "https://www.sc.com/in/credit-cards/smart-credit-card");
 fxOk("energie", BOB), fxOk("bobcashback", BOB);
 fxOk("rblxtra", "https://www.rbl.bank.in/personal-banking/cards/credit-cards/indianoil-rbl-bank-xtra-credit-card");
 const bc = C("bobcashback"); bc && bc.r.intl && bc.r.intl.forEach((t => t.via = t.via.replace("markup assumed 3.5% + GST", "3.5% + GST markup")));
 swap(bc, /forex not published|markup is not published|3\.5% \+ GST assumed/i, "Markup abroad: 3.5% + GST (BOBCARD's MITC: every card not listed with a lower rate).");
 // BizPower: HDFC's fees page says 2%
 const bp = fxOk("bizpower", "https://www.hdfc.bank.in/business-credit-cards/biz-power-credit-card/fees-and-charges");
 if (bp) { bp.fx = 2.36; bp.r.intl && bp.r.intl.forEach((t => t.via = t.via.replace("3.5% + GST markup", "2% + GST markup"))); swap(bp, /markup/i, "Markup abroad is 2% + GST (HDFC's BizPower fees page), not the usual 3.5%."); }
 // Kiwi (YES Bank Klick RuPay): 2.75%
 for (const id of ["kiwi", "kiwineon"]) { const k = fxOk(id, "https://gokiwi.in/blog/yes-bank-credit-card-charges"); if (k) { k.fx = 3.25; swap(k, /markup/i, "Markup abroad: 2.75% + GST on the YES Bank card (Kiwi's own fee guide); AU and PNB issues may differ. RuPay is rarely accepted abroad, so the planner never uses Kiwi for spend abroad."); } }
 // earn abroad confirmed from issuer reward terms
 const toTerms = (id, txt, fix) => { const c = C(id); if (!c) return; fix && fix(c); c.intlSrc = "terms", c.checked = D, swap(c, /^Spends abroad:|^Spends abroad are counted as earning nothing/, txt); };
 for (const id of ["octane", "titansbi", "phonepepurple", "eternalsbi", "flipkartsbi", "sbiprime", "irctcsbi", "bpclsbi", "tataneusbi"]) {
  const c = C(id); if (!c || !c.r.intl) continue;
  toTerms(id, `Spends abroad earn the card's base rate: SBI Card's reward terms exclude no foreign spends. Markup: ${c.fx > 3 ? "3.5%" : "1.99%"} + GST (SBI Card MITC).`);
 }
 toTerms("axiscash", "Spends abroad earn 0.75%, the base rate for offline and travel: Axis's exclusion list (transport, insurance, education, government, jewellery, wallet, rent, fuel) has no foreign spends. Online spends abroad may count toward the online tiers; not counted here. Markup: 3.5% + GST.");
 toTerms("smartsc", "Spends abroad earn 1% as other spends (SC's terms exclude only fuel; online spends abroad may earn 2%, not counted here). Markup: 3.5% + GST.");
 toTerms("pixelplay", "Spends abroad earn 1%: HDFC's PIXEL terms exclude only fuel, wallet, rent, government and EMI. Markup: 3.5% + GST.");
 toTerms("pixelgo", "Spends abroad earn 1%: HDFC's PIXEL terms exclude only fuel, wallet, rent, government and EMI. Markup: 3.5% + GST.");
 // Swiggy cards: 1% on other categories; HDFC's exclusions (wallet, rent, government, fuel, jewellery, EMI) don't include foreign spends
 for (const id of ["swiggy", "swiggyblck", "swiggyornge"]) toTerms(id, "Spends abroad earn 1% within the 1% cap (HDFC's exclusions: wallet, rent, government, fuel, jewellery, EMI). Markup: 3.5% + GST.", (c => { c.r.intl = [ { r: 1, fx: 1, wv: 1, via: "1% abroad, within the 1% cap; 3.5% + GST markup", p: { OT: 1 }, minTxn: 100 } ]; }));
 // EazyDiner Signature: 4 points per ₹100 on all other spends except fuel and dining (₹0.10 a point since 15 Jul 2025); travel 10 points
 const ez = C("eazydiner");
 if (ez) {
  const base = { r: .4, via: "4 points per ₹100 at ₹0.10 a point", round: 100 };
  for (const k of ["rail"]) ez.r[k] = [ { r: 1, via: "10 points per ₹100 on travel at ₹0.10 a point", round: 100 } ];
  for (const k of ["amazon", "flipkart", "online", "electronics", "samsung", "samsungStore", "grocery", "utilities", "telecom", "insurance", "education", "offline", "medical", "transport", "subscriptions", "jewel", "govt", "rent", "business", "car", "otherbig", "ppInsurance", "ppUtilities"]) ez.r[k] || (ez.r[k] = [ Object.assign({}, base) ]);
  ez.r.intl = [ { r: .4, fx: 1, wv: 1, via: "4 points per ₹100 abroad at ₹0.10 a point; 3.5% + GST markup", round: 100 } ];
  ez.intlSrc = "terms", ez.checked = D;
  swap(ez, /^Spends abroad are counted as earning nothing/, "Earns 4 points per ₹100 (0.4%) on everything except fuel and dining, including abroad; 10 points on hotels and travel, and on shopping and entertainment where IndusInd codes the shop that way (not counted). Markup: 3.5% + GST.");
  swap(ez, /elsewhere dining earns nothing/, "The 25% discount works only when you pay through PayEazy at participating restaurants; dining earns no points either way.");
 }
})();
(() => {
 const C = id => CARDS.find((c => c.id === id));
 const swap = (c, re, txt) => { if (!c) return; c.notes = (c.notes || []).filter((n => !re.test(n))); txt && c.notes.push(txt); };
 const toTerms = (id, txt) => { const c = C(id); if (!c || "assumed" !== c.intlSrc) return; c.intlSrc = "terms", c.checked = "2026-12-05", swap(c, /^Spends abroad:/, txt); };
 const hd = "HDFC's reward terms for this card family exclude fuel, rent, government, wallet loads and EMI, not foreign spends";
 toTerms("hdfcfreedom", `Spends abroad earn the base 1 CashPoint per ₹200: ${hd}. Markup: 3.5% + GST.`);
 toTerms("paytmselect", `Spends abroad earn 1%: ${hd}. Markup: 3.5% + GST.`);
 toTerms("bizgrow", `Spends abroad earn the base 2 CashPoints per ₹200: ${hd}. Markup: 3.5% + GST.`);
 toTerms("iochdfc", `Spends abroad earn 1 Fuel Point per ₹150: ${hd}. Markup: 3.5% + GST (HDFC MITC).`);
 toTerms("bizpower", `Spends abroad earn the base 5 points per ₹200: ${hd}. Markup: 2% + GST.`);
 toTerms("rblxtra", "Spends abroad earn 2 Fuel Points per ₹100: RBL's terms give them on all purchases outside the excluded list (cash, quasi-cash, rent, fees). Markup: 3.5% + GST.");
 const io = C("iochdfc"); swap(io, /Forex markup not found/, null);
 const rx = C("rblxtra"); swap(rx, /Forex markup not found/, null);
 const ju = C("jupiteredge"); swap(ju, /^Spends abroad are counted as earning nothing/, "Spends abroad are counted as earning nothing: Jupiter pays Jewels mainly on payments made through its app, and review sites list international spends as excluded. Markup: 3.5% + GST.");
 const rc = C("rupaycb"); swap(rc, /^Spends abroad:/, "Spends abroad: counted at 1% within the 1% cap. HSBC's page says 1% on all other eligible spends, but one review of the launch terms says international spends earn nothing; treat this as uncertain.");
})();
(() => { const c = CARDS.find((x => x.id === "bizpower")); if (!c) return; c.notes = c.notes.map((n => /CashOverflow playbook/.test(n) ? n.replace(/Fee and ₹4L waiver are from the CashOverflow playbook; HDFC's page did not load\./, "Fee ₹2,500 + GST, waived after ₹4 lakh in the previous year (HDFC's fees page, checked 5 Dec 2026).") : n)); })();

/* Release F3, 5 Dec 2026: fees, waivers and markups of the remaining cards checked against issuer pages,
   MITCs and schedules of charges. Two errors fixed; joining fees recorded where they differ from the annual fee. */
(() => {
 const C = id => CARDS.find((c => c.id === id));
 const D = "2026-12-05";
 const swap = (c, re, txt) => { if (!c) return; c.notes = (c.notes || []).filter((n => !re.test(n))); txt && c.notes.push(txt); };
 const ck = (ids, src) => ids.forEach((id => { const c = C(id); c && (c.checked = D, src && !c.source && (c.source = src)); }));
 // Swiggy ORNGE: HDFC's product page, card terms (4 Mar 2026) and MITC all waive the renewal fee at ₹1.5 lakh
 const so = C("swiggyornge");
 if (so) { so.waiver = 15e4; swap(so, /No fee waiver is stated/, "Renewal fee waived after ₹1.5 lakh of spend in the year before renewal (HDFC's card terms, 4 Mar 2026)."); }
 // IDFC FIRST WOW!: lifetime free (IDFC's May 2026 cardholder letter: zero joining and annual fee, no spend condition)
 const ww = C("idfcwow");
 if (ww) { ww.fee = 0; swap(ww, /^Lifetime free/, "Lifetime free: no joining or annual fee and no spend condition (IDFC's cardholder letter, May 2026). It is issued against a fixed deposit."); }
 // Avios Visa Infinite: 1.5% markup in the nominated region, 3.5% elsewhere (IndusInd MITC); the planner uses 3.5%
 swap(C("aviosind"), /^Forex is 3\.5%/, "Markup is 1.5% + GST in your nominated region and 3.5% + GST elsewhere (IndusInd MITC); the planner uses 3.5%.");
 // joining fees that differ from the annual fee (for the first-year view)
 const J = { rubyx: 3e3, icicirubyx: 3e3, icicisapphiro: 6500, primus: 5e5, marquee: 9999, aviosind: 1e4, premier: 12e3, pioneerheritage: 9e4, jupiteredge: 999 };
 for (const id in J) { const c = C(id); c && (c.join = J[id]); }
 ck([ "aurum", "sbimileselite", "sbimilesprime", "sbimiles", "krisflyersbi", "relianceprime" ], "https://www.sbicard.com/en/most-important-terms-and-conditions.page");
 const HM = "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/personal-mitc/mitc-in-english.pdf";
 ck([ "infinia", "regalia", "marriott", "phonepeuno", "phonepeultimo", "swiggyornge" ], HM);
 ck([ "atlas" ], "https://www.axis.bank.in/cards/credit-card/axis-bank-atlas-credit-card");
 ck([ "magnus", "m4b" ], "https://www.axis.bank.in/cards/credit-card/axis-bank-magnus-credit-card");
 ck([ "reserve", "olympus", "horizon", "myzone", "axisneo", "axisiocl", "supermoney" ], "https://www.axis.bank.in/docs/default-source/default-document-library/credit-card/sosc-credit-cards.pdf");
 ck([ "primus" ], "https://www.axis.bank.in/docs/default-source/default-document-library/credit-cards/terms-and-conditions-for-axis-bank-primus-credit-card.pdf");
 ck([ "timesblack" ], "https://www.icici.bank.in/personal-banking/cards/credit-card/times-black-icici-credit-card");
 ck([ "icicicoral", "icicirubyx", "icicisapphiro", "icicihpcl", "emeralde" ], "https://www.icici.bank.in/personal-banking/cards/credit-card/travel-easy/international-transactions");
 ck([ "travelone", "premier", "hsbcplat" ], "https://www.hsbc.co.in/credit-cards/compare/premier-mastercard-credit-card");
 ck([ "idfcselect", "idfcwow", "mayura" ], "https://www.idfcfirst.bank.in/MITC.pdf");
 ck([ "marquee" ], "https://www.yes.bank.in/personal-banking/yes-individual/cards/credit-cards/marquee-credit-card");
 ck([ "aviosind" ], "https://www.qatarairways.com/en-in/Privilege-Club/our-partners/indusind-bank-credit-cards.html");
 ck([ "kotakairplus" ], "https://www.kotak.com/en/personal-banking/cards/credit-cards/kotak-air-plus-credit-card/fees-and-charges.html");
 ck([ "rblsafari", "rblsafarilite" ], "https://webassets.rbl.bank.in/document/Credit%20Cards/CardsScheduleCharges.pdf");
 ck([ "bobetihad" ], "https://bobcard.co.in/credit-card-types/bobcard-etihad-guest-premium");
 ck([ "eterna" ], "https://media.bobcard.co.in//media/gaudahay/bob_mitc_a4-booklet_ver-19jan26_15jan2026.pdf");
 ck([ "amexplat" ], "https://www.americanexpress.com/content/dam/amex/in/legal-disclosures/Schedule-of-Fee-and-Charges.pdf");
})();

// Release H2 (5 Dec 2026): welcome benefits from issuer pages. v = rupee voucher value at face; pts = points in the
// card's own currency (cur overrides); spend/days = spend condition; first = needs a first transaction; stay = counts
// only if you stay at the chain; uc = condition not published, shown but not counted. Membership-only benefits have no
// rupee value (v 0) and are described only.
(function() {
 const W = (id, w) => {
  const c = CARDS.find((x => x.id === id));
  c && (c.wel = w);
 };
 W("infinia", { pts: 12500, d: "12,500 reward points when the joining fee is paid and the card is activated", src: "https://www.hdfc.bank.in/credit-cards/infinia-credit-card" });
 W("tataneu", { pts: 1499, first: 1, days: 30, d: "1,499 NeuCoins on the first transaction within 30 days (given back for the first-year fee)", src: "https://www.hdfcbank.com/content/bbp/repositories/723fb80a-2dde-42a3-9793-7ae1be57c87f/?path=/Personal/Pay/Cards/Credit+Card/Credit+Card+Landing+Page/Credit+Cards/TATA+Neu+Infinity+HDFC+Bank+Credit+Card/TATA_Neu_Infinity_Card_FAQ.pdf" });
 W("marriott", { pts: 15000, stay: 1, d: "1 Free Night Award (a night costing up to 15,000 Bonvoy points) and 10 Elite Night Credits once the joining fee is paid", src: "https://hdfcbank.com/personal/pay/cards/credit-cards/marriott-bonvoy-credit-card" });
 W("dcb", { v: 0, spend: 150000, days: 90, d: "A year of Club Marriott, Amazon Prime and Swiggy One on ₹1.5 lakh spend in the first 90 days (memberships are not given a rupee value)", src: "https://hdfcbank.com/personal/pay/cards/credit-cards/diners-club-black-metal-edition" });
 W("regalia", { v: 0, spend: 100000, days: 90, d: "Swiggy One and MMT Black Gold memberships on ₹1 lakh spend in the first 90 days (not given a rupee value)", src: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/regalia-gold-credit-card" });
 W("simplyclick", { v: 500, d: "₹500 Amazon gift voucher when the joining fee is paid", src: "https://www.sbicard.com/en/personal/credit-cards/shopping/simplyclick-sbi-card.page" });
 W("sbiprime", { v: 3000, d: "₹3,000 e-gift voucher (Bata/Hush Puppies, Pantaloons, Aditya Birla Fashion, Shoppers Stop or Yatra) when the fee is paid", src: "https://www.sbicard.com/en/personal/credit-cards/rewards/sbi-card-prime.page" });
 W("sbielite", { v: 5000, d: "₹5,000 e-gift voucher on joining", src: "https://www.sbicard.com/cards_for_you/index.html" });
 W("aurum", { pts: 40000, d: "40,000 AURUM reward points when the first annual fee is paid", src: "https://www.sbicard.com/aurum/" });
 W("sbimileselite", { pts: 5000, d: "5,000 Travel Credits as a welcome gift", src: "https://www.sbicard.com/en/personal/sbi-credit-card.page" });
 W("sbimilesprime", { pts: 3000, spend: 60000, days: 60, d: "3,000 Travel Credits; SBI's page ties them to the joining fee and ₹60,000 spend within 60 days, so they count only if you'd reach that", src: "https://www.sbicard.com/en/personal/credit-cards/travel/sbi-card-miles-prime.page" });
 W("krisflyersbi", { pts: 3000, first: 1, days: 60, d: "3,000 KrisFlyer miles on the first spend within 60 days", src: "https://singaporeair.com/en_UK/in/plan-travel/local-promotions/india-co-brand-cards" });
 W("titansbi", { pts: 12000, cur: "sbiRP", d: "12,000 reward points as a welcome gift", src: "https://www.sbicard.com/cards_for_you/index.html" });
 W("phonepeblack", { v: 1500, d: "₹1,500 PhonePe e-gift voucher when the joining fee is paid", src: "https://www.sbicard.com/sbi-card-en/assets/docs/pdf/tnc/phone-pe-tncs/PhonePe-SBI-Card-SELECT-BLACK-Welcome-benefit.pdf" });
 W("tataneusbi", { pts: 1499, d: "1,499 NeuCoins when the joining fee is paid", src: "https://www.sbicard.com/en/personal/sbi-credit-card.page" });
 W("amexpt", { pts: 10000, spend: 15000, days: 90, d: "10,000 Membership Rewards points on paying the fee and spending ₹15,000 in 90 days", src: "https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/" });
 W("amexmrcc", { pts: 4000, spend: 15000, days: 90, d: "4,000 bonus points on paying the first-year fee and spending ₹15,000 in 90 days", src: "https://www.americanexpress.com/in/credit-cards/card-types/rewards-cards/" });
 W("amexpr", { pts: 11000, spend: 25000, days: 90, d: "11,000 bonus Membership Rewards points on paying the fee and spending ₹25,000 in 90 days", src: "https://www.americanexpress.com/en-in/credit-cards/platinum-card-range/" });
 W("amexplat", { v: 35000, uc: 1, d: "Welcome gift worth up to ₹60,000 (Taj, Luxe gift card or Postcard Hotels); not counted because the spend condition is in Amex's offer terms, not on the product page", src: "https://www.americanexpress.com/en-in/credit-cards/platinum-card-range/" });
 W("atlas", { pts: 2500, first: 1, days: 37, d: "2,500 EDGE Miles on the first transaction within 37 days (paid cards only)", src: "https://www.axis.bank.in/cards/credit-card/axis-bank-atlas-credit-card" });
 W("horizon", { pts: 5000, spend: 1000, days: 30, d: "5,000 EDGE Miles on ₹1,000 spend within 30 days (paid cards only)", src: "https://www.axisbank.com/docs/default-source/ld/terms-and-conditions-for-horizon-credit-card.pdf" });
 W("magnus", { v: 12500, d: "₹12,500 voucher of your choice (Luxe, Postcard Hotels or Yatra) on joining", src: "https://Www.Axisbank.Com/docs/default-source/default-document-library/credit-cards/mgtc.pdf" });
 W("m4b", { v: 5000, d: "₹5,000 welcome voucher" });
 W("reserve", { pts: 15000, d: "15,000 welcome points" });
 W("premier", { pts: 20000, d: "20,000 welcome reward points" });
 W("rblxtra", { pts: 3000, d: "3,000 welcome points" });
 W("zenithplus", { v: 5000, d: "₹5,000 brand voucher or 5,000 reward points, chosen within two months of activation (paid cards only)", src: "https://www.au.bank.in/pdf/zenith-plus-credit-card/au-zenith-plus-credit-card-welcome-benefit-terms-and-conditions.pdf" });
 W("energie", { pts: 500, spend: 5000, days: 60, d: "500 points on ₹5,000 spend in 60 days" });
 W("eterna", { pts: 10000, spend: 50000, days: 60, d: "10,000 points on ₹50,000 spend in 60 days" });
 W("mayura", { pts: 4000, d: "4,000 reward points when the joining fee is paid; another 4,000 on ₹20,000 spend in the second statement cycle is not counted", src: "https://www.idfcfirst.bank.in/finfirst-blogs/credit-card/mayura-credit-card-travel-benefits" });
 W("icicisapphiro", { v: 9500, d: "Vouchers worth ₹9,500 (Tata CLiQ ₹3,000, EaseMyTrip ₹4,000, Croma ₹1,500, Uber ₹1,000) within 45 days of paying the joining fee; counted at face value", src: "https://www.icicibank.com/personal-banking/cards/credit-card/sapphiro-card/key-privileges" });
 W("icicirubyx", { v: 5250, d: "Vouchers worth ₹5,250 (Tata CLiQ ₹2,000, EaseMyTrip ₹2,000, Croma ₹1,000, Uber ₹250) within 45 days of paying the joining fee; counted at face value", src: "https://icicibank.com/personal-banking/cards/credit-card/rubyx-credit-card/key-privileges" });
 // Amex MRCC first-year fee is ₹1,000 (₹4,500 from the second year)
 const m = CARDS.find((x => "amexmrcc" === x.id));
 m && (m.join = 1000);
})();

// Release H3 (5 Dec 2026): quarterly milestones carry their per-quarter bar (q) so a quarter holding once-a-year
// payments can clear it on its own (see b() in the engine). Applies to milestones written as "each quarter … (all four quarters …)".
(function() {
 CARDS.forEach((c => (c.ms || []).forEach((m => {
  /each (?:calendar )?quarter with/.test(m.label || "") && /all four quarters/.test(m.label || "") && !m.q && (m.q = m.at / 4);
 }))));
})();
/* 13 Dec data batch (Ankit: "changes going effective in Jan or Feb are ok to be considered from now"). Each is in the
   numbers from today and listed in CHANGES with its source; a source that is not the bank's own site is labelled on card pages. */
(() => {
 const C = id => CARDS.find((c => c.id === id)), note = (id, t, drop) => { const c = C(id); c && (c.notes = (c.notes || []).filter((n => !drop || !drop.test(n))).concat(t)); };
 // RBL (RBL FAQ "Utility and Rental Benefits", effective 1 Dec 2026): rent (MCC 6513) and utilities (MCC 4900) earn at
 // each card's own rate, count toward milestones, lounge spend and the fee waiver, and the 1% fee on them is gone.
 const RBLS = "https://webassets.rbl.bank.in/document/credit-cards/faqs-rewards-reinstatement-1126.pdf";
 [ "rblxtra", "rblsafari" ].forEach((id => {
  const c = C(id); if (!c) return;
  const base = (c.r.offline || [])[0];
  base && [ "rent", "utilities" ].forEach((k => { c.r[k] = [ Object.assign({}, base, { via: base.via.replace(/ on other spends/, "") + " (rent and utilities earn again since 1 Dec 2026)" }, "rent" === k ? { fee: 1.18 } : {}) ]; }));
  // rent goes through a rent platform, whose fee of about 1% + GST is taken off (same as every other card's rent rule)
  c.r.rent && (c.r.rent[0].via += "; plus about 1% + GST platform fee (NoBroker Pay; CRED, PhonePe and Paytm stopped card rent under RBI rules)");
  c.notes = (c.notes || []).map((n => n.replace(/utilities, insurance, railways, rent, /, "insurance, railways, ").replace(/Fuel, utilities, insurance, railways, rent, wallet loads/, "Fuel, insurance, railways, wallet loads")));
  c.notes.push("Since 1 Dec 2026 rent and utility payments earn points, count toward milestones, lounge spend and the fee waiver, and RBL no longer charges 1% on them (RBL FAQ). Platform fees on rent apps still apply.");
 }));
 { const c = C("rblsafarilite"); c && ([ "rent", "utilities" ].forEach((k => { c.r[k] = [ { r: 0, prog: 1, via: "Earns nothing, but counts toward the milestones and lounge spend since 1 Dec 2026" } ]; })), c.notes = (c.notes || []).map((n => n.replace("fuel, utilities, insurance, railways, rent, wallets and misc. are excluded", "fuel, insurance, railways, wallets and misc. are excluded; rent and utilities count toward milestones since 1 Dec 2026")))); }
 CHANGES.unshift({ d: "2026-12-01", bank: "RBL", t: "Rent and utility payments earn points or cashback again, count toward milestones, lounge spend and fee waivers, and the 1% fee on them ends.", src: RBLS });
 // BOBCARD (notice "Revision to Product Features, Benefits and Charges", effective 5 Jan 2027; as reported by Card Insider)
 const BOBS = "https://cardinsider.com/blog/bobcard-credit-card-changes-january-2027/";
 { const c = C("eterna"); if (c) { c.ms = (c.ms || []).map((m => 5e5 === m.at && 2e4 === m.pts ? Object.assign({}, m, { at: 8e5, label: "20,000 bonus points at ₹8L of spend in a card year (about ₹5,000; ₹5L until 4 Jan 2027)" }) : m));
   note("eterna", "From 5 Jan 2027: the 20,000-point milestone needs ₹8 lakh a year (was ₹5 lakh); cashback redemption costs ₹99 + GST each time and needs 2,000 points; purchases turned into EMI earn nothing; rupee payments abroad carry a 2% + GST conversion fee."); } }
 note("energie", "From 5 Jan 2027: points are worked out on each whole ₹150 (rounded down), cashback redemption costs ₹99 + GST and needs 2,000 points, and EMI purchases earn nothing.");
 note("bobetihad", "From 5 Jan 2027: purchases turned into EMI earn nothing, and card replacement costs ₹2,500.");
 note("bobcashback", "From 5 Jan 2027: purchases turned into EMI earn nothing; rupee payments abroad carry a 3.5% + GST conversion fee.");
 CHANGES.unshift({ d: "2027-01-05", bank: "BOBCARD", t: "Eterna: the 20,000-point milestone needs ₹8 lakh a year (was ₹5 lakh).", src: BOBS });
 CHANGES.unshift({ d: "2027-01-05", bank: "BOBCARD", t: "Most BOBCARD cards: ₹99 + GST each time points are taken as statement credit (minimum 2,000 points), no points on purchases turned into EMI, points on whole ₹100 only, and a 1–3.5% fee on rupee payments abroad.", src: BOBS, cards: [ "eterna", "energie", "bobetihad" ] });
 // Kotak (Kotak MITC, schedule of charges): from 10 Jan 2027, ₹99 per redemption, 1% on rail and on toll above ₹25,000 a
 // statement cycle each. Not on White Reserve, Private, Solitaire, Infinite, Signature (and no redemption fee on Zepto).
 const KOS = "https://www.kotak.bank.in/content/dam/Kotak/files/english-rcas.pdf";
 [ "kotakairplus", "kotakcbplus", "kotakcbprime" ].forEach((id => note(id, "From 10 Jan 2027 each reward redemption costs ₹99 + GST (so redeem in fewer, larger lots), and railway or toll spends above ₹25,000 in a statement cycle carry a 1% fee (Kotak MITC).")));
 CHANGES.unshift({ d: "2027-01-10", bank: "Kotak", t: "₹99 + GST per reward redemption; 1% fee on railway spends and on toll spends above ₹25,000 each in a statement cycle. Not on Kotak's invite-only premium cards.", src: KOS, cards: [ "kotakairplus", "kotakcbplus", "kotakcbprime" ] });
 // ICICI (notice "Upcoming changes in ICICI Bank Credit Card Feature & Charges"; as reported): 15 Dec 2026
 CHANGES.unshift({ d: "2026-12-15", bank: "ICICI", t: "Complimentary air accident cover ends on Rubyx, Sapphiro, Emeralde Private and Diamant; CFAR cancellation cover ends on Emeralde Private Metal and Times Black; the INOX benefit ends on Rubyx, Coral and others. Card replacement costs ₹300 + GST from 11 Dec.", src: "https://upstox.com/news/personal-finance/latest-updates/6-key-icici-bank-credit-card-changes-from-nov-25-dec-11-and-dec-15-2026-check-affected-cards/article-203326/" });
 [ "epm", "timesblack" ].forEach((id => note(id, "Complimentary Cancellation For Any Reason (CFAR) cover ends on 15 Dec 2026.")));
 // IndusInd Avios (as reported by Card Insider): meet-and-greet ends 31 Dec 2026; 6,000 Avios at ₹4 lakh from the next anniversary (already counted)
 CHANGES.unshift({ d: "2026-12-31", bank: "IndusInd", t: "Avios Visa Infinite: airport meet-and-greet ends; a new 6,000-Avios milestone at ₹4 lakh a year starts from each card's next anniversary.", src: "https://cardinsider.com/blog/indusind-avios-credit-card-changes-2026/" });
 CHANGES.sort(((a, b) => b.d.localeCompare(a.d)));
})();
/* E8 (Ankit, 12 Dec): a card with no rule for spending abroad still charges its markup there, so a wallet of such cards
   shows the same cost as any other (Kiwi alone used to show spends abroad as free). */
CARDS.forEach((c => { !c.directoryOnly && c.r && !(c.r.intl && c.r.intl.length) && null != c.fx && (c.r.intl = [ { r: 0, fx: 1, via: "No rewards abroad; " + (+c.fx).toFixed(2).replace(/\.?0+$/, "") + "% markup with GST" } ]); }));
/* 18 Dec (Ankit: "add the features you suggested"): what keeps each programme's points alive, family pooling and who you can
   book for. Only rules read on the programme's own site in Dec 2026; a programme not listed here shows nothing.
   k: the AW_PROG key where there is one; m: matched against transfer partner names. */
const PROG_RULES = [
 { k: "airindia", n: "Air India Maharaja Club", m: "Maharaja", e: "24 months from the day points arrive. Each paid Air India or Air India Express flight (not an award flight) extends all your points 24 months", p: "Family Pool: share points with family into one account", s: [ "https://www.airindia.com/in/en/maharaja-club/terms-conditions.html", "https://www.airindia.com/in/en/maharaja-club/faqs.html" ] },
 { k: "krisflyer", n: "Singapore KrisFlyer", m: "KrisFlyer", e: "3 years from the month earned, whatever you do (PPS Club members excepted). A fee can extend miles about to expire", o: "Up to 5 redemption nominees, anyone you like. A nominee can't fly on your miles within 72 hours of being added, and can't be changed for 6 months", s: [ "https://www.singaporeair.com/en_UK/gb/faq/krisflyer-miles-earn-and-redeem/earning-and-redeeming-krisflyer-miles/" ] },
 { k: "qatar", n: "Qatar Privilege Club", m: "Qatar Privilege", e: "36 months after your last earn or spend. Any Avios activity, including buying or gifting, resets it", p: "Family & Friends: members pool Avios into one main member's account", o: "Yourself, people on your list and your Family & Friends group; Gold members can book for anyone", s: [ "https://www.qatarairways.com/en/Privilege-Club/Avios.html", "https://www.qatarairways.com/en-us/Privilege-Club/terms-and-conditions.html", "https://www.qatarairways.com/en/Privilege-Club/member_benefits.html" ] },
 { n: "British Airways Club", m: "British Airways", e: "36 months with no Avios collected, spent, bought or shared", p: "Household account: you and up to 6 others. Pooled Avios book only for people in the household", s: [ "https://www.britishairways.com/content/the-british-airways-club/about-the-club/household-accounts", "https://www.britishairways.com/content/the-british-airways-club/avios" ] },
 { n: "Finnair Plus", m: "Finnair", e: "18 months after you last collect or use Avios. Moving Avios between accounts (including from British Airways Club) does not count", s: [ "https://www.finnair.com/us-en/frequently-asked-questions/finnair-plus/when-do-my-avios-expire--1905922" ] },
 { k: "flyingblue", n: "Air France-KLM Flying Blue", m: "Flying Blue", e: "One 24-month date for all your miles; each eligible activity, such as a flight, pushes the whole balance out 24 months", p: "Flying Blue Family: up to 8 members (at most 2 adults and 6 children), free", s: [ "https://www.flyingblue.com/en/news/extend-your-flyingblue-miles", "https://www.flyingblue.com/en/landing-page/informative/family-youngs" ] },
 { k: "virgin", n: "Virgin Atlantic Flying Club", m: "Virgin Atlantic", e: "Virgin Points don't expire while you stay a member", p: "Household account: pool with up to 9 other members living at your address", s: [ "https://www.virginatlantic.com/en-US/flying-club/household-accounts", "https://www.virginatlantic.com/en-US/policies/virgin-atlantic-flying-club-terms-and-conditions" ] },
 { k: "aeroplan", n: "Air Canada Aeroplan", m: "Aeroplan", e: "Points expire only after 36 months with no activity: earn, redeem, transfer or convert at least 1 point to reset it", p: "Family Sharing: up to 8 family members share one balance", o: "Anyone, even if you are not travelling with them", s: [ "https://www.aircanada.com/ca/en/aco/home/aeroplan/your-aeroplan/inactivity-policy.html", "https://www.aircanada.com/ca/en/aco/home/fly/customer-support/frequently-asked-questions.html" ] },
 { k: "turkish", n: "Turkish Miles&Smiles", m: "Turkish", e: "3 years. You can pay USD 20 per 1,000 miles to extend miles about to expire by 3 more years", p: "Family membership (Classic Plus, Elite and Elite Plus members)", o: "Family and loved ones as well as yourself", s: [ "https://www.turkishairlines.com/en-us/miles-and-smiles/miles-features/benefits-and-privileges/", "https://www.turkishairlines.com/en-us/miles-and-smiles/miles-features/extending-miles/" ] },
 { k: "asiamiles", n: "Cathay Asia Miles", m: "Asia Miles", e: "18 months; each earn, redemption or transfer pushes the whole balance out 18 months", o: "Up to 5 Redemption Group nominees", s: [ "https://www.cathaypacific.com/cx/en_US/faqs/cathay-membership-programme/cathay/how-can-i-keep-my-cathay-account-active.html", "https://www.cathaypacific.com/content/dam/focal-point/cx/membership/programme-update/Cathay-membership-programme-terms-and-conditions-2027-enWW.pdf" ] },
 { k: "eva", n: "EVA Air Infinity MileageLands", m: "EVA Air", e: "36 months from the flight date or the date miles were moved in, fixed", s: [ "https://www.evaair.com/en-global/infinity-mileagelands/mileage-award-program/earning-mileage/eva-air-and-uni-air/mileage-accrual-ratio-rule/" ] },
 { n: "United MileagePlus", m: "United", e: "Miles don't expire", p: "Miles pooling with family or friends", o: "Anyone: an award ticket can be issued in someone else's name", s: [ "https://www.united.com/en/us/fly/mileageplus/earn-miles.html", "https://www.united.com/en/us/mileageplus/miles-pooling/" ] },
 { n: "Qantas Frequent Flyer", m: "Qantas", e: "18 months with no points earned or used. Family transfers don't count as activity", p: "Family Transfers of 1,500 points or more to eligible family members", s: [ "https://www.qantas.com/en-au/frequent-flyer/member-support/points-expiry" ] },
 { n: "Marriott Bonvoy", m: "Marriott", e: "24 months with no qualifying activity (earning, redeeming, buying points or a stay). Gifting or receiving points doesn't count", s: [ "https://www.marriott.com/loyalty/terms/default.mi" ] },
 { n: "ALL Accor", m: "Accor", e: "365 days; any transaction that credits points extends them another 365 days. ALL Signature subscribers' points don't expire", s: [ "https://all.accor.com/a/en/loyalty-program/legal/terms-and-conditions.html", "https://all.accor.com/a/en/loyalty-program/subscription-program/all-signature.html" ] },
 { n: "IHG One Rewards", m: "IHG", e: "12 months with no points earned or redeemed for Club members; Elite members' points don't expire", s: [ "https://www.ihg.com/content/us/en/customer-care/member-tc" ] },
 { n: "Club ITC", m: "Club ITC", e: "24 consecutive months with no earning or redemption, on every tier", s: [ "https://www.itchotels.com/in/en/clubitc/faqs" ] },
 { n: "Radisson Rewards", m: "Radisson", e: "24 months with no points activity; a stay or using points (including buying, gifting or transferring) resets it", p: "Free transfers between members whose accounts are over 30 days old", s: [ "https://www.radissonhotels.com/en-us/rewards/faq", "https://www.radissonhotels.com/en-us/rewards/redeem/transfer-points" ] },
 { n: "Shangri-La Circle", m: "Shangri-La", e: "Up to 3 calendar years after the year you earn them: 25 to 36 months depending on the month earned", s: [ "https://www.shangri-la.com/en/corporate/shangrilacircle/faq/earning-gc-award-points-general/" ] }
];
