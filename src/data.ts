import { Service, Product, BlogPost, Review } from "./types";

export const SERVICES: Service[] = [
  {
    id: "braids-twists",
    name: "Knotless & Stitch Braids",
    slug: "knotless-stitch-braids",
    category: "Braids & Twists",
    price: 1200,
    duration: "3–5 hours",
    description: "Our signature pain-free braids. Using a knotless feed-in method, we start with your natural hair and gradually integrate extensions. This minimizes tension at the roots, protects your delicate hairline, and offers maximum styling flexibility from day one. Perfect for a clean, professional, and long-lasting protective style.",
    beforeAfterImage: "/src/assets/images/vuyo_braids_trio_1783146642521.jpg",
    aftercareTips: [
      "Wear a satin or silk scarf/bonnet every single night to lock in moisture and prevent frizz.",
      "Apply a lightweight natural oil to your scalp once or twice a week to maintain hydration.",
      "Avoid pulling your braids into tight ponytails during the first week to safeguard your hairline.",
      "Cleanse your scalp gently with a misting spray or witch hazel if necessary."
    ]
  },
  {
    id: "marley-twists",
    name: "Marley Twists",
    slug: "marley-twists",
    category: "Braids & Twists",
    price: 1400,
    duration: "4–5 hours",
    description: "Fluffy, natural-looking twists styled with premium Marley hair extensions. We customize the density to replicate authentic afro textures, creating a full-bodied, organic crown with low manipulation and minimal weight. Perfect for a highly textured, regal look.",
    beforeAfterImage: "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?auto=format&fit=crop&q=80&w=600",
    aftercareTips: [
      "Keep your roots moisturized with our Scalp Botanical Hydration Mist.",
      "Gently separate your twists in the morning to restore volume without causing friction.",
      "Sleep in a satin bonnet to protect the ends from unraveling."
    ]
  },
  {
    id: "passion-twists",
    name: "Passion Twists",
    slug: "passion-twists",
    category: "Braids & Twists",
    price: 1500,
    duration: "3–4 hours",
    description: "Beautifully defined, silky, and bouncy twists styled using a premium water-wave synthetic extension. Passion Twists offer a romantic, bohemian vibe with lots of movement. Our pain-free technique ensures your natural hair stays protected underneath the curly strands.",
    beforeAfterImage: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=600",
    aftercareTips: [
      "Apply a light shine serum or natural oil to the twists to preserve curl definition.",
      "Avoid heavy creams that cause build-up inside the twists.",
      "Protect your hair nightly with a satin bonnet."
    ]
  },
  {
    id: "crochet-hair",
    name: "Crochet Hair",
    slug: "crochet-hair",
    category: "Alternative Styling",
    price: 1100,
    duration: "2–3 hours",
    description: "A fast, low-tension installation method. We braid your natural hair into a comfortable flat cornrow pattern, then use a latch hook to install pre-looped braids, twists, or voluminous afro curls. Ideal for clients looking for a quick, versatile style with near-zero tension.",
    beforeAfterImage: "https://images.unsplash.com/photo-1601412436009-d964bd02edbc?auto=format&fit=crop&q=80&w=600",
    aftercareTips: [
      "Massage natural oil onto the exposed scalp parts to stay hydrated.",
      "Do not pull or tug on the crochet knots.",
      "Protect your hair overnight using a silk bonnet."
    ]
  },
  {
    id: "faux-locs",
    name: "Classic Faux Locs",
    slug: "faux-locs",
    category: "Locs",
    price: 1700,
    duration: "5–7 hours",
    description: "Achieve a sleek, uniform dreadlock aesthetic without the permanent commitment. We braid your natural hair and meticulously wrap it with premium yarn or synthetic hair, creating a shiny, solid, and protective shield around your strands. 100% pain-free and lightweight.",
    beforeAfterImage: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=600",
    aftercareTips: [
      "Moisturize your scalp daily with our botanical mist.",
      "Dry your locs completely if they get wet to prevent any internal moisture retention.",
      "Support the weight of your locs when sleeping by gathering them loosely in a satin cap."
    ]
  },
  {
    id: "distressed-locs",
    name: "Distressed Bohemian Locs",
    slug: "distressed-locs",
    category: "Locs",
    price: 1800,
    duration: "4–6 hours",
    description: "Our highly sought-after distressed locs feature a rustic, lived-in, and textured look. We wrap each strand using a specialized technique that incorporates wavy extensions, resulting in highly organic, textured bumps and curls along the loc. A beautiful, artistic crown tailored to Sandton's trendsetters.",
    beforeAfterImage: "/src/assets/images/vuyo_locs_updo_1783146665652.jpg",
    aftercareTips: [
      "Embrace the frizz—distressed locs look better and more organic over time!",
      "Spray your scalp weekly with water and key oils.",
      "Tie your locs up in a silk scarf to preserve the roots."
    ]
  },
  {
    id: "natural-haircare",
    name: "Natural Hair Care & Therapy",
    slug: "natural-haircare",
    category: "Hair Therapy",
    price: 650,
    duration: "1.5–2 hours",
    description: "A nourishing therapy session designed to revitalize and nurture natural afro-textured hair. Includes a gentle sulfate-free wash, a deep steam conditioning treatment customized for your hair's moisture-protein balance, and a careful, heat-protected blow-dry or flat twist styling. Edge-care is fully emphasized.",
    beforeAfterImage: "/src/assets/images/vuyo_afro_puff_1783146653316.jpg",
    aftercareTips: [
      "Keep hair sectioned during washes to prevent shrinkage knots.",
      "Deep condition every two weeks to support elasticity.",
      "Apply the Vuyo Crown Elixir to damp hair to seal in hydration."
    ]
  },
  {
    id: "afro-bubbles",
    name: "Afro Bubble Braids",
    slug: "afro-bubble-braids",
    category: "Alternative Styling",
    price: 1350,
    duration: "3–4 hours",
    description: "Our viral signature 'Afro Bubbles' style as seen on our platforms. Hair is meticulously parted into neat geometric rows and banded into soft, voluminous bubble-like puff sections cascading down, creating a majestic, playful, and protective crown. Completely low-tension and lightweight.",
    beforeAfterImage: "/src/assets/images/vuyo_afro_bubbles_1783146676353.jpg",
    aftercareTips: [
      "Lightly mist the hair bubbles with our botanical spray to maintain soft texture.",
      "Wrap with a satin scarf around the roots to keep your parts neat and sharp.",
      "Avoid pulling or stretching the bubble bands to keep the style secure."
    ]
  }
];

