export const waNumber = '919482913919';
export const waLink = (message = 'Hello SM Graphics! I would like to know more about your services.') =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;

const localImage = (filename) =>
  `${import.meta.env.BASE_URL}${filename.split('/').map(encodeURIComponent).join('/')}`;

export const services = [
  { category: 'Printing services', title: 'Large Format Printing', description: 'High-impact prints for storefronts, events and campaigns, finished with sharp colour and clean detail.', image: localImage('photoes/Large Format Printing.webp') },
  { category: 'Printing services', title: 'Flex Banner Printing', description: 'Weather-ready banners that help your message stand out from the road to the reception desk.', image: localImage('photoes/Flex Banner Printing.webp') },
  { category: 'Printing services', title: 'Eco Solvent & UV Printing', description: 'Durable, vivid output across flexible and rigid surfaces for indoor and outdoor applications.', image: localImage('photoes/Eco Solvent and UV Printing.webp') },
  { category: 'Printing services', title: 'Backlight & UV Star Flex', description: 'Luminous brand moments and premium sign faces designed to keep working after dark.', image: localImage('photoes/Backlight UV Star Flex.webp') },
  { category: 'Printing services', title: 'Offset Printing', description: 'Crisp, consistent business stationery and print collateral for brands that care about every touchpoint.', image: localImage('photoes/Offset Printing.webp') },
  { category: 'Printing services', title: 'Backdrop Printing', description: 'Photo-ready backdrops for launches, celebrations, stage moments and brand activations.', image: localImage('photoes/Backdrop Printing.webp') },
  { category: 'Signage & branding', title: 'Sign Boards', description: 'Clear, confident signage that gives your business a memorable address.', image: localImage('photoes/Sign Boards.webp') },
  { category: 'Signage & branding', title: 'Vinyl Stickering with Foam Sheet', description: 'Custom-cut lettering, graphics and practical surface branding with a polished finish.', image: localImage('photoes/Vinyl Stickering with Foam Sheet.webp') },
  { category: 'Signage & branding', title: 'Pamphlet Printing', description: 'Compact, persuasive print pieces for offers, openings and local campaigns.', image: localImage('photoes/Pamphlet Printing.webp') },
  { category: 'Signage & branding', title: 'Brochure Printing', description: 'A tactile, structured way to tell your story, explain your offering and build trust.', image: localImage('photoes/Brochure.webp') },
  { category: 'Signage & branding', title: 'Visiting Cards', description: 'Small-format brand ambassadors with a premium feel and a lasting first impression.', image: localImage('photoes/Visiting Cards.webp') },
  { category: 'Signage & branding', title: 'Packaging Design', description: 'Thoughtful packaging graphics that make the unboxing moment part of your brand.', image: localImage('photoes/Packaging Design.webp') },
  { category: 'Signage & branding', title: 'Mold Stickering & Cutting', description: 'Precision stickers and cut shapes for products, displays and custom applications.', image: localImage('photoes/Mold Stickering Cutting.webp') },
];

export const products = [
  { category: 'Personalised Gifts', title: 'Sublimation Mug', description: 'A personal, full-colour keepsake made for everyday moments.', image: localImage('gift/Sublimation Mug.webp'), tag: 'Gift classic' },
  { category: 'Corporate gifts', title: 'Sublimation Magic Mug', description: 'A heat-reveal surprise that turns a thoughtful gift into a moment.', image: localImage('gift/Sublimation Magic Mug.webp'), tag: 'Interactive' },
  { category: 'Personalised Gifts', title: 'Sublimation Cushion Print', description: 'Soft, expressive and made to live in the heart of a home.', image: localImage('gift/Sublimation Cushion Print.webp'), tag: 'Home' },
  { category: 'Corporate gifts', title: 'Sublimation MDF Keychain', description: 'A compact custom piece that keeps a name, team or memory close.', image: localImage('gift/Sublimation MDF Keychain.webp'), tag: 'Keepsake' },
  { category: 'Corporate gifts', title: 'UV Acrylic Frame', description: 'A clear, contemporary frame for a premium display finish.', image: localImage('gift/UV Acrylic Frame.webp'), tag: 'Premium' },
  { category: 'Corporate gifts', title: 'Sublimation Marble Frame', description: 'A timeless photo gift with the character of a stone-inspired base.', image: localImage('gift/Sublimation Marble Frame.webp'), tag: 'Elegant' },
  { category: 'Personalised Gifts', title: 'Birthday & Anniversary Frame', description: 'Celebrate the date, the people and the story behind it.', image: localImage('gift/Birthday and Anniversary Frame.webp'), tag: 'Celebration' },
  { category: 'Personalised Gifts', title: 'Polaroid Photo Prints', description: 'Turn favourite memories into keepsake-style photo prints, ready to share or gift.', image: localImage('gift/poloride.webp'), tag: 'Photo keepsake' },
  { category: 'Apparel', title: 'Kabaddi Jerseys', description: 'Match-day energy, custom numbers and a team identity you can wear.', image: localImage('gift/Kabaddi Jerseys.webp'), tag: 'Teamwear' },
  { category: 'Apparel', title: 'Cricket Jerseys', description: 'Performance-ready team apparel designed around your colours.', image: localImage('gift/Cricket Jerseys.webp'), tag: 'Teamwear' },
  { category: 'Apparel', title: 'Volleyball Jerseys', description: 'Distinctive kits for teams that show up as one.', image: localImage('gift/volleyball jerseys.webp'), tag: 'Teamwear' },
  { category: 'Apparel', title: 'Football Jerseys', description: 'Custom jerseys that bring club spirit from the pitch to the streets.', image: localImage('gift/footballJerseys.webp'), tag: 'Teamwear' },
  { category: 'Apparel', title: 'Polo T-Shirts', description: 'A polished uniform for restaurants, hotels and growing businesses.', image: localImage('gift/Polo T-Shirts.webp'), tag: 'Business wear' },
];

export const gallery = [
  { category: 'Sign boards', title: 'Stand-out signage', image: localImage('happy customers/stand_board.webp') },
  { category: 'Photo prints', title: 'Polaroid Prints', image: localImage('happy customers/poladired.webp'), alt: 'A hand holding Polaroid photo prints' },
  { category: 'Photo frames', title: 'A moment to keep', image: localImage('happy customers/photp frame.webp') },
  { category: 'Photo frames', title: 'Marble frame', image: localImage('happy customers/marbel_frame.webp') },
  { category: 'Backlight & UV Backlight Boards', title: 'Bright ideas', image: localImage('happy customers/light board.webp') },
  { category: 'Photo frames', title: 'Made to be treasured', image: localImage('happy customers/frame.webp') },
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
  'Polaroid Photo Prints': [photo, message],
  'Kabaddi Jerseys': jerseyFields,
  'Cricket Jerseys': jerseyFields,
  'Volleyball Jerseys': jerseyFields,
  'Football Jerseys': jerseyFields,
  'Polo T-Shirts': [field('size', 'Requested size / size breakdown'), logo, field('design', 'Design requirements'), colour],
  ...Object.fromEntries(services.map(item => [item.title, printingFields])),
};
