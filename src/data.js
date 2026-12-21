export const waNumber = '919482913919';
export const waLink = (message = 'Hello SM Graphics! I would like to know more about your services.') =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

const image = (id, width = 1000, height = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const services = [
  { category: 'Printing services', title: 'Large Format Printing', description: 'High-impact prints for storefronts, events and campaigns, finished with sharp colour and clean detail.', image: image('photo-1561070791-2526d30994b5') },
  { category: 'Printing services', title: 'Flex Banner Printing', description: 'Weather-ready banners that help your message stand out from the road to the reception desk.', image: image('photo-1556740749-887f6717d7e4') },
  { category: 'Printing services', title: 'Eco Solvent & UV Printing', description: 'Durable, vivid output across flexible and rigid surfaces for indoor and outdoor applications.', image: image('photo-1618005198919-d3d4b5a92ead') },
  { category: 'Printing services', title: 'Backlight & UV Star Flex', description: 'Luminous brand moments and premium sign faces designed to keep working after dark.', image: image('photo-1558655146-d09347e92766') },
  { category: 'Printing services', title: 'Offset Printing', description: 'Crisp, consistent business stationery and print collateral for brands that care about every touchpoint.', image: image('photo-1544816155-12df9643f363') },
  { category: 'Printing services', title: 'Backdrop Printing', description: 'Photo-ready backdrops for launches, celebrations, stage moments and brand activations.', image: image('photo-1505236858219-8359eb29e329') },
  { category: 'Signage & branding', title: 'Sign Boards', description: 'Clear, confident signage that gives your business a memorable address.', image: image('photo-1523726491678-bf852e717f6a') },
  { category: 'Signage & branding', title: 'Vinyl Stickering with Foam Sheet', description: 'Custom-cut lettering, graphics and practical surface branding with a polished finish.', image: image('photo-1561214115-f2f134cc4912') },
  { category: 'Signage & branding', title: 'Pamphlet Printing', description: 'Compact, persuasive print pieces for offers, openings and local campaigns.', image: image('photo-1586075010923-2dd4570fb338') },
  { category: 'Signage & branding', title: 'Brochure Printing', description: 'A tactile, structured way to tell your story, explain your offering and build trust.', image: image('photo-1542626991-cbc4e32524cc') },
  { category: 'Signage & branding', title: 'Visiting Cards', description: 'Small-format brand ambassadors with a premium feel and a lasting first impression.', image: image('photo-1556742049-0cfed4f6a45d') },
  { category: 'Signage & branding', title: 'Packaging Design', description: 'Thoughtful packaging graphics that make the unboxing moment part of your brand.', image: image('photo-1606857521015-7f9fcf423740') },
  { category: 'Signage & branding', title: 'Mold Stickering & Cutting', description: 'Precision stickers and cut shapes for products, displays and custom applications.', image: image('photo-1586953208448-b95a79798f07') },
];

export const products = [
  { category: 'Corporate gifts', title: 'Sublimation Mug', description: 'A personal, full-colour keepsake made for everyday moments.', image: image('photo-1514228742587-6b1558fcca3d'), tag: 'Gift classic' },
  { category: 'Corporate gifts', title: 'Sublimation Magic Mug', description: 'A heat-reveal surprise that turns a thoughtful gift into a moment.', image: image('photo-1577937927133-66ef06acdf18'), tag: 'Interactive' },
  { category: 'Corporate gifts', title: 'Sublimation Cushion Print', description: 'Soft, expressive and made to live in the heart of a home.', image: image('photo-1584100936595-c0654b55a2e2'), tag: 'Home' },
  { category: 'Corporate gifts', title: 'Sublimation MDF Keychain', description: 'A compact custom piece that keeps a name, team or memory close.', image: image('photo-1600185365483-26d7a4cc7519'), tag: 'Keepsake' },
  { category: 'Corporate gifts', title: 'UV Acrylic Frame', description: 'A clear, contemporary frame for a premium display finish.', image: image('photo-1513519245088-0e12902e5a38'), tag: 'Premium' },
  { category: 'Corporate gifts', title: 'Sublimation Marble Frame', description: 'A timeless photo gift with the character of a stone-inspired base.', image: image('photo-1556228578-8c89e6adf883'), tag: 'Elegant' },
  { category: 'Corporate gifts', title: 'Birthday & Anniversary Frame', description: 'Celebrate the date, the people and the story behind it.', image: image('photo-1513151233558-d860c5398176'), tag: 'Celebration' },
  { category: 'Apparel', title: 'Kabaddi Jerseys', description: 'Match-day energy, custom numbers and a team identity you can wear.', image: image('photo-1517466787929-bc90951d0974'), tag: 'Teamwear' },
  { category: 'Apparel', title: 'Cricket Jerseys', description: 'Performance-ready team apparel designed around your colours.', image: image('photo-1531415074968-036ba1b575da'), tag: 'Teamwear' },
  { category: 'Apparel', title: 'Volleyball Jerseys', description: 'Distinctive kits for teams that show up as one.', image: image('photo-1612872087720-bb876e2e67d1'), tag: 'Teamwear' },
  { category: 'Apparel', title: 'Football Jerseys', description: 'Custom jerseys that bring club spirit from the pitch to the streets.', image: image('photo-1579952363873-27f3bade9f55'), tag: 'Teamwear' },
  { category: 'Apparel', title: 'Polo T-Shirts', description: 'A polished uniform for restaurants, hotels and growing businesses.', image: image('photo-1521572163474-6864f9cf17ab'), tag: 'Business wear' },
];

export const gallery = [
  { category: 'Printing projects', title: 'Print with presence', image: image('photo-1586953208448-b95a79798f07', 1200, 900) },
  { category: 'Sign boards', title: 'Make your mark', image: image('photo-1561214115-f2f134cc4912', 900, 1200) },
  { category: 'Customised gifts', title: 'Made meaningful', image: image('photo-1514228742587-6b1558fcca3d', 900, 1200) },
  { category: 'Jersey printing', title: 'Wear your colours', image: image('photo-1517466787929-bc90951d0974', 1200, 900) },
  { category: 'Packaging design', title: 'The first impression', image: image('photo-1606857521015-7f9fcf423740', 900, 1200) },
  { category: 'Corporate branding', title: 'Built to belong', image: image('photo-1523726491678-bf852e717f6a', 1200, 900) },
];

// Preferences for an enquiry, not a promise of available sizes, colours or materials.
export const occasions = ['Birthday', 'Anniversary', 'Wedding', 'Corporate Event', 'Festival', 'College Event', 'Personal Gift', 'Other'];
const field = (name, label, placeholder = '', type = 'text') => ({ name, label, placeholder, type });
const photo = field('photo', 'Photo requirements', 'Describe the photo; send the file in WhatsApp');
const message = field('message', 'Personalised message');
const logo = field('logo', 'Logo requirements', 'Describe your logo; send the file in WhatsApp');
const colour = field('colour', 'Preferred colour', 'Subject to confirmation');
const mugFields = [photo, field('name', 'Name to print'), logo, message];
const jerseyFields = [field('size', 'Requested size / size breakdown'), field('player', 'Player name(s)'), field('number', 'Jersey number(s)'), field('teamLogo', 'Team logo requirements', 'Send the logo in WhatsApp'), colour];
const frameFields = [field('frameSize', 'Requested frame size', 'Include units; availability to be confirmed'), photo, message, field('frameColour', 'Preferred frame colour', 'Subject to confirmation')];
const printingFields = [field('dimensions', 'Requested dimensions', 'Include units'), field('material', 'Preferred material', 'Ask the studio if unsure'), field('design', 'Design requirements')];
export const customisationFields = {
  'Sublimation Mug': mugFields,
  'Sublimation Magic Mug': mugFields,
  'Sublimation Cushion Print': [photo, field('name', 'Name to print'), message, colour],
  'Sublimation MDF Keychain': [photo, field('name', 'Name to print'), logo, message],
  'UV Acrylic Frame': frameFields,
  'Sublimation Marble Frame': frameFields,
  'Birthday & Anniversary Frame': frameFields,
  'Kabaddi Jerseys': jerseyFields,
  'Cricket Jerseys': jerseyFields,
  'Volleyball Jerseys': jerseyFields,
  'Football Jerseys': jerseyFields,
  'Polo T-Shirts': [field('size', 'Requested size / size breakdown'), logo, field('design', 'Design requirements'), colour],
  ...Object.fromEntries(services.map(item => [item.title, printingFields])),
};
