export type CategoryId = 'rapid' | 'heavy' | 'thread' | 'plastic' | 'magnetic' | 'other'

export interface Category {
  id: CategoryId
  name: string
  shortName: string
  description: string
}

export interface SpecTable {
  headers: string[]
  rows: string[][]
}

export interface Product {
  slug: string
  code: string
  name: string
  category: CategoryId
  image: string
  summary: string
  description: string
  features: string[]
  table: SpecTable
  note?: string
}

export const categories: Category[] = [
  { id: 'rapid', name: 'Rapid Lifting System', shortName: 'Rapid lifting', description: 'Spherical head anchors, KK lifting clutches and matched recess formers for efficient precast handling.' },
  { id: 'heavy', name: 'Heavy Lifting System', shortName: 'Heavy lifting', description: 'Ring clutches, plate anchors and erection hardware for demanding precast lifting operations.' },
  { id: 'thread', name: 'Thread System', shortName: 'Thread system', description: 'Adjustable swivel lifting devices for threaded inserts and angled lifting requirements.' },
  { id: 'plastic', name: 'Plastic Accessories', shortName: 'Plastic accessories', description: 'Practical mould-fixing, thread-protection, identification and site-safety accessories.' },
  { id: 'magnetic', name: 'Magnetic Accessories', shortName: 'Magnetic accessories', description: 'Reusable magnetic fixing products for steel moulds, formwork and chamfered concrete edges.' },
  { id: 'other', name: 'Other Accessories', shortName: 'Other accessories', description: 'Cast-in lifting loops, loop boxes and steel chamfers for complete precast production support.' },
]

const image = (slug: string) => `/images/products/${slug}.webp`

