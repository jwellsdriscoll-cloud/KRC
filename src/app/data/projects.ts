// Hero images — one per project (the thumbnail shown on Home & Projects)
import hero1 from 'figma:asset/a68ab3ec37ad68549d25b4b1487950a829e68cc5.png';
import hero2 from 'figma:asset/6c960d054bea305ce3a6f231dad3ec7ff17495f0.png';
import hero3 from 'figma:asset/e2925a69e184be72111e3009e0df7629d3545b82.png';
import hero4 from 'figma:asset/1ae0518495397ce41d8d4f1549e161b98657c546.png';
import hero5 from 'figma:asset/dcc5154caaec83051b7bd4fb6f922b1697470317.png';
import hero6 from 'figma:asset/9af76d2a627bde3bbb78d134c745e03c7e45d7ff.png';
import hero7 from 'figma:asset/3101d44417f4efb242267ad7ad1d15ccff99748a.png';
import hero8 from '../../../images/loren1937/loren-37-01.jpg';

// Gallery photos — loaded from /images/<folder>/, one folder per project
const galleryFiles = import.meta.glob('../../../images/*/*.jpg', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

function galleryFor(folder: string): string[] {
  return Object.keys(galleryFiles)
    .filter((path) => path.split('/').at(-2) === folder)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((path) => galleryFiles[path]);
}

export interface Project {
  id: number;
  title: string;
  hero: string;
  descriptionP1: string;
  descriptionP2: string;
  photos: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    title: "1972 Buick Gran Sport",
    hero: hero1,
    descriptionP1:
      "This '57 Bel Air came to the shop as a bare-bones roller — stripped of its drivetrain and needing a full ground-up restoration. The owner had a clear vision: a sleek, lowered stance with a deep candy apple red paint job that would pay homage to the original while turning heads at every show.",
    descriptionP2:
      "Every panel was blistered to bare metal, massaged flat, and blocked to perfection before the final color was laid down over a custom-mixed basecoat. The finished car took home Best in Class at the Portland Roadster Show and remains one of the cleanest '57s in the Pacific Northwest.",
    photos: galleryFor('justin1972'),
  },
  {
    id: 2,
    title: "1931 Ford Victoria",
    hero: hero2,
    descriptionP1:
      "Few first-gen Camaros make it to a shop in original, uncut condition these days. This Z/28 was one of them — completely straight and rust-free, needing only a full media blast, fresh metal where the rockers had started to thin, and a proper performance-oriented build.",
    descriptionP2:
      "A custom roll cage was TIG-welded in place before the body was finished in period-correct Fathom Green. The suspension and brake upgrades were completed alongside the bodywork so the car left the shop as a fully sorted track car ready for its first SCCA event.",
    photos: galleryFor('joe1931'),
  },
  {
    id: 3,
    title: "1961 Chevrolet Corvette",
    hero: hero3,
    descriptionP1:
      "The owner of this '48 F1 wanted a truck that could cruise the boulevard on Saturday and compete on the strip on Sunday. Starting from a rust-free California shell, we fabricated a custom front crossmember, tubbed the rear quarters, and built a one-off exhaust that exits through the bed floor.",
    descriptionP2:
      "The paint — a two-tone satin graphite and gloss black — was shot in three stages to achieve the depth and contrast the owner envisioned. The finished truck now runs 10s in the quarter while still looking completely factory from twenty feet.",
    photos: galleryFor('Allman1961'),
  },
  {
    id: 4,
    title: "1970 Buick Gran Sport",
    hero: hero4,
    descriptionP1:
      "This matching-numbers '55 T-Bird arrived at the shop after decades in storage. The goal was a full concours-correct restoration — every panel, trim piece, and finish brought back to exactly as it left the Dearborn factory in 1955.",
    descriptionP2:
      "Chemical stripping revealed several areas of previous amateur bodywork that were carefully corrected before a factory-spec Coral Sand paint was applied. The car was completed in time for the Pebble Beach Concours d'Elegance, where it earned a class podium finish.",
    photos: galleryFor('jim1970'),
  },
  {
    id: 5,
    title: "1936 Ford Custom Sedan — Al Slonaker Award Winner",
    hero: hero5,
    descriptionP1:
      "When Andy brought his '36 custom sedan to my shop he had already spent 16 years working on it in his spare time. His sedan still had the features of a '36, but upon closer inspection I was immediately impressed.",
    descriptionP2:
      "For the next 3 months, Andy came to the shop daily to watch me shape, prepare and paint the body. In 2011, his custom Coupe left the Grand Nationals at Pomona with the Al Slonaker Memorial Award.",
    photos: galleryFor('andy1936'),
  },
  {
    id: 6,
    title: "1966 Chevy II Convertible",
    hero: hero6,
    descriptionP1:
      "Traditional hot rods demand traditional craftsmanship. This '32 Roadster was brought in for a full chop-and-channel — three inches off the top and two inches of channel to slam it down over a stout small-block. Every cut was hand-fitted and TIG-welded before finishing.",
    descriptionP2:
      "The body was finished in a deep black lacquer base with a hand-laid pinstripe border. The finished Roadster has since appeared on the cover of Hot Rod Magazine and won Best Traditional at the Sacramento Autorama.",
    photos: galleryFor('allen1966'),
  },
  {
    id: 7,
    title: "1931 Ford Model A Roadster Pickup",
    hero: hero7,
    descriptionP1:
      "This numbers-matching 440 'Cuda came to the shop with a serious rust problem hiding beneath layers of cheap repaint. Once we got it on the rotisserie, we cut out over thirty square feet of compromised steel and fabricated all-new panels from scratch.",
    descriptionP2:
      "After a thorough pre-build mock-up to verify every panel gap, the 'Cuda was sprayed in a factory-code Plum Crazy violet with correct black stripes. It was delivered to its owner just in time for Mopar Nationals, where it took home the Best of Show trophy.",
    photos: galleryFor('rohwien1931'),
  },
  {
    id: 8,
    title: "1937 Ford Sedan",
    hero: hero8,
    // TODO: placeholder text — replace with the real story of this build
    descriptionP1:
      "This 1937 Ford sedan was finished in a deep candy red with a contrasting black top, highlighting the flowing fenders and sweeping lines that made the '37 one of Ford's most stylish designs.",
    descriptionP2:
      "Every panel was prepped and refinished in the shop, and the original grille and trim were restored to complement the new paint.",
    photos: galleryFor('loren1937'),
  },
];
