export const CALL = 'tel:+256788944815';
export const WA = 'https://wa.me/256788944815';
export const services = [
  { slug: 'painting', name: 'Painting', img: 'roller', text: 'Interior and exterior painting with clean edges and an even coat.',
    includes: ['Surface cleaning and filling', 'Primer where needed', 'Interior walls and ceilings', 'Exterior walls'] },
  { slug: 'gypsum-ceilings', name: 'Gypsum ceilings', img: 'ceiling', text: 'Layered ceiling designs with room for warm hidden lighting.',
    includes: ['Flat and layered ceilings', 'Cove light channels', 'Spotlight openings', 'Joint finishing and painting'] },
  { slug: 'decorative-finishes', name: 'Decorative finishes', img: 'room', text: 'Feature walls, colour blocks and textures that give a room character.',
    includes: ['Feature walls', 'Geometric designs', 'Textured coatings', 'Colour matching'] },
  { slug: 'wall-panels', name: 'Wall panels', img: 'lounge', text: 'Fluted and marble-look panels for TV walls, receptions and bedrooms.',
    includes: ['TV walls', 'Fluted panels', 'Marble-look panels', 'Backlighting preparation'] },
  { slug: 'interior-design', name: 'Interior design', img: 'house', text: 'Colour, lighting and layout planned together so the space feels complete.',
    includes: ['Colour schemes', 'Lighting plan', 'Furniture layout', 'Material choices'] },
];
export const steps = [
  ['Tell us about the job', 'Call or send photos on WhatsApp.'],
  ['Site visit', 'We measure and discuss what you want.'],
  ['Quote', 'We agree the scope, materials and price.'],
  ['Work and handover', 'We do the work, tidy up and walk through it with you.'],
];
export const faqs = [
  ['How do I get a price?', 'Send the form, call or WhatsApp us with the location, the rooms and a few photos.'],
  ['What affects the cost?', 'Area, surface condition, materials and the level of detail in the design.'],
  ['Can you help me choose colours?', 'Yes. Ask for samples on your own wall, because light changes how a colour looks.'],
  ['How should I prepare?', 'Move small items away and tell us about any damp or cracked walls.'],
];

export const ask = (topic) => `${WA}?text=${encodeURIComponent(`Hello BrightCoat, I would like to ask for the price of ${topic}.`)}`;
export const details = {
  painting: 'A lasting paint job starts before the first coat. We clean the surface, fill cracks and apply primer where needed, then paint with care around frames, switches and edges. Tell us about any damp patches so they can be checked first.',
  'gypsum-ceilings': 'A gypsum ceiling can hide wiring, frame your lighting and make a room feel finished. We discuss the room height, the design and the light positions with you before work begins.',
  'decorative-finishes': 'A feature wall gives a room a focal point without repainting everything. Choose bold geometric shapes, colour blocks or texture, and we will help you match them to your furniture and floor.',
  'wall-panels': 'Fluted and marble-look panels add depth to TV walls, receptions and bedrooms. Planning cables and backlighting early keeps the finished wall neat.',
  'interior-design': 'We consider colour, lighting, furniture and materials together, so each choice supports the others. This works for a single room, a whole home or a business space.',
};