export const PRODUCTS: Product[] = [
  {
    id: "crown-elixir",
    name: "Crown Elixir Scalp Oil",
    slug: "crown-elixir",
    category: "haircare",
    price: 320,
    image: "https://images.unsplash.com/photo-1601049676099-e7ed07d825b0?auto=format&fit=crop&q=80&w=400",
    description: "An organic, hand-poured blend of cold-pressed oils including Jojoba, Castor, Rosemary, and Tea Tree oil. Developed by Nomvuyo Morgan specifically to soothe itchy scalps, nourish hair follicles under protective styles, and support thick, healthy edge growth. Rich in vitamins and free from synthetic silicones.",
    ingredients: "Cold-Pressed Jojoba Oil, Jamaican Black Castor Oil, Sweet Almond Oil, Rosemary Essential Oil, Tea Tree Oil, Vitamin E.",
    howToUse: "Apply 3-5 drops directly to the scalp or edge-line 2-3 times per week. Massage gently in circular motions for 2 minutes to boost blood circulation.",
    reviews: [
      { author: "Zanele M.", rating: 5, comment: "This is a miracle in a bottle! It completely cleared my dry winter scalp itch while I had my bohemian locs.", date: "2026-06-15" },
      { author: "Lerato K.", rating: 5, comment: "I've been using this on my edges and I can already see a massive difference. Highly recommend!", date: "2026-06-28" }
    ]
  },
  {
    id: "botanical-mist",
    name: "Scalp Hydration & Botanical Mist",
    slug: "botanical-mist",
    category: "haircare",
    price: 240,
    image: "https://images.unsplash.com/photo-1608248597481-496100c80836?auto=format&fit=crop&q=80&w=400",
    description: "An ultra-fine hydrating spray loaded with Aloe Vera juice, Rosewater, and Pro-Vitamin B5. Specially formulated to easily penetrate braids and twists, delivering instant hydration directly to your hair shaft without causing product buildup.",
    ingredients: "Organic Aloe Barbadensis Leaf Juice, Rosa Damascena (Rose) Flower Water, Glycerin, Panthenol (Pro-Vitamin B5), Phenoxyethanol, Essential Oils of Lavender and Mint.",
    howToUse: "Shake well. Mist generously over your scalp and braids/twists daily or whenever your hair feels dry.",
    reviews: [
      { author: "Sibongile N.", rating: 5, comment: "The smell is incredible and so refreshing. Keeps my braids looking fresh for weeks.", date: "2026-05-20" }
    ]
  },
  {
    id: "satin-bonnet",
    name: "Luxe Satin Night Bonnet - Sandton Gold",
    slug: "satin-bonnet",
    category: "haircare",
    price: 180,
    image: "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&q=80&w=400",
    description: "A premium, double-lined satin bonnet designed to protect your curls and braids from friction, moisture-loss, and frizz while you sleep. Designed with a wide, soft elastic band that stays secure all night without putting pressure on your edges.",
    ingredients: "100% High-Grade Satin Silk (Double Lined), soft stretchable elastic.",
    howToUse: "Gather your braids or twists loosely on top of your head and cover completely with the bonnet before going to sleep.",
    reviews: [
      { author: "Mpho S.", rating: 4, comment: "Stays on the whole night and doesn't leave marks on my forehead. Love the gold color!", date: "2026-06-02" }
    ]
  },
  {
    id: "nomvuyo-wig",
    name: "The Nomvuyo Signature Afro Curly Wig",
    slug: "nomvuyo-wig",
    category: "wigs",
    price: 2200,
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&q=80&w=400",
    description: "Inspired by our founder Nomvuyo Morgan's own natural crown, this premium synthetic wig replicates 4C afro curls with stunning realism. Features a breathable, adjustable cap, pre-plucked parting, and high-heat resistance for quick customization. Perfect for low-maintenance style switch-ups.",
    reviews: [
      { author: "Thando D.", rating: 5, comment: "It looks so incredibly natural. Everyone thinks I got a blowout! Perfect texture match.", date: "2026-06-10" }
    ]
  },
  {
    id: "twist-wig",
    name: "Wendywood Bouncy Passion Twist Wig",
    slug: "twist-wig",
    category: "wigs",
    price: 2400,
    image: "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?auto=format&fit=crop&q=80&w=400",
    description: "Skip the salon chair entirely with this pre-styled, lightweight passion twist wig. Hand-twisted using premium water-wave fibers on an ultra-thin mesh cap, offering a seamless, natural scalp appearance with beautiful bouncy movement.",
    reviews: [
      { author: "Nomsa T.", rating: 5, comment: "The twists are so beautifully uniform. It's so light and easy to put on.", date: "2026-04-18" }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "myth-tight-braids",
    title: "Debunking the Myth: Why Tight, Painful Braids Don't Last Longer",
    slug: "myth-tight-braids",
    category: "Myths",
    date: "2026-06-25",
    readTime: "4 min read",
    excerpt: "At BraidsByVuyo, we hear clients say, 'it has to hurt to last.' We're here to explain why this dangerous myth ruins hair follicles and why pain-free braiding is the only healthy path.",
    image: "/src/assets/images/vuyo_braids_trio_1783146642521.jpg",
    content: `
At BraidsByVuyo, we hear this sentence almost daily: "Vuyo, please pull it tight so it lasts." Many clients have been conditioned to believe that a painful scalp is a badge of honor, and that tight braiding secures the style's longevity.

Let's state this clearly and scientifically: **This is a dangerous myth.**

### The Danger of Tension
When a braider pulls tightly at the hair shaft, they are exerting massive tension on the hair follicle underneath. Afro-textured hair is naturally curly, meaning the follicle itself is curved and delicate. Overly tight braiding damages the follicle bulb, which can lead to:
1. **Traction Alopecia**: Gradual hair loss caused by constant pulling force, particularly visible around the hairline and temples.
2. **Folliculitis**: Inflammation of the hair follicles, appearing as small, painful white bumps around the parting lines.
3. **Permanent Thinning**: If the tension persists, the hair follicle becomes scarred and stops producing hair altogether.

### Longevity is About Technique, Not Pain
Longevity is determined by the precision of the parts and the clean feed-in of extensions, not the tension. Our knotless technique starts with your natural hair first and gradually feeds in extensions. This distributes the weight evenly, giving you a style that is:
- **Pain-free from day one**: You can put your hair in a bun immediately.
- **Durable**: As your hair grows out, the knotless braid moves gracefully with your new growth, rather than pulling the root.

### Our Philosophy
BraidsByVuyo was founded on the belief that beauty should never hurt. Nurture your hair, protect your crown, and embrace tension-free styling. Next time a braider pulls too hard, speak up—your follicles will thank you!
`
  },
  {
    id: "moisture-retention-4c",
    title: "Moisture Retention for 4C Hair: The Ultimate Summer Guide",
    slug: "moisture-retention-4c",
    category: "Haircare Tips",
    date: "2026-06-05",
    readTime: "5 min read",
    excerpt: "Nurturing 4C hair through the dry, warm South African weather requires strategic moisture. Discover Vuyo's favorite hydration layering methods for protective styling.",
    image: "/src/assets/images/vuyo_afro_puff_1783146653316.jpg",
    content: `
Sandton summers are beautiful, but the combination of sun exposure, dry wind, and air conditioning can drain moisture from your 4C hair. Because of the tight, zig-zag pattern of 4C coils, the scalp’s natural sebum has a difficult time traveling down the hair shaft, leaving the ends vulnerable to dryness and breakage.

Here is the step-by-step hydration routine we recommend to keep your hair thriving.

### 1. Hydrate Before You Style
The foundation of a great protective style is clean, hydrated natural hair. We advise against braiding dry or brittle hair. 
- Always start with a thorough deep steam conditioning treatment (like our **Natural Hair Care & Therapy** service).
- The steam expands the cuticle, allowing deep moisture to penetrate the cortex.

### 2. The Liquid-Oil-Cream (L.O.C.) Method
After washing, use the L.O.C. method to lock in hydration:
- **Liquid (L)**: Spray water or a water-based leave-in conditioner.
- **Oil (O)**: Apply a lightweight organic oil (like our hand-poured **Crown Elixir Scalp Oil**) to seal the moisture.
- **Cream (C)**: Apply a rich, water-soluble styling butter or cream to smooth the cuticles.

### 3. Maintaining Hydration Under Braids
Many clients believe that once hair is braided, they don't need to do anything. This is a mistake! Braided hair still needs moisture.
- Lightly mist your scalp and braids daily with our **Scalp Hydration & Botanical Mist**.
- Focus on the roots and the length of your natural hair tucked inside the braids.
- Always wear a double-lined satin bonnet at night to prevent cotton pillowcases from drinking up your hair's natural oils.
`
  },
  {
    id: "vuyo-story-architecture",
    title: "Nomvuyo Morgan on 'The Architecture of Hair Design'",
    slug: "vuyo-story-architecture",
    category: "Press",
    date: "2026-05-12",
    readTime: "3 min read",
    excerpt: "How an Architecture graduate in Wendywood merged draft design principles with ancient African hair braiding patterns to create Sandton's premium studio.",
    image: "/src/assets/images/vuyo_locs_updo_1783146665652.jpg",
    content: `
Nomvuyo Morgan, founder of BraidsByVuyo, is not your typical salon owner. After graduating with an honors degree in Architecture, Vuyo realized that the geometric structures, symmetries, and structural integrity she studied in buildings applied perfectly to the ancient art of hair braiding.

"People think architecture and hair design are completely different worlds, but they are deeply connected," Vuyo explains. "Both are about structural balance, weight distribution, and organic symmetry."

### Sectioning as Blueprints
At BraidsByVuyo, every hair appointment begins with a visual assessment. Just as an architect drafts a blueprint to distribute a building's load, Vuyo designs custom parting configurations that distribute the weight of braids evenly across the client's scalp.
- Geometric parting (like our clean stitch configurations) is planned to complement the natural curvature of the client's head.
- This ensures that when extensions are added, no single section bears too much weight, maintaining total scalp comfort.

### Training Under the Best
To refine her self-taught skills, Vuyo traveled to Los Angeles to study under Ash Nicole, the CEO of Wrap Culture. There, she perfected advanced pain-free tensioning, which she has since shared with her stylists in Wendywood, Sandton.

Today, her unique combination of structural precision and hair care education has earned her features in GQ South Africa and Native Magazine. "We aren't just braiding hair," says Vuyo. "We are designing structural protective art that lets your natural crown flourish."
`
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Lerato Molefe",
    rating: 5,
    comment: "Absolutely the best braids in Sandton! For years, I dreaded braiding because of the excruciating pain. Vuyo's team is so gentle, I felt absolutely zero pain. I could put my braids in a high bun immediately after leaving. Outstanding!",
    serviceName: "Knotless & Stitch Braids",
    date: "2026-06-20"
  },
  {
    id: "rev-2",
    name: "Zama Ndlovu",
    rating: 5,
    comment: "I got the Distressed Bohemian Locs and I am obsessed. The texture is beautiful and organic, and they look incredibly natural. Vuyo herself gave me incredible hair care advice. A complete 5-star experience.",
    serviceName: "Distressed Bohemian Locs",
    date: "2026-06-15"
  },
  {
    id: "rev-3",
    name: "Kgomotso Phiri",
    rating: 5,
    comment: "The Natural Hair Care Therapy was exactly what my 4C hair needed after taking down my twists. The deep steam treatment made my hair so soft, and the team blow-dried it with zero pain. The Crown Elixir is magic!",
    serviceName: "Natural Hair Care & Therapy",
    date: "2026-05-28"
  },
  {
    id: "rev-4",
    name: "Bontle Mokone",
    rating: 5,
    comment: "Tried the Marley Twists and they are incredibly lightweight and full of natural volume. This salon is a peaceful sanctuary. Love the warm neutrals and gold aesthetic. Highly professional staff.",
    serviceName: "Marley Twists",
    date: "2026-06-02"
  }
];
