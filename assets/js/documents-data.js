/**
 * VIVANTA ARANYA — Verified Project Configuration & Supplied Catalog Registry
 *
 * All 9 supplied PDFs + high-resolution layout image are organized inside assets/documents/.
 * Documents branded under "Atharv City" are explicitly labeled under the separate
 * "Atharv City Reference" classification per strict document-accuracy guidelines.
 */

window.SITE_CONFIG = {
  brandName: "VIVANTA ARANYA",
  tagline: "LIVE GREEN. INVEST BETTER. GROW TOGETHER.",
  category: "A Premium Plotted Development",
  poweredBy: "Atharv Group",

  // Configure your official WhatsApp number (international digits only, e.g. "9198XXXXXXXX")
  whatsappNumber: "",
  whatsappPrefillPrefix: "Hello Vivanta Aranya Team, I would like to enquire about",
  formEndpoint: "",

  contact: {
    phoneDisplay: "To be updated with official desk number",
    email: "atharvcity.sales@gmail.com",
    siteOffice: "Khasra No. 377, Village Sultanpur, Duhai, Ghaziabad (U.P.) — As per supplied layout plans"
  },

  location: {
    googleMapsEmbedUrl: "",
    locationMapImage: "",
    connectivityNotes: [
      "Located off Bituminous Road (To Sultanpur / To Duhai) along Irrigation Canal — as shown on supplied Site Plan",
      "Additional connectivity & coordinate details in Atharv City Reference Dossier (Page 16–17)"
    ]
  },

  // High-resolution layout image uploaded directly by user + PDF download
  masterPlan: {
    imagePath: "assets/documents/master-plans/duhai-lop-master-plan-highres.jpg",
    pdfPath: "assets/documents/master-plans/Duhai-Residential-LOP-Layout.pdf",
    downloadFilename: "Duhai-Residential-LOP-Master-Plan-23-05-2025.pdf",
    caption: "Supplied Township Layout — Duhai Residential LOP (23.05.2025)"
  },

  completeBrochure: {
    pdfPath: "assets/documents/complete-brochure/Atharv-City-25-Sep-Brochure.pdf",
    downloadFilename: "Atharv-City-25-Sep-Project-Brochure.pdf",
    title: "Atharv City Project Brochure (25 Sep Edition)"
  }
};

/**
 * Supplied Catalog & Document Manifest (All 9 Supplied PDFs)
 */
