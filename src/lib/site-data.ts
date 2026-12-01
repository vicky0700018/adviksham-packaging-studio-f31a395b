import hero from '../assets/hero-workspace.jpg';
import worktable from '../assets/worktable.jpg';
import collection from '../assets/packaging-collection.jpg';
import detail from '../assets/print-details.jpg';
import bags from '../assets/bags-detail.jpg';
import food from '../assets/food-boxes.jpg';
import labels from '../assets/labels-print.jpg';
import boxes from '../assets/retail-boxes.jpg';

export const images = { hero, worktable, collection, detail, bags, food, labels, boxes };
export const imageOptions = Object.entries(images).map(([name, url]) => ({ name, url }));
export const address = 'B/12A The Tulips Society, 7B, Road No. E, Kalyani Nagar, Pune, Maharashtra - 411006';
export const nav = ['Home','About','Services','Products','Portfolio','Process','Gallery','Contact'] as const;
export const pathFor = (name: typeof nav[number]) => ({ Home:'/', About:'/about', Services:'/services', Products:'/products', Portfolio:'/portfolio', Process:'/process', Gallery:'/gallery', Contact:'/contact' } as const)[name];
export type Item = { id: string; title: string; category: string; description: string; image: string; enabled?: boolean; featured?: boolean; material?: string; suitable?: string; options?: string; client?: string; packaging?: string; highlights?: string; author?: string; business?: string };
export type Enquiry = { id: string; name: string; phone: string; email: string; business: string; service: string; message: string; status: 'New' | 'Contacted' | 'Completed'; date: string };
export type Content = { heroHeading: string; heroDescription: string; heroImage: string; ctaText: string; about: string; phone: string; email: string; address: string; footer: string };
export type SiteData = { content: Content; services: Item[]; products: Item[]; portfolio: Item[]; gallery: Item[]; testimonials: Item[]; enquiries: Enquiry[] };
const make = (title: string, category: string, description: string, image: string, extra: Partial<Item> = {}): Item => ({ id: crypto.randomUUID(), title, category, description, image, enabled: true, ...extra });
export const initialData: SiteData = {
  content: { heroHeading: 'Packaging That Gives Your Brand a Better First Impression.', heroDescription: 'Adviksham Enterprises delivers professional printing and packaging solutions designed around the needs of modern businesses.', heroImage: hero, ctaText: 'Explore Our Work', about: 'Good packaging is more than a container. It is the first physical conversation your customer has with your brand. At Adviksham Enterprises, we bring print, paper and practical thinking together to create packaging and printed materials that are considered, useful and ready for the real world. From a single label to a full range of cartons and carry bags, every detail starts with what your business actually needs.', phone: '+91 9673516655', email: 'support@advikshamenterprises.com', address, footer: 'Printing & Packaging Solutions For Modern Businesses.' },
  services: [
    make('Custom Packaging','Packaging','Made-to-fit formats that bring your product and brand together.',collection),
    make('Printed Boxes','Boxes','Well-finished cartons for retail, gifting and everyday use.',boxes),
    make('Paper Bags','Paper Bags','Practical carry bags with thoughtful print and material choices.',bags),
    make('Corrugated Packaging','Packaging','Protective boxes built for handling, storage and dispatch.',food),
    make('Labels & Stickers','Labels','The small details that make a product feel complete.',labels),
    make('Brochures & Flyers','Printing','Printed communication with clarity and a tactile finish.',detail),
    make('Business Stationery','Printing','Consistent everyday print for a considered business identity.',labels),
    make('Promotional Printing','Branding','Useful printed pieces that carry your message further.',worktable),
  ],
  products: [
    make('Custom Kraft Bags','Paper Packaging','A natural-looking carry solution for shops, events and gifting.',bags,{material:'Kraft paper',suitable:'Retail, lifestyle and gifting',options:'Sizes, handles, print colors and finishes'}),
    make('Printed Food Boxes','Food Packaging','Folded cartons and takeaway formats made for everyday service.',food,{material:'Food-grade paperboard',suitable:'Bakeries, cafés and restaurants',options:'Sizes, closures, print and inserts'}),
    make('Retail Carry Bags','Retail Packaging','A simple, memorable way to carry your brand out into the world.',collection,{material:'Kraft or art paper',suitable:'Retail and boutiques',options:'Handles, sizes and spot printing'}),
    make('Product Cartons','Printed Packaging','Custom-fit folding cartons for a confident shelf presence.',boxes,{material:'Duplex board or kraft board',suitable:'Cosmetics, FMCG and lifestyle',options:'Die cuts, finishes and inserts'}),
    make('Custom Labels','Labels & Stickers','Clear product information with the right feel and finish.',labels,{material:'Paper or film stock',suitable:'Food, beauty and retail',options:'Shapes, adhesives and finishes'}),
    make('Corporate Brochures','Commercial Printing','Considered print pieces for a polished first introduction.',detail,{material:'Premium paper stock',suitable:'Corporate and hospitality',options:'Paper weights, folds and binding'}),
    make('Corrugated Mailers','Shipping Packaging','Protective shipping packaging with room for brand expression.',hero,{material:'Corrugated board',suitable:'E-commerce and subscription',options:'Sizes, print and inserts'}),
    make('Printed Stationery','Business Printing','Everyday essentials that keep a business looking consistent.',worktable,{material:'Uncoated or coated paper',suitable:'Corporate and small businesses',options:'Cards, letterheads and envelopes'}),
  ],
  portfolio: [
    make('The Everyday Carry','Paper Bags','An understated paper bag series designed for everyday retail.',bags,{client:'Independent retail',packaging:'Printed paper bags',material:'Kraft paper',highlights:'Handle construction, two-color print, everyday durability',featured:true}),
    make('A Better Takeaway','Boxes','Practical folded food packaging with a clean finish.',food,{client:'Food & bakery',packaging:'Takeaway cartons',material:'Kraft paperboard',highlights:'Easy assembly, secure folds, food-ready format'}),
    make('The Retail Edit','Packaging','A cohesive group of cartons and bags with quiet shelf appeal.',collection,{client:'Lifestyle retail',packaging:'Bags and cartons',material:'Kraft and corrugated board',highlights:'Coordinated formats, tactile stock, natural finishes',featured:true}),
    make('On the Shelf','Boxes','Compact product cartons with a considered material palette.',boxes,{client:'Beauty & lifestyle',packaging:'Folding cartons',material:'Paperboard',highlights:'Clean folds, protective fit, consistent finish'}),
    make('Paper, Ink, Detail','Printing','A set of printed pieces that feels as good as it looks.',labels,{client:'Creative business',packaging:'Brochures and cards',material:'Uncoated paper',highlights:'Paper selection, color testing, crisp print'}),
    make('The Small Details','Labels','Labels and printed stickers that tie a range together.',detail,{client:'Independent brand',packaging:'Labels and stickers',material:'Matte adhesive paper',highlights:'Color consistency, clear hierarchy, varied sizes'}),
    make('The Studio Set','Branding','Printed touchpoints working together across packaging.',worktable,{client:'Lifestyle brand',packaging:'Bags, cards and boxes',material:'Mixed paper stocks',highlights:'Matching print language, flexible formats, tactile feel'}),
    make('Made for Delivery','Packaging','Hard-working corrugated packs for day-to-day dispatch.',hero,{client:'E-commerce',packaging:'Mailer boxes',material:'Corrugated board',highlights:'Protective form, efficient stacking, easy packing'}),
    make('A Thoughtful Fold','Boxes','A closer look at the practical beauty of a well-made box.',food,{client:'Bakery',packaging:'Folded cartons',material:'Kraft board',highlights:'Fold construction, ease of use, material economy'}),
    make('Carry It Forward','Paper Bags','Reusable-feeling bags for a considered retail moment.',bags,{client:'Boutique retail',packaging:'Carry bags',material:'Kraft paper',highlights:'Twisted handles, flexible sizing, warm print'}),
    make('Printed to Keep','Printing','Simple print collateral with paper chosen to last.',labels,{client:'Corporate',packaging:'Brochures and stationery',material:'Uncoated paper',highlights:'Clear color, readable type, tactile stock'}),
    make('The Finishing Touch','Branding','A restrained packaging family for a growing product line.',boxes,{client:'Consumer products',packaging:'Cartons and inserts',material:'Paperboard',highlights:'Consistent finish, adaptable sizes, shelf presence'}),
  ],
  gallery: [
    make('Material studies','Materials','Kraft board and paper samples.',detail), make('At the worktable','Process','Packaging taking shape.',worktable), make('Carry collection','Bags','Printed bag samples.',bags), make('Box forms','Boxes','Cartons from every angle.',boxes), make('Paper in hand','Materials','Choosing the right feel.',collection), make('Print proofs','Printing','Color and paper checked together.',labels), make('Folded & formed','Process','The details of construction.',food), make('Everyday packaging','Boxes','Ready for use.',hero), make('Finished pieces','Printing','Print with a considered finish.',labels), make('A closer look','Details','Edges, folds and textures.',detail),
  ],
  testimonials: [
    make('Business Client','Retail','The packaging presentation was clean, professional and exactly suited to our requirement.',bags,{author:'Retail business owner'}),
    make('Bakery Client','Food','The boxes were practical for our day-to-day use and looked right for our products.',food,{author:'Bakery team'}),
    make('Brand Client','Branding','We appreciated the attention given to the paper, print and finishing details.',detail,{author:'Lifestyle brand'}),
    make('Store Client','Retail','A straightforward experience from discussing sizes to receiving our bags.',collection,{author:'Independent store'}),
    make('Corporate Client','Printing','The print material felt considered and consistent across everything we needed.',labels,{author:'Corporate team'}),
    make('E-commerce Client','Packaging','Good, dependable packaging for the products we send every day.',boxes,{author:'Online business'}),
  ],
  enquiries: [
    {id:'e1',name:'Riya Shah',phone:'9876543210',email:'riya@example.com',business:'The Daily Bake',service:'Printed Boxes',message:'Looking for bakery boxes in two sizes.',status:'New',date:'2026-09-29'},
    {id:'e2',name:'Aman Mehta',phone:'9898989898',email:'aman@example.com',business:'Nook Retail',service:'Paper Bags',message:'Need kraft carry bags for our store.',status:'Contacted',date:'2026-09-27'},
    {id:'e3',name:'Neha Kulkarni',phone:'9123456789',email:'neha@example.com',business:'Bloom Studio',service:'Custom Labels',message:'Interested in matte product labels.',status:'New',date:'2026-09-24'},
    {id:'e4',name:'Vikram Rao',phone:'9765432100',email:'vikram@example.com',business:'Rao Foods',service:'Food Packaging',message:'Please share food box options.',status:'Completed',date:'2026-09-19'},
    {id:'e5',name:'Sara Khan',phone:'9988776655',email:'sara@example.com',business:'Form & Field',service:'Corporate Brochures',message:'We need a short printed brochure.',status:'Contacted',date:'2026-09-15'},
  ],
};
export const industries: [string,string,string][] = [
  ['Food & Bakery','Packaging that travels well from counter to customer.',food],['Restaurants','Practical formats for takeaway and delivery.',hero],['Retail','Carry bags and cartons that extend the in-store experience.',bags],['Cosmetics','Thoughtful details for products made to be seen.',boxes],['FMCG','Consistent, useful packs for everyday products.',collection],['E-commerce','Protective packaging for the journey to the doorstep.',hero],['Corporate','Printed materials for everyday business communication.',labels],['Lifestyle Brands','Tactile materials that feel true to the brand.',detail]
];
export const steps = [['Requirement','Understanding the business and packaging need.'],['Concept','Planning the packaging and printing solution.'],['Material','Selecting suitable material and finish.'],['Printing','Professional printing and production.'],['Finishing','Folding, cutting and finishing.'],['Quality Check','Reviewing the final product.'],['Delivery','Preparing the finished order.']];
