import { Service } from '../types';

export const SERVICES_DATA: Service[] = [
  {
    id: 'general-dentistry',
    title: 'General Dentistry',
    category: 'General & Preventive',
    shortDescription: 'Comprehensive oral care, routine clinical evaluations, and preventive hygiene for lasting tooth and gum health.',
    iconName: 'Stethoscope',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
    overview: 'General dentistry provides routine checkups and care to keep your teeth and gums healthy for life. It helps catch minor issues before they cause discomfort or require complex treatment. You receive personalized care and peace of mind knowing your smile is protected.',
    benefits: [
      'Early detection of decay, enamel wear, and gum disease',
      'Preserves natural tooth structure and bite mechanics',
      'Customized long-term oral health management plans',
      'Painless, gentle preventative maintenance'
    ],
    process: [
      'Comprehensive clinical examination and digital intraoral check-up',
      'Low-radiation digital radiographs if needed',
      'Hygiene assessment and personalized oral health roadmap',
      'Preventive polish and enamel guidance'
    ],
    recovery: 'Immediate return to regular daily activities with zero downtime.',
    duration: '45–60 minutes',
    suitableFor: 'Patients of all ages seeking routine oral health preservation'
  },
  {
    id: 'dental-consultation',
    title: 'Dental Consultation & Check-ups',
    category: 'General & Preventive',
    shortDescription: 'Thorough clinical evaluations, 3D digital imaging, and personalized treatment planning.',
    iconName: 'ClipboardList',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
    overview: 'A dental consultation is a full review of your oral health using comfortable digital checkups and expert advice. It is the best starting point whether you have specific concerns, need a second opinion, or want routine care. You receive a clear, personalized treatment plan tailored to your goals.',
    benefits: [
      'In-depth 3D optical and radiographic diagnostics',
      'Transparent discussion of all available treatment options',
      'No hidden costs or unnecessary interventions',
      'Direct consultation with Dr. Abdi and specialty doctors'
    ],
    process: [
      'Initial discussion of goals, symptoms, and medical history',
      'Comprehensive optical and radiological intraoral examination',
      'Review of 3D scans and diagnosis presentation',
      'Customized step-by-step treatment schedule'
    ],
    recovery: 'No recovery time required.',
    duration: '30–45 minutes',
    suitableFor: 'New patients, second opinions, or annual clinical evaluations'
  },
  {
    id: 'teeth-cleaning',
    title: 'Professional Teeth Cleaning',
    category: 'General & Preventive',
    shortDescription: 'Ultrasonic plaque and tartar scaling followed by gentle polishing to protect gums and enamel.',
    iconName: 'CheckCircle',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
    overview: 'Professional cleaning removes buildup and surface stains that daily brushing misses. It prevents gum irritation, stops bad breath, and keeps enamel smooth. Your teeth feel refreshed and noticeably clean right after your visit.',
    benefits: [
      'Removes deep surface stains and calculus build-up',
      'Prevents gingivitis, bleeding gums, and bad breath',
      'Protects tooth roots and subgingival tissues',
      'Refreshes breath and restores clean enamel surface'
    ],
    process: [
      'Gingival pocket depth evaluation',
      'Gentle ultrasonic scaling to break down tartar',
      'Subgingival hand scaling for deep cleansing',
      'High-gloss prophy paste polish and remineralization'
    ],
    recovery: 'Mild gum freshness; normal eating resumes immediately.',
    duration: '45–60 minutes',
    suitableFor: 'Anyone recommended for bi-annual or annual hygiene scaling'
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    category: 'Cosmetic Dentistry',
    shortDescription: 'Custom aesthetic enhancements combining facial harmony, shade art, and digital smile design.',
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    overview: 'Cosmetic dentistry uses modern techniques to enhance the natural beauty and alignment of your teeth. It is perfect if you want to fix chips, close gaps, or brighten your smile. You enjoy a natural-looking, balanced smile that boosts your everyday confidence.',
    benefits: [
      'Corrects chipped, discolored, or misaligned teeth',
      'Enhances natural smile aesthetics and confidence',
      'Biocompatible, long-lasting aesthetic materials',
      'Minimally invasive techniques preserving natural enamel'
    ],
    process: [
      'Facial photography and digital smile simulation',
      'Diagnostic trial mock-up in your mouth',
      'Precision aesthetic preparation and shade crafting',
      'Final placement, bonding, and high-shine polish'
    ],
    recovery: 'Immediate results with minimal to zero downtime required.',
    duration: '1–2 weeks',
    suitableFor: 'Patients seeking enhanced smile symmetry and aesthetic elegance'
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    category: 'Cosmetic Dentistry',
    shortDescription: 'Safe, clinical-grade LED whitening to lighten enamel up to 8 shades in a single appointment.',
    iconName: 'Sun',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
    overview: 'Teeth whitening is a safe, fast in-clinic treatment that brightens discolored enamel in just one hour. It is ideal if coffee, tea, or aging have dimmed your smile. You walk out with a visibly brighter, radiant smile with zero hassle.',
    benefits: [
      'Visible 6 to 8 shade brightened smile in 60 minutes',
      'Safe enamel-friendly peroxide gel activation',
      'Integrated desensitizers for maximum comfort',
      'Includes custom maintenance advice'
    ],
    process: [
      'Gingival barrier application for complete gum protection',
      'Application of clinical-grade gel formula',
      'Three 15-minute LED light activation cycles',
      'Enamel fluoride polish for tooth strength'
    ],
    recovery: 'Zero downtime; minor temporary sensitivity dissipates in 24 hours.',
    duration: '60 minutes',
    suitableFor: 'Teeth discolored by coffee, tea, lifestyle factors, or natural aging'
  },
  {
    id: 'composite-fillings',
    title: 'Composite Fillings',
    category: 'General & Preventive',
    shortDescription: 'Tooth-colored composite restorations that blend invisibly with natural tooth structure.',
    iconName: 'Shield',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
    overview: 'Composite fillings repair small cavities or chipped teeth using a durable, tooth-colored resin. They are ideal if you want a seamless repair without dark metal showing when you smile. Your restored tooth looks, feels, and functions like natural enamel.',
    benefits: [
      'Seamless aesthetic integration with natural enamel',
      'Bonds directly to tooth structure for added strength',
      'Requires minimal removal of healthy tooth structure',
      'Free from mercury and metal components'
    ],
    process: [
      'Gentle removal of decayed or weakened enamel',
      'Etching and bonding agent application',
      'Layered placement of color-matched composite resin',
      'UV curing, anatomical shaping, and high polish'
    ],
    recovery: 'Immediate eating permitted once local anesthesia wears off.',
    duration: '30–45 minutes',
    suitableFor: 'Minor to moderate dental decay, chipped enamel, or replacing metal fillings'
  },
  {
    id: 'dental-crowns',
    title: 'Dental Crowns',
    category: 'Restorative & Implants',
    shortDescription: 'High-strength ceramic and Zirconia caps designed to strengthen and protect damaged teeth.',
    iconName: 'Award',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
    overview: 'A dental crown is a custom-fitted cap placed over a weak or broken tooth to restore its strength. It protects vulnerable teeth from cracking while allowing you to chew comfortably. You regain a durable, natural-looking tooth that lasts for years.',
    benefits: [
      'Protects weak teeth from fracturing under bite pressure',
      'Restores original tooth shape, height, and color',
      'Biocompatible materials resistant to staining',
      'Long-lasting lifespan with proper oral care'
    ],
    process: [
      'Tooth preparation and digital optical impression',
      'Temporary protective crown placement',
      'Precision CAD/CAM milling of permanent restoration',
      'Permanent resin bonding and bite adjustment'
    ],
    recovery: 'Normal function resumes as soon as anesthesia subsides.',
    duration: '2 visits over 5–7 days',
    suitableFor: 'Fractured teeth, root-canal treated teeth, or large broken fillings'
  },
  {
    id: 'dental-bridges',
    title: 'Dental Bridges',
    category: 'Restorative & Implants',
    shortDescription: 'Custom ceramic fixed restorations that seamlessly bridge gaps left by missing teeth.',
    iconName: 'Layers',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    overview: 'A dental bridge fills the space left by missing teeth by anchoring securely to neighboring natural teeth. It prevents remaining teeth from shifting while making chewing and speaking easy again. You enjoy a complete, comfortable smile that stays firmly in place.',
    benefits: [
      'Restores ability to chew and speak comfortably',
      'Prevents remaining teeth from shifting out of position',
      'Distributes bite forces evenly across the arch',
      'Natural-looking porcelain finish'
    ],
    process: [
      'Abutment teeth shaping and digital optical scanning',
      'Temporary bridge placement for comfort',
      'Custom laboratory crafting of ceramic bridge',
      'Permanent cementation and bite alignment'
    ],
    recovery: 'Immediate comfort; light adjustment period of 1–2 days.',
    duration: '2 visits over 1–2 weeks',
    suitableFor: 'Patients missing 1 to 3 consecutive teeth with healthy adjacent anchors'
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    category: 'Restorative & Implants',
    shortDescription: 'Titanium-anchored permanent tooth replacements that feel, function, and look natural.',
    iconName: 'Anchor',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
    overview: 'Dental implants are sturdy titanium posts placed in the jawbone to replace missing tooth roots permanently. They provide a secure foundation for custom crowns without affecting nearby teeth. You gain permanent, full chewing power and a smile that looks completely natural.',
    benefits: [
      'Restores 100% natural chewing power and speech clarity',
      'Prevents jawbone loss and maintains facial contours',
      'Does not require grinding neighboring healthy teeth',
      'Permanent lifelong solution with routine care'
    ],
    process: [
      '3D CBCT scan and digital surgical guide planning',
      'Gentle implant placement under local anesthesia',
      'Osseointegration healing phase (2–3 months)',
      'Custom ceramic crown attachment'
    ],
    recovery: 'Mild discomfort for 2 days managed with standard medication.',
    duration: '2–3 appointments over 3–6 months',
    suitableFor: 'Patients missing single or multiple teeth with adequate jawbone'
  },
  {
    id: 'dentures',
    title: 'Full & Partial Dentures',
    category: 'Restorative & Implants',
    shortDescription: 'Lightweight, custom-fitted removable prostheses restoring natural function and confidence.',
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
    overview: 'Dentures are comfortable, custom-crafted appliances designed to replace multiple or all missing teeth. They support your lips and cheeks while making eating and talking clear and natural. You get a natural-looking smile with a lightweight, secure fit.',
    benefits: [
      'Restores lip support and natural facial youthful profile',
      'Custom tooth shade and gum tissue color matching',
      'Easy to clean and maintain',
      'Affordable multi-tooth replacement solution'
    ],
    process: [
      'Detailed mucosal impressions and bite registration',
      'Try-in appointment with wax model to verify aesthetics',
      'Final fabrication in high-grade acrylic or flexible resin',
      'Precision fitting and post-delivery adjustments'
    ],
    recovery: 'Gradual adaptation over 1–2 weeks for speech and chewing.',
    duration: '3–4 appointments',
    suitableFor: 'Patients missing several or all teeth in an arch'
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment (Endodontics)',
    category: 'Restorative & Implants',
    shortDescription: 'Painless endodontic therapy to eliminate infection and preserve your natural tooth.',
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    overview: 'A root canal is a gentle procedure that removes deep infection from inside a tooth to relieve pain and save your natural tooth. It is needed when decay or injury reaches the inner nerve. You receive instant pain relief while keeping your natural tooth intact.',
    benefits: [
      'Provides immediate relief from severe tooth pain',
      'Saves natural tooth root and surrounding bone',
      'Prevents infection from spreading into the jaw',
      'Restores full chewing comfort'
    ],
    process: [
      'Digital radiograph diagnosis and targeted numbing',
      'Gaining gentle access to internal pulp channels',
      'Rotary cleaning, disinfection, and shaping',
      'Biocompatible gutta-percha sealing & crown prep'
    ],
    recovery: 'Mild tenderness for 24–48 hours, easily managed with mild analgesics.',
    duration: '1–2 comfortable visits',
    suitableFor: 'Deep toothache, heat/cold sensitivity, or infected tooth pulp'
  },
  {
    id: 'orthodontics',
    title: 'Orthodontics',
    category: 'Orthodontics',
    shortDescription: 'Expert bite alignment and tooth positioning for healthier jaw ergonomics and aesthetics.',
    iconName: 'Grid',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800',
    overview: 'Orthodontic treatment realigns crowded, gapped, or crooked teeth into proper balance. It helps improve both how your smile looks and how your teeth bite together. You benefit from a straight, healthy smile that is much easier to keep clean.',
    benefits: [
      'Straightens crowded or crooked teeth',
      'Harmonizes bite forces and protects jaw joints (TMJ)',
      'Makes teeth significantly easier to clean and floss',
      'Customized 3D digital treatment progression'
    ],
    process: [
      '3D digital optical intraoral scanning',
      'Comprehensive bite analysis and treatment roadmap',
      'Appliance installation or initial clear tray fitting',
      'Regular progress checks every 4–6 weeks'
    ],
    recovery: 'Mild pressure sensation for a few days after adjustments.',
    duration: '6–18 months depending on complexity',
    suitableFor: 'Teens and adults seeking properly aligned teeth and healthy bite mechanics'
  },
  {
    id: 'clear-aligners',
    title: 'Clear Aligners',
    category: 'Orthodontics',
    shortDescription: 'Virtually invisible, custom transparent trays to straighten teeth comfortably and discreetly.',
    iconName: 'Eye',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800',
    overview: 'Clear aligners are smooth, removable transparent trays that gradually straighten your teeth without metal brackets. They are perfect for anyone seeking a comfortable, nearly invisible way to align their smile. You can easily remove them for eating, brushing, and flossing.',
    benefits: [
      'Nearly invisible aesthetic during treatment',
      'Removable for normal eating, brushing, and flossing',
      'Smooth medical plastic with no sharp metal edges',
      'Fewer emergency clinical visits required'
    ],
    process: [
      '3D digital optical scanning (no gaggy impressions)',
      'Computerized video preview of your shifting smile',
      'Delivery of custom series of clear aligner trays',
      'Progress monitoring every 6–8 weeks'
    ],
    recovery: 'Slight pressure during the first 2 days of each new tray set.',
    duration: '6–14 months',
    suitableFor: 'Adults and teens seeking invisible, comfortable smile straightening'
  },
  {
    id: 'traditional-braces',
    title: 'Traditional Braces',
    category: 'Orthodontics',
    shortDescription: 'Precision low-profile metal or ceramic brackets for complex tooth alignment.',
    iconName: 'Sliders',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800',
    overview: 'Traditional braces use small, precise brackets to fix complex tooth alignment and bite discrepancies. They provide reliable, continuous movement for teeth that need extra guidance into place. You achieve a straight, healthy smile with proven long-term results.',
    benefits: [
      'Reliable, proven technology for complex bite corrections',
      'Ceramic options blend subtly with natural enamel',
      '24/7 continuous tooth movement without relying on compliance',
      'Suitable for patients of all ages'
    ],
    process: [
      'Tooth cleaning and precision bracket bonding',
      'Insertion of flexible archwires',
      'Monthly wire adjustments and elastic chain placements',
      'Debonding, enamel polish, and custom retainer fitting'
    ],
    recovery: 'Mild soreness for 3–5 days post wire tightening.',
    duration: '12–24 months',
    suitableFor: 'Moderate to severe crowding, severe bite misalignments, or rotated teeth'
  },
  {
    id: 'pediatric-dentistry',
    title: 'Pediatric Dentistry',
    category: 'General & Preventive',
    shortDescription: 'Gentle, anxiety-free dental visits for infants, children, and teens in a welcoming space.',
    iconName: 'Heart',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
    overview: 'Pediatric dentistry delivers warm, friendly care tailored specifically for children and teens. It prevents childhood cavities and guides healthy tooth development in a comforting environment. Your child learns positive habits and enjoys a pleasant, stress-free visit.',
    benefits: [
      'Compassionate, welcoming environment tailored for kids',
      'Prevents early childhood cavities and tooth discomfort',
      'Monitors baby tooth space and proper jaw development',
      'Instills positive lifelong brushing and flossing habits'
    ],
    process: [
      'Friendly introduction to the dental chair and tools',
      'Gentle tooth cleaning and enamel fluoride varnish',
      'Protective dental sealants on deep molar grooves',
      'Brushing rewards and fun parent oral health tips'
    ],
    recovery: 'Immediate return to playing and regular activities.',
    duration: '30–45 minutes',
    suitableFor: 'Infants, toddlers, children, and teenagers'
  },
  {
    id: 'periodontics',
    title: 'Gum Treatment (Periodontics)',
    category: 'General & Preventive',
    shortDescription: 'Advanced therapy for gingivitis and periodontitis to protect gum tissue and underlying bone.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
    overview: 'Gum treatment cleans beneath the gumline to clear away deep bacteria and stop bleeding or soreness. It is essential if your gums bleed easily or feel tender and swollen. Your gums heal into a firm, healthy foundation that keeps your teeth secure.',
    benefits: [
      'Stops gum bleeding, redness, and persistent halitosis',
      'Prevents premature tooth mobility and bone recession',
      'Reduces systemic inflammatory risks',
      'Restores firm, pale pink, healthy gum tissue'
    ],
    process: [
      'Periodontal pocket probing and diagnostic mapping',
      'Ultrasonic subgingival tartar scaling',
      'Root planing to smooth tooth root surfaces',
      'Antimicrobial tissue conditioning and follow-up'
    ],
    recovery: 'Mild gum tenderness for 1–2 days; saltwater rinses speed healing.',
    duration: '1–2 clinical sessions',
    suitableFor: 'Bleeding gums, swollen gum tissue, bad breath, or gum recession'
  },
  {
    id: 'wisdom-tooth-removal',
    title: 'Wisdom Tooth Removal',
    category: 'Specialty Surgery',
    shortDescription: 'Gentle, atraumatic extraction of impacted third molars to prevent pain and crowding.',
    iconName: 'Clock',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    overview: 'Wisdom tooth removal gently extracts back molars that do not have enough room to grow properly. It prevents sudden pain, jaw pressure, and crowding of surrounding teeth. You experience quick relief and protect your neighboring teeth from damage.',
    benefits: [
      'Relieves deep jaw pain, swelling, and pericoronitis',
      'Protects adjacent second molars from decay and damage',
      'Minimizes post-surgical swelling and recovery time',
      'Gentle, painless local anesthesia technique'
    ],
    process: [
      '3D CBCT / Panoramic X-ray evaluation of nerve proximity',
      'Profound, complete numbing of surgical area',
      'Gentle sectioning and extraction of impacted tooth',
      'Suturing and placement of healing gel'
    ],
    recovery: '2–3 days soft food rest; full healing within 1–2 weeks.',
    duration: '30–60 minutes',
    suitableFor: 'Painful, swollen, or impacted wisdom teeth'
  },
  {
    id: 'tooth-extraction',
    title: 'Tooth Extraction',
    category: 'Specialty Surgery',
    shortDescription: 'Painless removal of non-restorable teeth with site preservation for future restoration.',
    iconName: 'Scissors',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
    overview: 'Tooth extraction is the comfortable removal of a tooth that is too broken or decayed to be repaired. It removes the source of severe pain and stops infection from spreading to other teeth. You gain immediate relief and a clear start toward replacing the tooth.',
    benefits: [
      'Eliminates source of severe infection and pain',
      'Atraumatic technique preserves surrounding bone and gums',
      'Facilitates smooth transition to dental implants or bridges',
      'Executed under complete painless local anesthesia'
    ],
    process: [
      'Diagnostic radiographic assessment',
      'Targeted local anesthesia for complete comfort',
      'Gentle luxation and removal of non-restorable tooth',
      'Socket cleansing, collagen plug, or sutures as needed'
    ],
    recovery: '1–2 days quiet rest with soft foods.',
    duration: '30–45 minutes',
    suitableFor: 'Severely broken, decayed, or fractured teeth'
  },
  {
    id: 'oral-surgery',
    title: 'Oral & Minor Dental Surgery',
    category: 'Specialty Surgery',
    shortDescription: 'Surgical bone grafting, frenectomies, and soft tissue procedures in a sterile environment.',
    iconName: 'Crosshair',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
    overview: 'Minor oral surgery includes precise procedures like bone preparation or tissue reshaping to support future dental work. It is recommended when extra support is needed before receiving implants or restorations. You gain a healthy, stable foundation for lasting dental results.',
    benefits: [
      'Restores lost bone mass prior to implant placement',
      'Performs precise soft tissue reshaping for function and beauty',
      'Hospital-grade sterile surgical standards',
      'Fast, predictable healing with modern surgical materials'
    ],
    process: [
      '3D CBCT surgical evaluation',
      'Profound local anesthesia and patient relaxation',
      'Microsurgical procedure execution',
      'Suturing, care pack, and follow-up consultation'
    ],
    recovery: '3–5 days rest supported by prescribed medication.',
    duration: '45–90 minutes',
    suitableFor: 'Patients requiring bone building, sinus elevation, or tissue reshaping'
  },
  {
    id: 'porcelain-veneers',
    title: 'Porcelain Veneers',
    category: 'Cosmetic Dentistry',
    shortDescription: 'Ultra-thin ceramic shells handcrafted to perfect shape, shade, and alignment.',
    iconName: 'Layers',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    overview: 'Porcelain veneers are thin, handcrafted ceramic covers bonded to the front of your teeth to fix chips, gaps, or dark stains. They are ideal if you want to refine the color, shape, or alignment of your smile. You enjoy a bright, stain-resistant smile that looks natural.',
    benefits: [
      'Stain-resistant high-grade ceramic surface',
      'Custom shade matched to skin tone and facial harmony',
      'Minimal enamel removal required',
      'Long-lasting durability (15+ years)'
    ],
    process: [
      'Smile analysis and digital mock-up',
      'Subtle tooth preparation and temporary veneer placement',
      'Master ceramist handcrafting of porcelain shells',
      'Precision resin bonding and bite adjustment'
    ],
    recovery: 'Mild temperature sensitivity for a few days post-bonding.',
    duration: '2 visits over 2 weeks',
    suitableFor: 'Patients seeking permanent color correction, gap closure, or shape refinement'
  },
  {
    id: 'smile-makeover',
    title: 'Smile Makeover',
    category: 'Cosmetic Dentistry',
    shortDescription: 'Comprehensive multi-treatment plan designed to create your ideal radiant smile.',
    iconName: 'Smile',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
    overview: 'A smile makeover combines treatments like whitening, veneers, or crowns into one personalized plan crafted for your goals. It is designed for anyone seeking a complete aesthetic transformation. You receive a radiant, harmonious smile tailored to your facial features.',
    benefits: [
      'Comprehensive aesthetic transformation',
      'Harmonizes lip line, gum display, and tooth proportions',
      'Simulated digital preview prior to beginning treatment',
      'Long-term durability and natural elegance'
    ],
    process: [
      'Digital Smile Design photography and consultation',
      'In-mouth aesthetic diagnostic try-in',
      'Sequenced execution of cosmetic treatments',
      'Final smile reveal and protective polish'
    ],
    recovery: 'Varies by chosen procedures, typically minimal downtime.',
    duration: 'Custom schedule (2–4 weeks)',
    suitableFor: 'Patients seeking a complete transformation of smile aesthetics'
  },
  {
    id: 'preventive-dentistry',
    title: 'Preventive Dentistry',
    category: 'General & Preventive',
    shortDescription: 'Fluoride treatments, dental sealants, and personalized oral health preservation plans.',
    iconName: 'ShieldCheck',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800',
    overview: 'Preventive dentistry provides protective treatments like sealants and fluoride to stop decay before it starts. It keeps tooth enamel strong against daily wear and food acids. You protect your natural teeth and reduce the need for future complex care.',
    benefits: [
      'Prevents cavities and enamel mineral loss',
      'Seals deep molar fissures from bacterial build-up',
      'Reduces long-term dental care costs',
      'Protects natural tooth enamel for life'
    ],
    process: [
      'Preventive oral risk assessment',
      'Enamel cleaning and surface conditioning',
      'Application of dental sealants or topical fluoride',
      'Custom home oral hygiene coaching'
    ],
    recovery: 'Immediate eating permitted after 30 minutes.',
    duration: '30–45 minutes',
    suitableFor: 'Children, teens, and adults aiming to prevent dental decay'
  },
  {
    id: 'mouth-guards',
    title: 'Mouth Guards & Night Guards',
    category: 'General & Preventive',
    shortDescription: 'Custom-molded protective appliances for sports impact and night teeth grinding (bruxism).',
    iconName: 'Shield',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
    overview: 'Custom guards are soft, protective appliances worn over your teeth to prevent damage from night grinding or sports impacts. They relieve morning jaw soreness and cushion teeth against sudden forces. You sleep comfortably and keep your enamel protected.',
    benefits: [
      'Protects enamel from attrition, fracturing, and wear',
      'Relieves morning jaw soreness, facial fatigue, and headaches',
      'Precision molded for comfortable, snug fit',
      'Durable, biocompatible dental materials'
    ],
    process: [
      'High-precision optical or physical impression',
      'Custom laboratory vacuum molding of protective resin',
      'Fitting, comfort check, and bite adjustment',
      'Delivery with protective storage case'
    ],
    recovery: 'Instant comfort; brief 2-day adjustment to sleeping with guard.',
    duration: '2 visits over 3–5 days',
    suitableFor: 'Patients who grind teeth at night, have jaw pain, or play contact sports'
  },
  {
    id: 'emergency-care',
    title: 'Emergency Dental Care',
    category: 'General & Preventive',
    shortDescription: 'Same-day urgent appointments for acute pain, broken teeth, or dental trauma.',
    iconName: 'Clock',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800',
    overview: 'Emergency care provides same-day attention for acute tooth pain, chipped teeth, or sudden dental accidents. It stops pain quickly and stabilizes damaged teeth before further problems occur. You receive prompt, comforting care when you need it most.',
    benefits: [
      'Priority same-day emergency appointment slot',
      'Immediate pain relief and infection containment',
      'Trauma stabilization for knocked-out or broken teeth',
      'Direct WhatsApp helpline (091 089 2915)'
    ],
    process: [
      'Immediate triage via phone or WhatsApp',
      'Urgent diagnostic radiograph',
      'Painless emergency intervention to stop pain',
      'Stabilization and secondary treatment plan'
    ],
    recovery: 'Immediate relief from severe acute discomfort.',
    duration: 'Immediate priority scheduling',
    suitableFor: 'Anyone with acute severe pain, swollen gums, or dental trauma'
  }
];

