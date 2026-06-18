export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: string;
}

export const beforeAfterImages: GalleryImage[] = [
  {
    id: "ba-1",
    src: "/images/gallery/before-after-1.svg",
    alt: "Teeth whitening before and after",
    category: "Whitening",
  },
  {
    id: "ba-2",
    src: "/images/gallery/before-after-2.svg",
    alt: "Dental implant before and after",
    category: "Implants",
  },
  {
    id: "ba-3",
    src: "/images/gallery/before-after-3.svg",
    alt: "Orthodontic treatment before and after",
    category: "Orthodontics",
  },
  {
    id: "ba-4",
    src: "/images/gallery/before-after-4.svg",
    alt: "Smile makeover before and after",
    category: "Whitening",
  },
  {
    id: "ba-5",
    src: "/images/gallery/before-after-5.svg",
    alt: "Clear aligner results",
    category: "Orthodontics",
  },
  {
    id: "ba-6",
    src: "/images/gallery/before-after-6.svg",
    alt: "Implant restoration results",
    category: "Implants",
  },
];

export const clinicImages: GalleryImage[] = [
  {
    id: "cl-1",
    src: "/images/clinic/clinic-1.svg",
    alt: "Karuna Dental Clinic reception area",
    category: "Interior",
  },
  {
    id: "cl-2",
    src: "/images/clinic/clinic-2.svg",
    alt: "Modern dental treatment room",
    category: "Treatment Room",
  },
  {
    id: "cl-3",
    src: "/images/clinic/clinic-3.svg",
    alt: "Sterile dental equipment",
    category: "Equipment",
  },
  {
    id: "cl-4",
    src: "/images/clinic/clinic-4.svg",
    alt: "Comfortable waiting lounge",
    category: "Interior",
  },
  {
    id: "cl-5",
    src: "/images/clinic/clinic-5.svg",
    alt: "Digital X-ray imaging system",
    category: "Equipment",
  },
  {
    id: "cl-6",
    src: "/images/clinic/clinic-6.svg",
    alt: "Pediatric dental care room",
    category: "Treatment Room",
  },
];

export const beforeAfterCategories = ["All", "Whitening", "Implants", "Orthodontics"];