export const products: Product[] = [
  {
    slug: 'lifting-clutch', code: '1-1', name: 'Lifting Clutch', category: 'rapid', image: image('lifting-clutch'),
    summary: 'Proof-tested KK lifting clutch for spherical head anchors, from 1–1.3T to 12–20T.',
    description: 'A high-grade steel lifting clutch designed for fast connection to compatible KK and spherical head anchors through a matched recess former. Each clutch is marked for traceability and proof tensile tested twice before delivery.',
    features: ['High-grade steel construction', 'Controlled weld quality and surface finish', 'Unique serial number for traceability', 'Proof tensile tested twice before delivery'],
    table: { headers: ['Ref. No.', 'Size', 'H', 'C', 'h', 'B', 'm'], rows: [['38013','1–1.3','185','12','11','22','7'],['38025','1.5–2.5','229','14','16','28','9.5'],['38050','3–5','285','16','22','38.5','11'],['38100','6–10','401','25','30','48.5','14'],['38200','12–20','515','30','41','72','21']] }, note: 'All dimensions in mm. Use only with matched anchors and recess formers.'
  },
  {
    slug: 'combination-lifting-clutch', code: '1-2', name: 'Combination Lifting Clutch', category: 'rapid', image: image('combination-lifting-clutch'),
    summary: 'Lifting clutch combined with a wire rope sling for rapid precast handling.',
    description: 'An integrated lifting clutch and wire rope sling assembly for use with compatible recess formers and KK anchors. Serial marking supports manufacturing and in-use traceability.',
    features: ['Integrated wire rope sling', 'Fast anchor connection', 'High-grade steel clutch', 'Unique serial number', 'Proof tensile tested twice'],
    table: { headers: ['Ref. No.', 'Size', 'SWL (kg)'], rows: [['39013','1–1.3T','1000–1300'],['39025','1.5–2.5T','1500–2500'],['39050','3–5T','3000–5000'],['39100','6–10T','6000–10000']] }
  },
  {
    slug: 'recess-former-round', code: '1-3', name: 'Recess Former Round & Fixing Screw', category: 'rapid', image: image('recess-former-round'),
    summary: 'Reusable natural-rubber recess formers with matched mould-fixing screws.',
    description: 'A precisely matched former creates the recess required for clutch engagement around KK anchors. The fixing screw secures the former to the mould for repeatable positioning.',
    features: ['Tight match with KK anchors', 'Natural rubber construction', 'High and low temperature compatibility', 'Reusable, long-service-life design'],
    table: { headers: ['Former Ref.', 'Size', 'D', 'R', 'Screw Ref.', 'H', 'Thread D'], rows: [['37013','1.3T','60','30','36013','70','M8'],['37025','2.5T','74','37','36025','70','M12'],['37050','5T','94','47','36050','70','M12'],['37100','10T','118','59','36100','70','M12']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'spherical-head-anchor', code: '1-4', name: 'Spherical Head Anchor', category: 'rapid', image: image('spherical-head-anchor'),
    summary: 'Cast-in anchor with flange foot for load transfer and rapid clutch connection.',
    description: 'A cast-in lifting anchor for transporting and handling precast concrete elements. The flange foot transfers load into the concrete, while the spherical head enables fast connection with a compatible lifting clutch.',
    features: ['Load-transferring flange foot', 'Fast compatible clutch connection', 'Nine load groups up to 32T', 'Low-temperature material available on request'],
    table: { headers: ['Ref. No.', 'Size', 'd', 'd1', 'd2', 'l', 'SWL (kg)'], rows: [['300130','1.3T','10','18','25','*','1300'],['300250','2.5T','14','25','35','*','2500'],['300400','4T','18','36','45','*','4000'],['300500','5T','20','36','50','*','5000'],['300750','7.5T','24','46','60','*','7500'],['301000','10T','28','46','70','*','10000'],['301500','15T','34','69','85','*','15000'],['302000','20T','38','69','98','*','20000'],['303200','32T','50','88','135','*','32000']] }, note: '* Length l on request. All other dimensions in mm.'
  },
  {
    slug: 'double-head-anchor', code: '1-5', name: 'Double Head Anchor', category: 'rapid', image: image('double-head-anchor'),
    summary: 'Double-head cast-in anchor for lifting and transporting precast elements.',
    description: 'A spherical double-head anchor for precast lifting systems, designed for fast connection with a compatible lifting clutch.',
    features: ['Precast or buried in concrete', 'Fast lifting clutch connection', 'Low-temperature material available', 'Length manufactured on request'],
    table: { headers: ['Ref. No.', 'Size', 'D', 'D1', 'D2', 'L', 'SWL (kg)'], rows: [['310130','1.3T','10','18','25','*','500'],['310250','2.5T','14','25.3','34','*','1200'],['310500','5.0T','20','36','48.5','*','2000']] }, note: '* Length L on request. All other dimensions in mm.'
  },
  {
    slug: 'eye-anchor', code: '1-6', name: 'Eye Anchor', category: 'rapid', image: image('eye-anchor'),
    summary: 'Cast-in eye anchor for rapid clutch connection across nine load groups.',
    description: 'An eye-end cast-in anchor for lifting and transporting precast concrete elements with a compatible rapid lifting clutch.',
    features: ['Eye-end load connection', 'Fast compatible clutch engagement', 'Load groups from 1.3T to 32T', 'Low-temperature material available'],
    table: { headers: ['Ref. No.', 'Size', 'L', 'SWL (kg)'], rows: [['32013065','1.3T','65','1300'],['32025090','2.5T','90','2500'],['32025120','2.5T','120','2500'],['32050090','5.0T','90','5000'],['32050120','5.0T','120','5000'],['32100115','10.0T','115','10000'],['32100180','10.0T','180','10000'],['32200250','20.0T','250','20000'],['32320300','32.0T','320','32000']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'ring-clutch', code: '2-1', name: 'Ring Clutch', category: 'heavy', image: image('ring-clutch'),
    summary: 'Heavy lifting clutch with replaceable locking bolt, up to 10T.',
    description: 'A welded high-grade steel ring clutch for compatible heavy-lifting anchors. The locking bolt can be replaced after wear, supporting long-term maintainability.',
    features: ['High-grade steel', 'Replaceable locking bolt', 'Controlled welding quality', 'Unique serial number', 'Proof tensile tested twice'],
    table: { headers: ['Ref. No.', 'Size', 'B', 'H', 'S'], rows: [['48025','0.7–2.5T','95','264','27'],['48050','3–5T','117','333','37'],['48100','5.3–10T','148','412','50']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'combination-ring-clutch', code: '2-2', name: 'Combination Ring Clutch', category: 'heavy', image: image('combination-ring-clutch'),
    summary: 'Ring clutch and wire rope sling combination for heavy precast lifting.',
    description: 'A ring clutch combined with a wire rope sling for compatible heavy-lifting anchors, with replaceable locking bolt and full serial traceability.',
    features: ['Integrated wire rope sling', 'Replaceable locking bolt', 'High-grade welded steel', 'Unique serial number', 'Proof tensile tested twice'],
    table: { headers: ['Ref. No.', 'Size', 'SWL (kg)'], rows: [['49025','2.5T','700–2500'],['49050','5.0T','3000–5000'],['49100','10T','5300–10000']] }
  },
  {
    slug: 'two-hole-anchor', code: '2-3', name: 'Two Hole Anchor', category: 'heavy', image: image('two-hole-anchor'),
    summary: 'Plate anchor with two holes for reinforcement connection.',
    description: 'A cast-in plate anchor for lifting and transporting precast elements. Two punched holes allow project-specified reinforcement to be connected for load transfer.',
    features: ['Two reinforcement connection holes', 'Eight load and length combinations', 'Suitable for precast handling', 'Low-temperature material available'],
    table: { headers: ['Ref. No.', 'Size', 'a', 'c', 'L', 'SWL (kg)'], rows: [['40014090','1.4-9','30','6','90','1400'],['40020090','2.0-9','30','8','90','2000'],['40025090','2.5-9','30','10','90','2500'],['40030120','3.0-12','40','10','120','3000'],['40040120','4.0-12','40','12','120','4000'],['40050120','5.0-12','40','15','120','5000'],['40075160','7.5-16','60','16','160','7500'],['40100170','10.0-17','60','20','170','10000']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'erection-anchor', code: '2-4', name: 'Erection Anchor', category: 'heavy', image: image('erection-anchor'),
    summary: 'Crimped-foot plate anchor with reinforcement holes for erection lifts.',
    description: 'A heavy-system anchor for lifting and transporting precast elements. Punched holes accept reinforcement, while the crimped foot transfers load into the concrete.',
    features: ['Punched reinforcement holes', 'Crimped load-transfer foot', 'Six catalogue configurations', 'Low-temperature material available'],
    table: { headers: ['Ref. No.', 'Size', 'a', 's', 'c', 'L', 'SWL (kg)'], rows: [['42014200','1.4-20','55','45','6','200','1400'],['42025230','2.5-23','55','45','10','230','2500'],['42040270','4.0-27','70','70','12','270','4000'],['42050290','5.0-29','70','70','15','290','5000'],['42075320','7.5-32','95','90','15','320','7500'],['42100390','10.0-39','95','90','20','390','10000']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'spread-anchor', code: '2-5', name: 'Spread Anchor', category: 'heavy', image: image('spread-anchor'),
    summary: 'Heavy lifting anchor with crimped foot and reinforcement connection.',
    description: 'A cast-in spread anchor for lifting and transporting precast elements, with punched reinforcement holes and a crimped foot for load transfer.',
    features: ['Reinforcement connection holes', 'Crimped load-transfer foot', 'Ten catalogue configurations', 'Low-temperature material available'],
    table: { headers: ['Ref. No.', 'Size', 'a', 'c', 'L', 'SWL (kg)'], rows: [['41014160','1.4-16','30','6','160','1400'],['41025150','2.5-15','30','10','150','2500'],['41025200','2.5-20','30','10','200','2500'],['41050180','5.0-18','40','15','180','5000'],['41050240','5.0-24','40','15','240','5000'],['41075260','7.5-26','60','16','260','7500'],['41075300','7.5-30','60','16','300','7500'],['41100300','10.0-30','60','20','300','10000'],['41100370','10.0-37','60','20','370','10000'],['41140370','14.0-37','80','20','370','14000']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'recess-former', code: '2-6', name: 'Recess Former', category: 'heavy', image: image('recess-former'),
    summary: 'Reusable former matched to spread and erection anchors.',
    description: 'Forms the recess required for ring clutch engagement and is accurately matched to compatible spread and erection anchors for repeated use in precast moulds.',
    features: ['Matched ring clutch recess', 'Compatible with spread and erection anchors', 'Designed for repeated mould use'],
    table: { headers: ['Ref. No.', 'Size', 'B1', 'B2', 'R', 'H'], rows: [['47025','2.5T','106','43','40','45'],['47050','5T','134','55','56','59'],['47100','10T','188','78','80','81']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'holding-plate', code: '2-7', name: 'Holding Plate', category: 'heavy', image: image('holding-plate'),
    summary: 'H1 and H2 plates for securing heavy-system recess formers to moulds.',
    description: 'A steel holding plate that keeps the recess former firmly fixed to the mould, available in H1 and H2 configurations for anchors from 2.5T to 26T.',
    features: ['Secure recess-former fixing', 'H1 and H2 types', 'Matched sizes from 2.5T to 26T'],
    table: { headers: ['Type', 'Ref. No.', 'Size', 'a', 'd', 'H'], rows: [['H1','461025','2.5T','70','10','20'],['H1','461050','5T','85','10','25'],['H1','461100','10T','125','12','40'],['H1','461260','26T','175','16','60'],['H2','462025','2.5T','70','10','20'],['H2','462050','5T','85','10','25'],['H2','462100','10T','125','12','40'],['H2','462260','26T','175','16','60']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'swivel-lifting-eye', code: '3-1', name: 'Swivel Lifting Eye', category: 'thread', image: image('swivel-lifting-eye'),
    summary: 'Adjustable M12–M42 lifting eye for threaded precast connections.',
    description: 'A swivel lifting eye for suitable angled lifting operations. The lifting direction can be adjusted after screwing in; the plate must sit tightly against the concrete surface.',
    features: ['Adjustable lifting direction', 'Metric threads M12–M42', 'SWL from 500 to 8000 kg', 'Full seating against concrete required'],
    table: { headers: ['Ref. No.', 'Size', 'B', 'G', 'A', 'W', 'E', 'SWL (kg)'], rows: [['18312','M12','36','51','55','30','18','500'],['18316','M16','36','52','55','30','20','1200'],['18320','M20','49.5','68','70','35','30','2000'],['18324','M24','57','78','85','40','30','2500'],['18330','M30','66','96.5','85','40','35','4000'],['18336','M36','80','109','115','50','50','6300'],['18342','M42','80','109','115','50','50','8000']] }, note: 'All dimensions in mm. Catalogue states suitability for lifting angles greater than 45 degrees; follow the approved lifting design.'
  },
  {
    slug: 'swivel-lifting-screw', code: '3-2', name: 'Swivel Lifting Screw', category: 'thread', image: image('swivel-lifting-screw'),
    summary: 'Rd-thread swivel lifting screw with adjustable lifting orientation.',
    description: 'A threaded swivel lifting device for precast elements. After tightening until the plate touches the concrete surface, the lifting direction can be adjusted.',
    features: ['Rd12–Rd36 thread range', 'Adjustable lifting direction', 'SWL from 500 to 6300 kg', 'Full seating against concrete required'],
    table: { headers: ['Ref. No.', 'Size', 'øD', 'B', 'e', 'h', 'SWL (kg)'], rows: [['18212170','Rd12','65','60','16','141','500'],['18216215','Rd16','80','60','21','151','1200'],['18220240','Rd20','80','90','26','222','2000'],['18224272','Rd24','80','90','31','235','2500'],['18230320','Rd30','100','100','39','270','4000'],['18236380','Rd36','110','100','47','287','6300']] }, note: 'All dimensions in mm. Catalogue states suitability for lifting angles greater than 45 degrees; follow the approved lifting design.'
  },
  {
    slug: 'plastic-rebar-cap', code: '4-1', name: 'Plastic Rebar Cap', category: 'plastic', image: image('plastic-rebar-cap'),
    summary: 'High-visibility caps covering reinforcing bar ends from 8 to 32 mm.',
    description: 'A bright plastic cap for reinforcing bar ends, improving visibility of exposed reinforcement on precast production and construction sites.',
    features: ['Two sizes cover 8–32 mm rebar', 'Bright high-visibility colour', 'Quick push-fit application'],
    table: { headers: ['Ref. No.', 'Size'], rows: [['2720816','8–16 mm'],['2721632','16–32 mm']] }
  },
  {
    slug: 'plastic-nailing-plate', code: '4-2', name: 'Plastic Nailing Plate', category: 'plastic', image: image('plastic-nailing-plate'),
    summary: 'Colour-coded mould-fixing plates for threaded anchors and inserts.',
    description: 'A plastic fixing accessory used to secure anchors to the mould. Colour coding assists size recognition and nail holes indicate fixing positions.',
    features: ['Colour-coded size identification', 'Marked nail-hole positions', 'M12–M30 thread range'],
    table: { headers: ['Ref. No.', 'Size', 'h', 'H', 'D', 'Colour'], rows: [['27012220','M12','10','22','55','Orange'],['27014220','M14','10','22','55','White'],['27016260','M16','10','26','55','Red'],['27018260','M18','10','26','55','Pink'],['27020260','M20','10','26','55','Light Green'],['27024260','M24','10','26','55','Dark Grey'],['27030300','M30','10','30','70','Green']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'plastic-sealing-cap', code: '4-3', name: 'Plastic Sealing Cap', category: 'plastic', image: image('plastic-sealing-cap'),
    summary: 'Thread-protection caps for lifting sockets and inserts, M12–M36.',
    description: 'A sealing cap that protects internal threads in lifting sockets and inserts against concrete ingress during casting.',
    features: ['Protects internal threads', 'Helps prevent concrete ingress', 'M12–M36 size range'],
    table: { headers: ['Ref. No.', 'Size'], rows: [['273012','M12'],['273016','M16'],['273020','M20'],['273024','M24'],['273030','M30'],['273036','M36']] }
  },
  {
    slug: 'plastic-data-clip', code: '4-4', name: 'Plastic Data Clip', category: 'plastic', image: image('plastic-data-clip'),
    summary: 'Removable identification clip for marking precast concrete elements.',
    description: 'A quick-fit plastic clip for identification and marking of precast elements, designed for easy installation and removal.',
    features: ['Element identification and marking', 'Quick to fit and remove', 'M12–M52 thread sizes'],
    table: { headers: ['Ref. No.', 'Size'], rows: [['377012','M12'],['377012','M16'],['377012','M20'],['377012','M24'],['377012','M30'],['377012','M36'],['377012','M42'],['377012','M52']] }
  },
  {
    slug: 'magnetic-nailing-plate-a', code: '5-1', name: 'Magnetic Nailing Plate — Type A', category: 'magnetic', image: image('magnetic-nailing-plate-a'),
    summary: 'Reusable magnetic fixing plate for M12–M36 sockets and inserts.',
    description: 'Type A magnetic nailing plates locate lifting sockets and inserts on steel moulds with strong holding force and easy positioning and removal.',
    features: ['Strong magnetic holding force', 'Reusable and repositionable', 'M12–M36 thread sizes'],
    table: { headers: ['Ref. No.', 'Size', 'D1', 'h'], rows: [['30012055','M12','55','10'],['30016055','M16','55','10'],['30020055','M20','55','10'],['30024055','M24','55','10'],['30030070','M30','70','10'],['30036070','M36','70','10']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'magnetic-nailing-plate-b', code: '5-2', name: 'Magnetic Nailing Plate — Type B', category: 'magnetic', image: image('magnetic-nailing-plate-b'),
    summary: 'Extended-range magnetic fixing plate for M12–M52 inserts.',
    description: 'Type B magnetic nailing plates provide reusable positioning and fixing of lifting sockets and inserts on steel moulds across an extended size range.',
    features: ['Strong magnetic holding force', 'Easy positioning and removal', 'M12–M52 thread sizes'],
    table: { headers: ['Ref. No.', 'Size', 'D1', 'h'], rows: [['30512060','M12','60','10'],['30516060','M16','60','10'],['30520060','M20','60','10'],['30524080','M24','80','10'],['30530080','M30','80','10'],['30536110','M36','110','10'],['30542110','M42','110','10'],['30552110','M52','110','10']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'magnetic-box', code: '5-3', name: 'Magnetic Box', category: 'magnetic', image: image('magnetic-box'),
    summary: 'High-adhesion formwork magnet with 900–3100 kg holding force.',
    description: 'A robust steel-housed magnetic box for formwork and mould fixing, designed for repeatable positioning in precast production.',
    features: ['Adhesion from 900 to 3100 kg', 'Robust steel housing', 'Reusable formwork fixing'],
    table: { headers: ['Ref. No.', 'Adhesion (kg)', 'L', 'W', 'H'], rows: [['30409001','900','280','70','60'],['30416001','1600','270','120','60'],['30421001','2100','320','120','60'],['30425001','2500','320','120','60'],['30431001','3100','320','160','60']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'magnetic-steel-chamfer', code: '5-4', name: 'Magnetic Steel Chamfer', category: 'magnetic', image: image('magnetic-steel-chamfer'),
    summary: 'Integrated-magnet chamfer profiles for clean precast concrete edges.',
    description: 'A magnetic steel chamfer for forming consistent chamfered edges on precast concrete elements. Integrated magnets secure the profile to the mould.',
    features: ['Integrated magnetic fixing', 'Consistent chamfered edges', '15 × 15, 20 × 20 and 25 × 25 mm'],
    table: { headers: ['Ref. No.', 'Size', 'A'], rows: [['306015','15 × 15','15'],['306020','20 × 20','20'],['306025','25 × 25','25']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'cast-in-loop', code: '6-1', name: 'Cast-in Loop', category: 'other', image: image('cast-in-loop'),
    summary: 'Identification-tagged wire rope lifting loops from 0.8T to 10T.',
    description: 'A cast-in wire rope loop for lifting precast concrete elements, with an identification tag to support traceability.',
    features: ['Ten load groups from 0.8T to 10T', 'Identification tag for traceability', 'Cast-in wire rope construction'],
    table: { headers: ['Ref. No.', 'Size', 'h', 'h1', 'h2', 'w', 'ds', 'SWL (kg)'], rows: [['700008210','0.8T','210','140','70','66','6','800'],['700012225','1.2T','225','140','85','73','7','1200'],['700016235','1.6T','235','140','95','80','8','1600'],['700020280','2.0T','280','180','100','90','9','2000'],['700025315','2.5T','315','205','110','100','10','2500'],['700040340','4.0T','340','220','120','116','12','4000'],['700052360','5.2T','360','240','120','123','14','5200'],['700063390','6.3T','390','250','140','133','16','6300'],['700080460','8.0T','460','270','190','180','18','8000'],['700100520','10.0T','520','300','220','200','20','10000']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'casting-loop-box', code: '6-2', name: 'Casting Loop Box', category: 'other', image: image('casting-loop-box'),
    summary: 'Mould box that holds casting loops in position during concreting.',
    description: 'A mould-fixing box for holding casting loops in the correct position during concreting, available in four sizes.',
    features: ['Maintains loop position during casting', 'Four sizes', 'Simple mould integration'],
    table: { headers: ['Ref. No.', 'Size', 'L', 'A', 'B'], rows: [['56060','60','160','50','22'],['56080','80','160','50','22'],['56100','100','160','50','22'],['56120','120','160','50','22']] }, note: 'All dimensions in mm.'
  },
  {
    slug: 'steel-chamfer', code: '6-3', name: 'Steel Chamfer', category: 'other', image: image('steel-chamfer'),
    summary: 'Steel edge profiles from 10 to 30 mm, with length made on request.',
    description: 'A durable steel chamfer for forming consistent chamfered edges on precast concrete elements, supplied in project-required lengths.',
    features: ['Five sizes from 10 to 30 mm', 'Length on request', 'Reusable steel profile'],
    table: { headers: ['Ref. No.', 'Size', 'A', 'L'], rows: [['57010','10','10','On request'],['57015','15','15','On request'],['57020','20','20','On request'],['57025','25','25','On request'],['57030','30','30','On request']] }, note: 'Dimensions in mm.'
  },
]

export const getProduct = (slug?: string) => products.find((product) => product.slug === slug)
export const getCategory = (id: CategoryId) => categories.find((category) => category.id === id)!