window.DOCUMENTS_CATALOG = [
  {
    id: "duhai-lop-model",
    name: "Duhai Residential LOP For Sale (23.05.2025)",
    sourceFile: "DUHAI RESIDENTIAL LOP FOR SALE 23.05.2025-Model.pdf",
    category: "master-plans",
    categoryLabel: "Master Plan · Supplied Layout",
    projectTag: "Supplied LOP",
    plotSize: null,
    description: "Color-coded residential plot layout (84, 94, 120, 140, 160 sq.mt.), Commercial & Studio Apartment zone, Children Play Area, Temple, Clock Park, and 8m & 12m roads.",
    thumbnailPath: "assets/documents/master-plans/duhai-lop-master-plan-highres.jpg",
    previewImagePath: "assets/documents/master-plans/duhai-lop-master-plan-highres.jpg",
    pdfPath: "assets/documents/master-plans/Duhai-Residential-LOP-Layout.pdf",
    downloadFilename: "DUHAI-RESIDENTIAL-LOP-FOR-SALE-23.05.2025-Model.pdf"
  },
  {
    id: "duhai-lop-model-1",
    name: "Duhai Residential LOP For Sale (Model 1 Revision)",
    sourceFile: "DUHAI RESIDENTIAL LOP FOR SALE 23.05.2025-Model (1).pdf",
    category: "master-plans",
    categoryLabel: "Master Plan · Supplied Layout",
    projectTag: "Supplied LOP",
    plotSize: null,
    description: "Alternate revision sheet of the Duhai Residential LOP layout showing plot numbering, road widths, and corner commercial demarcation.",
    thumbnailPath: "assets/documents/master-plans/duhai-lop-master-plan-highres.jpg",
    previewImagePath: "",
    pdfPath: "assets/documents/master-plans/Duhai-Residential-LOP-Layout-Edition-2.pdf",
    downloadFilename: "DUHAI-RESIDENTIAL-LOP-FOR-SALE-23.05.2025-Model-1.pdf"
  },
  {
    id: "print-1-site-plan",
    name: "Site Plan (Scale 1:500) — Plots 1 to 136",
    sourceFile: "PRINT 1.pdf",
    category: "master-plans",
    categoryLabel: "Master Plan · Site Plan",
    projectTag: "Supplied Drawing",
    plotSize: null,
    description: "CAD Site Plan (Scale 1:500) showing Plots 1–136, Irrigation Canal, Bituminous Road (To Sultanpur / To Duhai), 12.00 M & 8.00 M Wide Roads, Green Area, Entry & Exit.",
    thumbnailPath: "assets/documents/thumbs/site-plan-preview.jpg",
    previewImagePath: "assets/documents/thumbs/site-plan-preview.jpg",
    pdfPath: "assets/documents/master-plans/Site-Plan-Scale-1-500.pdf",
    downloadFilename: "Site-Plan-Scale-1-500-PRINT-1.pdf"
  },
  {
    id: "print-2-site-layout",
    name: "Site Layout Plan & Area Statement (Khasra 377)",
    sourceFile: "PRINT 2.pdf",
    category: "master-plans",
    categoryLabel: "Master Plan · Technical Layout",
    projectTag: "Atharv Infrastructures",
    plotSize: null,
    description: "Proposed Residential Plots Layout of Atharv Infrastructures at Khasra No. 377, Village Sultanpur, Pargana Jalalabad, Tehsil Modinagar, Dist. Ghaziabad (16,722.40 sq.mt. phase).",
    thumbnailPath: "",
    previewImagePath: "",
    pdfPath: "assets/documents/master-plans/Site-Layout-Plan-and-Details.pdf",
    downloadFilename: "Site-Layout-Plan-and-Details-PRINT-2.pdf"
  },
  {
    id: "floor-plan-80-sqyd",
    name: "80 SQ.YD. Residential Floor Plan (GF & FF)",
    sourceFile: "80 SQ.YD (1).pdf",
    category: "floor-plans",
    categoryLabel: "Residential Floor Plan",
    projectTag: "80 SQ.YD.",
    plotSize: "80 SQ.YD.",
    description: "Ground Floor (18'-0\" × 39'-0\") & First Floor (18'-0\" × 43'-0\") Plan featuring 3 Bedrooms, Drawing/Dining, Rasoi Ghar, Kidz Room, Car Parking, 3 Toilets & Balcony.",
    thumbnailPath: "",
    previewImagePath: "",
    pdfPath: "assets/documents/floor-plans/80-SQ-YD-Floor-Plan.pdf",
    downloadFilename: "Vivanta-Aranya-80-SQ-YD-Floor-Plan.pdf"
  },
  {
    id: "floor-plan-100-sqyd",
    name: "100 SQ.YD. Residential Floor Plan (GF & FF)",
    sourceFile: "100 SQ.YD.pdf",
    category: "floor-plans",
    categoryLabel: "Residential Floor Plan",
    projectTag: "100 SQ.YD.",
    plotSize: "100 SQ.YD.",
    description: "Ground Floor (20'-0\" × 44'-0\") & First Floor (20'-0\" × 48'-0\") Plan with Car Parking, Drawing/Dining, Rasoi Ghar, Living Area, Kidz Room, 3 Bedrooms & Balcony.",
    thumbnailPath: "",
    previewImagePath: "",
    pdfPath: "assets/documents/floor-plans/100-SQ-YD-Floor-Plan.pdf",
    downloadFilename: "Vivanta-Aranya-100-SQ-YD-Floor-Plan.pdf"
  },
  {
    id: "floor-plan-150-sqyd",
    name: "150 SQ.YD. Residential Floor Plan (GF & FF)",
    sourceFile: "150 SQ.YD.pdf",
    category: "floor-plans",
    categoryLabel: "Residential Floor Plan",
    projectTag: "150 SQ.YD.",
    plotSize: "150 SQ.YD.",
    description: "Ground Floor (30'-0\" × 44'-0\") & First Floor (30'-0\" × 48'-0\") Plan featuring 5 Bedrooms, Drawing Room, Dining Area, Rasoi Ghar, Living Area, Car Parking & Balconies.",
    thumbnailPath: "",
    previewImagePath: "",
    pdfPath: "assets/documents/floor-plans/150-SQ-YD-Floor-Plan.pdf",
    downloadFilename: "Vivanta-Aranya-150-SQ-YD-Floor-Plan.pdf"
  },
  {
    id: "atharv-city-24-sep",
    name: "Atharv City Architectural Dossier (24 Sep · 17 Pages)",
    sourceFile: "ATHARV CITY 24 SEP (2).pdf",
    category: "reference-brochures",
    categoryLabel: "Reference Dossier · Atharv City",
    projectTag: "Separate Project: Atharv City",
    plotSize: null,
    description: "17-page brochure branded 'Atharv City' (Duhai, Ghaziabad) containing Main Entrance Gate drawing (12000 mm), Villa views, 80/100/112/150 sq.yd. plans, Shop & Studio plans, and Location Map.",
    thumbnailPath: "assets/documents/thumbs/atharv-city-24-sep-gate.jpg",
    previewImagePath: "",
    pdfPath: "assets/documents/complete-brochure/Atharv-City-24-Sep-Architectural-Dossier.pdf",
    downloadFilename: "ATHARV-CITY-24-SEP-Architectural-Dossier.pdf"
  },
  {
    id: "atharv-city-25-sep",
    name: "Atharv City Project Brochure (25 Sep · 16 Pages)",
    sourceFile: "ATHARV CITY 25 SEP.pdf",
    category: "reference-brochures",
    categoryLabel: "Reference Brochure · Atharv City",
    projectTag: "Separate Project: Atharv City",
    plotSize: null,
    description: "16-page updated Sep 25 brochure branded 'Atharv City' (Atharv Infrastructure Pvt. Ltd.) covering Residential Villas, Commercial Shop & Studio Apartments, Specifications & Connectivity.",
    thumbnailPath: "assets/documents/thumbs/atharv-city-25-sep-cover.jpg",
    previewImagePath: "",
    pdfPath: "assets/documents/complete-brochure/Atharv-City-25-Sep-Brochure.pdf",
    downloadFilename: "ATHARV-CITY-25-SEP-Brochure.pdf"
  }
];
