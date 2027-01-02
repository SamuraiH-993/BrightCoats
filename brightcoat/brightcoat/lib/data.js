export const CALL = 'tel:+256788944815';
export const WA = 'https://wa.me/256788944815';
export const services = [
  { slug: 'painting', name: 'Painting', img: 'painting', text: 'Interior and exterior painting with clean edges and an even coat.',
    includes: ['Surface cleaning and filling', 'Primer where needed', 'Interior walls and ceilings', 'Exterior walls'] },
  { slug: 'gypsum-ceilings', name: 'Gypsum ceilings', img: 'ceiling', text: 'Layered ceiling designs with room for warm hidden lighting.',
    includes: ['Flat and layered ceilings', 'Cove light channels', 'Spotlight openings', 'Joint finishing and painting'] },
  { slug: 'decorative-finishes', name: 'Decorative finishes', img: 'finishes', text: 'Feature walls, colour blocks and textures that give a room character.',
    includes: ['Feature walls', 'Geometric designs', 'Textured coatings', 'Colour matching'] },
  { slug: 'wall-panels', name: 'Wall panels', img: 'panels', text: 'Fluted and marble-look panels for TV walls, receptions and bedrooms.',
    includes: ['TV walls', 'Fluted panels', 'Marble-look panels', 'Backlighting preparation'] },
  { slug: 'interior-design', name: 'Interior design', img: 'interior', text: 'Colour, lighting and layout planned together so the space feels complete.',
    includes: ['Colour schemes', 'Lighting plan', 'Furniture layout', 'Material choices'] },
  { slug: 'exterior-painting', name: 'Exterior painting', img: 'exterior', text: 'Fresh, protective colour for houses, boundary walls and gates.',
    includes: ['Surface washing', 'Crack filling', 'Weather-resistant paint', 'Walls and trim'] },
  { slug: 'wallpaper', name: 'Wallpaper installation', img: 'wallpaper', text: 'Patterned and textured wallpaper, hung neatly and evenly.',
    includes: ['Wall preparation', 'Pattern matching', 'Feature walls', 'Neat trimming'] },
  { slug: 'commercial', name: 'Office and shop interiors', img: 'commercial', text: 'Smart, welcoming finishes for offices, shops and receptions.',
    includes: ['Reception walls', 'Brand colours', 'Ceilings and lighting', 'Partition finishing'] },
];
export const steps = [
  ['Tell us about the job', 'Call or send photos on WhatsApp.'],
  ['Site visit', 'We measure and discuss what you want.'],
  ['Quote', 'We agree the scope, materials and price.'],
  ['Work and handover', 'We do the work, tidy up and walk through it with you.'],
];
export const faqs = [
  ['Do you paint both homes and businesses?', 'Please message us with the type of building and what you need, and we will confirm how we can help.'],
  ['How do I get a price?', 'Send the form, call or WhatsApp us with the location, the rooms and a few photos.'],
  ['What affects the cost?', 'Area, surface condition, materials and the level of detail in the design.'],
  ['Can you help me choose colours?', 'Yes. Ask for samples on your own wall, because light changes how a colour looks.'],
  ['How should I prepare?', 'Move small items away and tell us about any damp or cracked walls.'],
  ['How long will the job take?', 'It depends on the size, surfaces and design. Ask for a time estimate when we discuss your quote.'],
  ['What should I send on WhatsApp?', 'Your location, photos of the space, rough measurements and any designs you like.'],
];

export const ask = (topic) => `${WA}?text=${encodeURIComponent(`Hello BrightCoat, I would like to ask for the price of ${topic}.`)}`;
export const details = {
  'exterior-painting': 'Fresh, protective colour for houses, boundary walls and gates. We agree the colours, materials and timing with you before work begins.',
  'wallpaper': 'Patterned and textured wallpaper, hung neatly and evenly. We agree the colours, materials and timing with you before work begins.',
  'commercial': 'Smart, welcoming finishes for offices, shops and receptions. We agree the colours, materials and timing with you before work begins.',
  painting: 'A lasting paint job starts before the first coat. We clean the surface, fill cracks and apply primer where needed, then paint with care around frames, switches and edges. Tell us about any damp patches so they can be checked first.',
  'gypsum-ceilings': 'A gypsum ceiling can hide wiring, frame your lighting and make a room feel finished. We discuss the room height, the design and the light positions with you before work begins.',
  'decorative-finishes': 'A feature wall gives a room a focal point without repainting everything. Choose bold geometric shapes, colour blocks or texture, and we will help you match them to your furniture and floor.',
  'wall-panels': 'Fluted and marble-look panels add depth to TV walls, receptions and bedrooms. Planning cables and backlighting early keeps the finished wall neat.',
  'interior-design': 'We consider colour, lighting, furniture and materials together, so each choice supports the others. This works for a single room, a whole home or a business space.',
};
