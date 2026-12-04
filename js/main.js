(function(){
  var header=document.querySelector('.site-header');
  var progres=header?header.querySelector('.progres'):null;
  var glow=document.querySelector('.hero-glow');
  var glowMax=glow && glow.parentElement ? glow.parentElement.offsetHeight : 0;
  var glowTick=false;
  function updateGlow(){
    glowTick=false;
    if(reduced) return;
    var y=window.scrollY;
    glow.style.transform='translateY(' + Math.min(y*0.06,10).toFixed(1) + 'px)';
  }
  function onScroll(){
    if(header) header.classList.toggle('scrolled', window.scrollY>8);
    if(progres){ var maks=document.documentElement.scrollHeight-window.innerHeight; var r=maks>0?Math.min(window.scrollY/maks,1):0; progres.style.transform='scaleX('+r.toFixed(4)+')'; }
    if(glow && !glowTick && window.scrollY<=glowMax){ glowTick=true; requestAnimationFrame(updateGlow); }
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Bahasa: satu klik mengganti seluruh teks antarmuka (ID <-> EN)
  var EN = {"k001":"For: MSMEs, beginner creators, fast-selling accounts","k002":"For: Coaches, educators","k003":"For: Dropshippers, daily creators","k004":"For: MSMEs, e-commerce, food &amp; fashion","k005":"For: MSMEs, coaches, digital sellers","k006":"For: Edupreneurs, brand owners","k007":"For: New products, soft launching","k008":"For: Influencers, TikTok Sellers","k009":"For: Coaches, mentors, brand ambassadors","k010":"For: Educreators, mentors","k011":"For: Professionals, public speakers, business owners","k012":"For: Funnel experts, digital businesses","k013":"For: Premium products, online brands, influencers","k014":"For: Subscription clients, routine content, agencies","k015":"For: Coaches, mentors, public figures, speakers, online lecturers","k016":"For: New brands, launching campaigns, rebranding experts","k017":"For: High-ticket personal brands, influencers, elite coaches","k018":"For: Digital agencies, content management, large-scale dropship teams","k019":"Revisions 1x · Estimated 1 working day","k020":"Revisions 1x · Estimated 1 day","k021":"Revisions 2x · Estimated 2 days","k022":"Revisions 1x · Estimated 2 days","k023":"Revisions 2x · Estimated 2-3 days","k024":"Revisions None · Estimated 3 days","k025":"Revisions 2x · Estimated 4 days","k026":"Revisions 2x · Estimated 3-4 days","k027":"Revisions 2x · Estimated 5 days","k028":"Revisions Free revisions · Estimated 3-5 days","k029":"Revisions Free revisions · Estimated 7 days","k030":"Monthly subscription","k032":"Promo until 5 Jan 2027","k033":"First-month promo, until 5 Jan 2027","k034":"See details <span class=\"chev\" aria-hidden=\"true\">▾</span>","k035":"1 video, max 60 sec","k036":"basic cutting","k037":"automatic subtitles","k038":"light transitions","k039":"1 educational video from a 5-6 slide carousel","k040":"text motion","k041":"brand tone colors","k042":"music","k043":"3 short Reels/TikTok videos","k044":"music and effects matched to your niche","k045":"caption copywriting","k046":"1 product review/showcase video, max 90 sec","k047":"subtitles","k048":"sound effects","k049":"text animation","k050":"brand tone","k051":"2 testimonial videos","k052":"custom subtitles","k053":"light animation","k054":"trust effect","k055":"5 branding and educational videos, max 60 sec","k056":"custom animated text","k057":"professional captions","k058":"Shorts thumbnail when needed","k059":"2 launch videos","k060":"1 IG thumbnail","k061":"1 launch story design","k062":"launching caption and CTA","k063":"10 short videos, 1-30 sec","k064":"fast editing","k065":"auto subtitles","k066":"5 JHours Editing","k067":"5 educational Reels videos","k068":"brand intro/outro","k069":"consistent fonts and colors","k070":"5 technical educational videos","k071":"accurate subtitles","k072":"educational captions","k073":"IG and YouTube Shorts formats","k074":"8 educational brand positioning videos","k075":"professional tone","k076":"narrative copywriting","k077":"4 funnel ad videos (Hook, Problem, Solution, CTA)","k078":"Meta Ads/YouTube formats","k079":"ad music and subtitles","k080":"12 brand and promotional videos","k081":"cinematic intro/outro","k082":"light cinematic effects","k083":"consistent color presets","k084":"20 videos per month","k085":"4x revisions + content templates","k086":"1x strategy Zoom per month","k087":"free revisions","k088":"15 educational and opinion contents","k089":"storytelling narration","k090":"consistent branding","k091":"2x revisions every week","k092":"1x content idea session via Zoom","k093":"8 brand videos/intros/brand story narrations","k094":"launching/event/showcase updates","k095":"1x brand direction session","k096":"trailer design and brand tone visuals","k097":"3x major revisions/month","k098":"12 narrative/opinion/educational videos","k099":"5 storytelling captions","k100":"1x monthly branding session","k101":"bonus 5 carousel/swipe video templates","k102":"60+ edited videos","k103":"cloud folder structure per client","k104":"24-hour revision priority","k105":"dedicated 2RC editing team","k106":"optional captions + thumbnails for 10 videos/month","k107":"<b>Revisions:</b> 1x · <b>Estimate:</b> 1 working day","k108":"<b>Revisions:</b> 1x · <b>Estimate:</b> 1 day","k109":"<b>Revisions:</b> 2x · <b>Estimate:</b> 2 days","k110":"<b>Revisions:</b> 1x · <b>Estimate:</b> 2 days","k111":"<b>Revisions:</b> 2x · <b>Estimate:</b> 2-3 days","k112":"<b>Revisions:</b> None · <b>Estimate:</b> 3 days","k113":"<b>Revisions:</b> 2x · <b>Estimate:</b> 4 days","k114":"<b>Revisions:</b> 2x · <b>Estimate:</b> 3-4 days","k115":"<b>Revisions:</b> 2x · <b>Estimate:</b> 5 days","k116":"<b>Revisions:</b> Free revisions · <b>Estimate:</b> 3-5 days","k117":"<b>Revisions:</b> Free revisions · <b>Estimate:</b> 7 days","k118":"Order one like this","k119":"<b>denyasapaya</b> · Shorts Cinematic buyer on Shopee","k120":"<b>lissuaibatulaslamiyah</b> · Shorts Cinematic buyer on Shopee","k121":"<b>muttaqinkh.ali</b> · Shorts Cinematic buyer on Shopee","k122":"<b>dwinovitasari850</b> · Opening Intro buyer on Shopee","k123":"<b>a*****z</b> · Opening Intro buyer on Shopee","k124":"<b>retnomulti99</b> · Convert File buyer on Shopee","k125":"<b>mj6v4bvdhq</b> · Convert File buyer on Shopee","k126":"<b>b*****u</b> · Shorts Cinematic buyer on Shopee","k127":"<b>kirananirmala22</b> · Shorts Cinematic buyer on Shopee","k128":"<b>sendy_pradana</b> · Shorts Cinematic buyer on Shopee","k129":"<b>d*****o</b> · Shorts Cinematic buyer on Shopee","k130":"<b>r*****a</b> · Shorts Cinematic buyer on Shopee","k131":"<b>diwah_</b> · Shorts Cinematic buyer on Shopee","k132":"<b>puthjosh8</b> · Shorts Cinematic buyer on Shopee","k133":"<b>dwiwidyas</b> · Shorts Cinematic buyer on Shopee","k134":"<b>Shorts Cinematic</b> · 37 ratings · average 4,84 out of 5","k135":"View on Shopee","k136":"<b>Convert File</b> · 18 ratings · average 4,44 out of 5","k137":"<b>Opening Intro</b> · 8 ratings · average 4,88 out of 5","k138":"2RC Digital Creative","k139":"Service Opener","k140":"&mdash; 01 &middot; Services","k141":"&mdash; 02 &middot; Portfolio","k142":"&mdash; 03 &middot; Proof in Numbers","k143":"&mdash; 04 &middot; Prices","k144":"&mdash; 05 &middot; Testimonials","k145":"&mdash; 06 &middot; How to Order","k146":"&mdash; 07 &middot; FAQ","k147":"From Messy Materials to <span class=\"accent\">Ready to Use</span>","k148":"Three Groups of <span class=\"accent\">Services</span>","k149":"Real <span class=\"accent\">Work</span> by 2RC","k150":"Real Numbers from the <span class=\"accent\">Whole Store</span>","k151":"Video Package <span class=\"accent\">Prices</span>","k152":"What <span class=\"accent\">Buyers</span> Say","k153":"Three <span class=\"accent\">Simple</span> Steps","k154":"Have materials that need tidying up?","k155":"Questions That <span class=\"accent\">Often Come In</span>","k156":"Sold 365 · Rating 4,84 from 37 reviews","k157":"Sold 35 · Rating 4,88 from 8 reviews, the highest rating among our video products","k158":"Price Rp89.000 on Shopee","k159":"From Rp125.000 on Shopee · 0 sold, stated as it is","k160":"Available on Shopee","k161":"Sold 848 · Rating 4,44 from 18 reviews","k162":"Part of the Convert File service on Shopee","k163":"From Rp19.000 per photo on Shopee","k164":"Result: you know the service, sample work, and its sales numbers.","k165":"Result: your needs are clear and agreed before work begins.","k166":"Result: a tidy final file or video, ready for you to use.","k167":"Video materials keep piling up and there is no time to edit them one by one.","k168":"A locked PDF, and a scan that cannot be edited while the deadline is close.","k169":"Busy product photo backgrounds make your storefront look untidy.","k170":"<b>Video Editing.</b> Send your raw materials and receive a tidy video, ready to upload. <a href=\"#layanan\">See video services</a>","k171":"<b>Document Conversion and Tidying.</b> Files are turned into editable documents with tidied structure. <a href=\"#layanan\">See document services</a>","k172":"<b>Product Photo Background Removal.</b> Backgrounds are cleaned so your product stands out. <a href=\"#layanan\">See design services</a>","k173":"Products sold in the Shopee store","k174":"Overall store rating","k175":"Ratings from buyers","k176":"Products sold across the whole store","k177":"Overall store rating out of 5","k178":"Whole-store data of the 2RC Digital Agency Shopee store as of 30 November 2026. <a class=\"text-link\" href=\"https://shopee.co.id/shop/797551016\" target=\"_blank\" rel=\"noopener\">See the store and all reviews on Shopee</a>","k179":"<span class=\"dot\"></span>Full Portfolio","k180":"<span class=\"dot\"></span>One-Time Packages","k181":"Subscription","k182":"The nine reviews below complete the seven above. In total there are 16 positive written 5-star reviews, copied exactly from Shopee. There are 19 written reviews recorded in all; three 3-star reviews on Convert File are complaints and are not shown as testimonials. The other ratings are stars without written text. A complete per-product rating summary is below this list. The last two cards are customer feedback via Shopee (one on a bumper video order), shown as they are, without ratings.","k183":"Whole-store total: <b>887 ratings</b> · store rating <b>4,9</b> · <b>1.249</b> products sold. Data as of 30 November 2026.","k184":"How do I order a 2RC service?","k185":"How long does the work take?","k186":"Can a scanned PDF be turned into an editable document?","k187":"How do I send materials and receive the result?","k188":"Are revisions available?","k189":"You can check out directly on the service listing on Shopee, or consult first via WhatsApp. Both stand on their own; choose whichever is most comfortable for you.","k190":"Most video services are finished within 1x24 hours, as written on their Shopee product pages, and Express Editing is available for more urgent needs. For documents, the preparation time recorded at our store is about 1 day.","k191":"Yes. Scanned documents, such as diplomas and administrative files, are turned into editable Word documents and tidied by our team manually. For this need, start from the chat on the Convert File listing on Shopee.","k192":"Materials are sent via Shopee chat or WhatsApp after you order, and the final result is sent back through the same channel.","k193":"Revision terms follow each product page on Shopee. Some services state them in writing, for example the YouTube Video service states 3 revisions.","k194":"Fill in these three short fields, and your message is composed automatically and opens in WhatsApp.","k195":"This site stores no data. The message only opens in your WhatsApp.","k196":"Simple needs you can do yourself for free: <a class=\"text-link\" href=\"https://whydiriki700.github.io/2rc-convert-web/\">Visit the 2RC Convert site</a>","k197":"Included","k198":"Not included","k199":"Monthly subscriptions save up to 40%.","k200":"Choose according to your needs. Each group has its own sales numbers, and each card carries its own door.","k201":"Showing 10 selected works. All works below are original 2RC work for clients and buyers. Tap a poster to play its video.","k202":"This section reads the whole 2RC Digital Agency Shopee store, not just one product. The numbers are exactly as recorded on Shopee, never rounded up.","k203":"Exact prices from the official 2RC Digital Creative pricelist. Tap a card to see the package contents and order. Five packages marked Promo are discounted until 5 January 2027.","k204":"The following quotes are copied exactly from buyer reviews on Shopee, including display names as they appear there, plus two pieces of customer feedback via Shopee.","k205":"Video Editing","k206":"Vertical videos, channel openers, to long videos, made from your raw materials.","k207":"Document Conversion and Tidying","k208":"Locked or messy files are turned into editable, tidy documents.","k209":"Design","k210":"Tidy product visuals and promotional materials following your brand identity.","k211":"Vertical 9:16","k212":"Product and promotional content","k213":"YouTube","k214":"Intro and Bumper","k215":"24-hour turnaround","k216":"Up to 4K","k217":"3 revisions","k218":"5 educational videos","k219":"Subtitles and captions","k220":"Opening &amp; Intro","k221":"YouTube channel","k222":"Vertical Video","k223":"Lyric Video","k224":"Shopee order","k225":"Kinetic Typography","k226":"Fiverr order","k227":"Animation","k228":"Educational Video","k229":"Services","k230":"Portfolio","k231":"Proof","k232":"Prices","k233":"Testimonials","k234":"FAQ","k235":"Bonus Subscription Edition","k236":"Dedicated editor","k237":"Cloud folder + automatic backup","k238":"Editing slot priority","k239":"Fast-response WhatsApp/Telegram support","k240":"Upgrade/downgrade anytime","k241":"Intro for the RAFKALOGY channel, ordered through Shopee and delivered in November 2026.","k242":"Opening bumper video made for client Murtado.","k243":"Vertical video for client Kaget 99 from the 2RC portfolio.","k244":"Intro video for client Fiona Desiska, using the original file from the 2RC portfolio Drive.","k245":"Lyric video for an order through Shopee. What is shown here is a 30-second excerpt.","k246":"Kinetic typography promotional video for client Bhivartha via Fiverr.","k247":"Animation video for Pertamina from the 2RC client portfolio.","k248":"Learning video from the 2RC client portfolio.","k249":"Duration 8,5 seconds","k250":"Duration 30,5 seconds","k251":"Duration 1 minute 45 seconds","k252":"Duration 1 minute 28 seconds","k253":"Full video 4 minutes 50 seconds","k254":"Duration 34,9 seconds","k255":"Duration 3 minutes 49 seconds","k256":"Duration 49 seconds","k257":"Decide which service you need from the list above, then see the sample work and its proof.","k258":"Chat via WhatsApp for a consultation, or go straight to the Shopee listing for services that are already clear.","k259":"Send your materials, the work is done, and you receive the result as agreed.","k260":"Text PDFs become editable Word, Excel, or PowerPoint files","k261":"Layout tidying of conversion results","k262":"Human check of the result before it is sent","k263":"Scanned documents are not processed by an automatic tool; scans are handled as a human service via chat","k264":"Free tool results are as-is, without tidying","k265":"Vertical video editing for selling: cuts follow the music beat and sentence changes, a hook in the first second, word-by-word captions synced to the voice, and large text inside the frame safe zone.","k266":"Channel openers with layered logo animation, elements entering layer by layer, particles following the main element's motion, and a closing sound landing exactly as the logo locks in. Duration 5 to 30 seconds.","k267":"Video editing with lightning turnaround for urgent needs, without reducing the tidiness of the final result.","k268":"Long-form editing for YouTube channels with a complete story structure, explanatory text following section changes, and regular visual changes so long durations never feel monotonous.","k269":"A package of five technical educational content videos with professional subtitles and captions for teachers, trainers, and course creators.","k270":"Conversion of PDFs to Word, Excel, and PowerPoint (and the reverse) with result tidying, done and checked by humans.","k271":"Scanned documents, such as diplomas, ID cards, and administrative files, are turned into editable Word documents with tidied structure. This service is done by humans, not an automatic tool.","k272":"Product photo backgrounds are removed and tidied, ready to appear in your storefront and promotional materials.","k273":"Visual material design for online sellers' promotional needs, following your brand identity.","k274":"Neat Content and Documents, Ready to <span class=\"accent\">Sell</span>.","k275":"A studio for video editing, document conversion and tidying, and design services for online sellers and MSMEs. For every service, you can see its sales proof and reviews first on Shopee.","k276":"Consult via WhatsApp","k277":"Chat on WhatsApp","k278":"See Services","k279":"For urgent needs","k280":"Convert File and Document Tidying","k281":"Scanned PDFs Become Editable Documents","k282":"What Is Included and Not Included","k283":"Product Photo Background Removal","k284":"Content Design","k285":"All 2RC work is stored in the Google Drive portfolio folder. <a class=\"text-link\" href=\"https://drive.google.com/drive/folders/1PFoMFfJFnxD4S8emO8ty-UIbymEsFNZj\" target=\"_blank\" rel=\"noopener\">See the Full Portfolio on Google Drive</a>","k286":"Like one of the styles above? Chat on WhatsApp","k287":"Have a similar need? Chat on WhatsApp","k288":"Choose a Service","k289":"Contact Us","k290":"Send Materials, Work Runs","k291":"Start from WhatsApp","k292":"Compose Your Message","k293":"Your Name","k294":"Selected service","k295":"Brief needs","k296":"Choose a service","k297":"Scanned PDF","k298":"Other","k299":"Send via WhatsApp","k300":"Copy message","k301":"Tell us your needs via WhatsApp, or visit our Shopee store to see all services along with their buyer reviews.","k302":"Visit the Shopee Store","k303":"Still have questions?","k304":"A studio for video editing, document conversion, and design services for online sellers and MSMEs.","k305":"Contact","k306":"Free Convert Tool","k307":"2RC Digital Agency Shopee Store","k308":"All sales numbers and reviews on this site come from our Shopee store data.","k310":"/month","k311":"Example: an 8-second YouTube intro for a cooking channel","k312":"Play video Opening Intro YouTube","k313":"Play video Bumper Opening","k314":"Play video Video Vertikal Kaget 99","k315":"Play video Video Intro Fiona Desiska","k316":"Play video Video Lirik Lagu (Cuplikan)","k317":"Play video Video Tipografi Kinetik","k318":"Play video Animasi Pertamina","k319":"Play video Video Kelas Belajar","k320":"See the whole-store proof numbers of the 2RC Digital Agency Shopee store","k321":"2RC Shopee Store","k322":"Order Short Cinematic","k323":"Order Opening, Intro, Bumper","k324":"Order Express Editing","k325":"Order Video YouTube Long","k326":"Order Expert EduPack","k327":"Order Photo Background Removal","k328":"Order Content Design","k329":"Order Reels Express","k330":"Order Swipe to Learn (Carousel to Video)","k331":"Order Creator Boost (3 in 1)","k332":"Order Product Studio","k333":"Order Testimony Builder","k334":"Order Business Rise Pack","k335":"Order Easy Launch Bundle","k336":"Order Speed Reels Plan (10x)","k337":"Order Personal Brand Kit","k338":"Order Authority Builder","k339":"Order Funnel Video Kit","k340":"Order Brand Elevation Pack","k341":"Order Full Content Retainer","k342":"Order Thought Leader Monthly Plan","k343":"Order Premium Rebranding Retainer","k344":"Order Visual Identity Pro Kit (Monthly)","k345":"Order Agency Editing Suite Pro","docTitle":"2RC Digital Creative: Video Editing, Document Conversion, and Design Services for MSMEs","metaDesc":"2RC Digital Creative is a studio for video editing, document conversion and tidying, and design services for online sellers and MSMEs. Real sales proof and reviews are available on Shopee.","ulasanOpen":"See all reviews ","ulasanClose":"Hide reviews ","jsLoading":"Loading video...","jsFail":"The video could not be loaded yet. Check your connection, then tap the poster to try again.","jsCopied":"Message copied. Paste it in WhatsApp 0815-5403-4879.","jsCopyManual":"Copy this message manually: ","k347":"© 2026 2RC Digital Creative. All rights reserved.","k348":"Close","k349":"This site carries three groups of services: Video Editing, Document Conversion and Tidying, and Design.","k350":"Orders are placed via WhatsApp or by checking out on the service listings on Shopee. A free convert tool is available on the <a class=\"text-link\" href=\"https://whydiriki700.github.io/2rc-convert-web/\">2RC Convert site</a>.","k351":"All content on this site and the works in the portfolio belong to 2RC Digital Creative and the respective clients.","k352":"Reusing, copying, or commercially using that content and those works is prohibited without written permission from their owners.","k353":"Service results purchased by a buyer may be used by the buyer according to their order agreement.","k354":"Contact our team","k355":"Client work","k356":"Animated logo video for Perumda Pasar Kota Bandung with a 3, 2, 1 countdown, then the logo elements assemble one by one into the full lockup.","k357":"Duration 15 seconds","k358":"Play video Perumda Pasar Kota Bandung Logo Animation","k359":"Looping backdrop video with an ethnic mandala motif for the Cihaurgeulis Market inauguration event screen. The text appears in stages and blends into the background.","k360":"Duration 15 seconds","k361":"Play video Perumda Pasar Kota Bandung Looping Backdrop","k362":"Logo Animation","k363":"Looping Backdrop","k364":"Portfolio · Concept Collection","k365":"Collection <span class=\"accent\">Concept Logo</span>","k366":"Eight original logos we designed as a concept collection for different kinds of businesses. Each one is drawn by hand as vector artwork, built from a single distinctive shape idea, then tested at small sizes and in one ink. This collection samples how we design logos; it is not client work.","k367":"Logo Concept · Sample Work","k368":"Culinary","k369":"Gate and Flame","k370":"The gate of a clay stove mouth with a symmetrical flame at its center, a flame within a flame, for a modern Nusantara kitchen that cooks over live fire.","k371":"The flame is drawn in full mirror symmetry inside a single gate mass.","k372":"Logo concept TUNGKU, food","k373":"Premium Coffee","k374":"Bean from Two Circles","k375":"A coffee bean born from the overlap of two circles, with an S-curved crease as negative space, for a premium Nusantara coffee roastery.","k376":"The series-13 negative crease still holds at 1 pixel in a 16-pixel icon render.","k377":"Logo concept ORO, premium coffee","k378":"Fresh Drinks","k379":"Negative Wave","k380":"A water droplet formed by tangent circles, cut by a negative-space wave across its belly, for a fresh drinks brand.","k381":"The negative wave band still holds at 1 pixel in a 16-pixel icon render.","k382":"Logo concept OMBAK, fresh drinks","k383":"Online Retail","k384":"Isometric Cube","k385":"An isometric cube of three channel-shifted faces, with an empty diamond on its top face, for an online store.","k386":"The channels between faces stay open at 2 pixels in a 16-pixel icon render.","k387":"Logo concept KUBO, online retail","k388":"Beauty","k389":"Blooming Ribbon","k390":"A blooming flower built from two tiered half-ring bands with an arched window and a bud dot, for natural care.","k391":"A solid silhouette with no wasted internal space.","k392":"Logo concept SEKAR, beauty","k393":"Fashion","k394":"Everyday Object","k395":"A four-hole button read as a badge, with a diagonal thread slot as negative space, for a sewing studio.","k396":"Its single shape surprise is a thread slot one series-13 wide.","k397":"Logo concept KANCING, fashion","k398":"Automotive","k399":"Whole Wheel","k400":"A complete wheel with a notched tread tire, five spokes, and a hexagonal bolt hole, for a repair shop and tire store.","k401":"The hexagonal bolt hole is the only sharp corner in the mark.","k402":"Logo concept RODA, automotive","k403":"Education","k404":"Series Steps","k405":"Three steps whose heights rise along one size series, with a goal dot floating above them, for a tutoring center.","k406":"Every step height and gap is taken from one declared size series.","k407":"Logo concept TANGGA, education","k408":"Want a logo for your business designed with this level of care?","k409":"Chat on WhatsApp","k410":"Short Cinematic","k411":"Opening, Intro, Bumper","k412":"Video YouTube Long","k413":"Motion Graphic Identitas","k416":"YouTube Shorts","k417":"TikTok","k418":"Instagram Reels","k419":"YouTube","k420":"The evidence is in projects: a client lyric video approved by its buyer on 27 November 2026, and client long-form work since 2024.","k421":"Premium Mainstay","k422":"Logo and identity animation drawn around the meaning and philosophy of your business, appearing stage by stage in steps whose meaning can be explained, with an identity direction consultation before production.","k423":"Project evidence: the Perumda Pasar Kota Bandung logo video, completed, paid in full, and featured in our portfolio","k424":"You receive an MP4 logo video plus a static logo file to use across all media.","k425":"Animated Logos and Identity","k426":"Direction Consultation First","k427":"Order Motion Graphic Identitas","k428":"See it in the Portfolio","k444":"Instagram","k445":"Facebook","k469":"<b>Customer via Shopee</b> · Bumper video order","k470":"<b>Customer via Shopee</b>","k471":"2RC Digital Creative brand banner: the 2RC logo, laptop, tablet, and phone devices, and the tagline Elevating Brands. Digital First.","k472":"Start a Chat","k473":"Explore Our Products","k474":"Your chat goes straight to our admin's WhatsApp.","k475":"Close panel","k476":"Our Services","k477":"Logo Concept Collection","k478":"Package Prices","k479":"FAQ","k480":"Photo of Yuki, 2RC Customer Service","k481":"Photo of Riki, Admin at 2RC Digital Creative, wearing a navy suit at the office.","k482":"New Year Promo · Limited","k483":"Welcome the New Year with Discounts <span class=\"accent\">up to 30%</span>","k484":"Five selected packages at special crossed out prices, valid until 5 January 2027.","k485":"Ends in","k486":"Days","k487":"Hours","k488":"Minutes","k489":"Seconds","k490":"First month price","k491":"Claim the Promo on WhatsApp","k492":"See full details in Pricing","k493":"The promo applies to orders placed until 5 January 2027. Premium packages are not included in this promo.","k494":"Open menu","k500":"Short Cinematic navy stage: phone outline, orange play triangle, and Short Cinematic text","k501":"Our customer service is active 24 hours. Your chat reaches our WhatsApp and will be answered as soon as possible.","k502":"Order","k503":"All packages","k504":"Online sellers & MSMEs","k505":"Creators & personal brands","k506":"Agencies & teams","k507":"One-time payment","k508":"Subscription","k509":"Package guide","k510":"All","k511":"Portfolio category filter","k512":"Order a logo like this","k513":"Read more","k514":"Show less","k515":"2RC Digital Books Exclusive","k516":"Digital Books <span class=\"accent\">2RC</span>","k517":"2RC digital books that you can buy right now.","k518":"Cover of the book Panduan AI untuk UMKM","k519":"Cover of the book Excel dan Google Sheets untuk Admin Toko","k520":"PDF e-book","k521":"AI untuk UMKM Pemula: 30 Tugas Bisnis Selesai dalam 30 Hari Pakai ChatGPT dan DeepSeek","k522":"Excel dan Google Sheets untuk Admin Toko: 18 Template Stok, HPP, dan Laporan Penjualan Mingguan","k523":"Buy on Shopee","k525":"Digital Book Gallery","k526":"Full gallery","k527":"Mockup","k528":"Cover","k529":"What You Will Get","k530":"Table of Contents","k531":"Content Preview","k532":"Who It Is For","k533":"What Is Included","k534":"How You Receive It","k535":"About 2RC","k536":"Price","k537":"Books","k538":"Buy via WhatsApp","k547":"150 Chat Reply Scripts for Sellers: Copy-Paste Answers for Price Questions, Bargaining, Complaints, and Follow-Ups","k558":"Cover of the book 150 Skrip Balas Chat untuk Seller","k548":"Getting Good with Claude for Selling: 25 Writing and Document Jobs Done in One Sitting","k559":"Cover of the book Jago Claude Buat Jualan","k549":"300 ChatGPT Prompts for Shopee and TikTok Shop Sellers: Product Titles, Descriptions, Photos, and Chat Replies","k560":"Cover of the book 300 Prompt ChatGPT untuk Seller","k550":"Teaching Kit for the Love-Based Curriculum and Deep Learning, 2026/2027 School Year: Ready-to-Use Teaching Modules, Learning Objective Flows, and Assessments for Madrasah Teachers","k561":"Cover of the book Perangkat Ajar Guru Madrasah","k551":"250 Content Hooks for Sellers: TikTok, Reels, and Shopee Video Openers That Stop the Scroll","k562":"Cover of the book 250 Hook Konten untuk Seller","k552":"30-Day Content Calendar for MSMEs: 30 Ready-to-Run Post Ideas for TikTok, Instagram, and WhatsApp","k563":"Cover of the book Kalender Konten 30 Hari untuk UMKM","k553":"Product Photos with a Phone for Beginner Sellers: 25 Settings and Angles That Make Products Look Premium","k564":"Cover of the book Foto Produk Pakai HP","k554":"Shopee Affiliate and TikTok Affiliate from Zero: The First 21 Steps Until Your First Link Is Shared","k565":"Cover of the book Shopee Affiliate dan TikTok Affiliate dari Nol","k555":"Branding for Small Businesses: A Logo Brief Workbook plus a Checklist for Judging Designer Work","k566":"Cover of the book Branding untuk Usaha Kecil","k556":"Your First Digital Product Business: A 14-Step Workbook to Create and List Your First Ebook on Shopee and Lynk","k567":"Cover of the book Jualan Produk Digital Pertamamu","k557":"CPNS and BUMN Application Files Without Administrative Rejection: A Document Checklist, ATS CV, and Ready-to-Fill Application Letters","k568":"Cover of the book Berkas Lamaran CPNS dan BUMN","k569":"Team Operations","k570":"Team 2RC <span class=\"accent\">Working Hours</span>","k571":"Our team works on the schedule below. Messages that arrive outside working hours are still received and processed on the next working day.","k572":"Monday to Friday","k573":"The team is fully operational: production, revisions, and delivery of results are running.","k574":"09.00 - 18.00 WIB","k575":"Saturday and Sunday","k576":"No operations. Messages still come in and are processed the following Monday.","k577":"Closed","k578":"How We Work","k579":"Total videos completed","k581":"videos","k582":"Counted from final files in the portfolio archive. Revision files and duplicates are not counted twice.","k583":"CapCut","k584":"Adobe Premiere","k585":"AI Integration","k586":"Our Own Platform","k587":"Fast cuts matched to the music beat, with word-by-word captions synced to the voice.","k588":"Final assembly of every video: scene order, color correction, and transitions kept precise to the last detail.","k589":"Automatic transcripts, first-cut drafts, and heavy repetitive work are done by AI, then checked by an editor.","k590":"Order queues, revision rounds, and final file delivery run on our own platform, neatly recorded.","best_choice":"BEST CHOICE","k591":"Train Your First AI Agent: Muse by Meta, from Day One to Your Own Working System","k592":"Cover of the book Train Your First AI Agent","reviews_label":"Buyer reviews","reviews_from":"from {n} reviews on Shopee","reviews_all":"See all reviews","reviews_close":"Show less","review_more":"Read more","k593":"Designed motion for video: typography, logos, and visuals moved to follow the story's intent.","k595":"Motion Director Work","k596":"Seven motion pieces: five recent motion studies and two early studio demos.","k597":"Motion Studies","k598":"The Muse symbol ringed by dots of light orbiting smoothly on Remotion spring physics.","k599":"Three word blocks bounce in one by one: idea, becomes motion, becomes real.","k600":"Chat bubbles pile up and snag on the Claude symbol while the clock keeps running.","k601":"Giant typography shifting through colors, geometric shapes floating around it.","k602":"Task cards check off one by one beneath a rising done counter.","k603":"Early Demos","k604":"A still photo becomes a dancing video","k605":"A print-newspaper style video about an AI-written book list","k606":"See the work","k607":"Order Motion Director","k609":"One video up to 30 seconds &middot; 2 structured revision rounds","k610":"per video","k611":"Assessment and Rubrics for the Love-Based Curriculum and Deep Learning: A Ready-to-Use Question Bank, Test Blueprints, and Scoring Rubrics for Madrasah Teachers","k612":"Cover of the Assessment and Rubrics book for Madrasah Teachers","k613":"60-Second Selling Video Scripts: 120 Script Frameworks for Live Selling and Short Videos for Sellers","k614":"Cover of the 60-Second Selling Video Scripts book","k615":"Live Selling for Small Sellers: Preparation, Opening Scripts, and Handling Objections on Shopee Live and TikTok","k616":"Cover of the Live Selling for Small Sellers book","k617":"Simple Bookkeeping for Sellers: Cash Book, Cost of Goods Sold, and Profit and Loss Without an Accountant","k618":"Cover of the Simple Bookkeeping for Sellers book","k619":"AI for Store Admins: 30 Admin Tasks AI Can Help With Today","k620":"Cover of the AI for Store Admins book","k621":"Cost and Selling Price for Home Food Businesses: A Workbook for Costing, Packaging, and Margins for Culinary Sellers","k622":"Cover of the Cost and Selling Price for Home Food Businesses workbook","k608":"Middle frame of the Nyangkut Muse motion study"};
  var ID_SPECIAL = {
    docTitle: '2RC Digital Creative — Jasa Edit Video, Convert Dokumen, dan Desain untuk UMKM',
    metaDesc: '2RC Digital Creative adalah studio jasa edit video, convert dan perapian dokumen, serta desain untuk penjual online dan UMKM. Bukti penjualan dan ulasan asli tersedia di Shopee.',
    ulasanOpen: 'Lihat semua ulasan ',
    ulasanClose: 'Sembunyikan ulasan ',
    jsLoading: 'Memuat video...',
    jsFail: 'Video belum dapat dimuat. Periksa koneksi Anda, lalu ketuk poster untuk mencoba lagi.',
    jsCopied: 'Pesan tersalin. Tempelkan di WhatsApp 0815-5403-4879.',
    jsCopyManual: 'Salin manual pesan ini: '
  };
  var lang = 'id';
  function t(key){
    if (lang === 'en' && EN[key]) return EN[key];
    return ID_SPECIAL[key] || '';
  }
  var origHTML = new Map(), origPH = new Map(), origAria = new Map(), origAlt = new Map();
  document.querySelectorAll('[data-i18n]').forEach(function(el){ origHTML.set(el, el.innerHTML); });
  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){ origPH.set(el, el.getAttribute('placeholder') || ''); });
  document.querySelectorAll('[data-i18n-aria]').forEach(function(el){ origAria.set(el, el.getAttribute('aria-label') || ''); });
  document.querySelectorAll('[data-i18n-alt]').forEach(function(el){ origAlt.set(el, el.getAttribute('alt') || ''); });
  var langIdBtn = document.getElementById('langId');
  var langEnBtn = document.getElementById('langEn');
  var metaDescEl = document.querySelector('meta[name="description"]');
  var WA_EN = {"Halo 2RC, saya ingin bertanya tentang layanan 2RC Digital Creative.":"Hello 2RC, I would like to ask about 2RC Digital Creative services.","Halo 2RC, saya ingin bertanya tentang promo Tahun Baru 2RC Digital Creative.":"Hello 2RC, I would like to ask about the 2RC Digital Creative New Year promo.","Halo 2RC, saya ingin bertanya tentang layanan Desain Konten.":"Hello 2RC, I would like to ask about the Content Design service.","Halo 2RC, saya ingin memesan Expert EduPack.":"Hello 2RC, I would like to order Expert EduPack.","Halo 2RC, saya ingin memesan Express Editing.":"Hello 2RC, I would like to order Express Editing.","Halo 2RC, saya ingin memesan Hapus Latar Foto Produk.":"Hello 2RC, I would like to order Product Photo Background Removal.","Halo 2RC, saya ingin memesan Opening Intro seperti di situs 2RC.":"Hello 2RC, I would like to order an Opening Intro like the one on the 2RC website.","Halo 2RC, saya ingin memesan Opening Intro.":"Hello 2RC, I would like to order Opening Intro.","Halo 2RC, saya ingin memesan Shorts Cinematic.":"Hello 2RC, I would like to order Shorts Cinematic.","Halo 2RC, saya ingin memesan Video YouTube.":"Hello 2RC, I would like to order Video YouTube.","Halo 2RC, saya ingin memesan Short Cinematic.":"Hello 2RC, I would like to order Short Cinematic.","Halo 2RC, saya ingin memesan Opening, Intro, Bumper.":"Hello 2RC, I would like to order Opening, Intro, Bumper.","Halo 2RC, saya ingin memesan Video YouTube Long.":"Hello 2RC, I would like to order Video YouTube Long.","Halo 2RC, saya ingin memesan Motion Graphic Identitas.":"Hello 2RC, I would like to order Motion Graphic Identitas.","Halo 2RC, saya ingin memesan bumper opening seperti di situs 2RC.":"Hello 2RC, I would like to order an opening bumper like the one on the 2RC website.","Halo 2RC, saya ingin memesan layanan 2RC Digital Creative.":"Hello 2RC, I would like to order a 2RC Digital Creative service.","Halo 2RC, saya ingin memesan paket Agency Editing Suite Pro (Rp8.500.000/bulan).":"Hello 2RC, I would like to order the Agency Editing Suite Pro package (Rp8.500.000/month).","Halo 2RC, saya ingin memesan paket Authority Builder (Rp999.000).":"Hello 2RC, I would like to order the Authority Builder package (Rp999.000).","Halo 2RC, saya ingin memesan paket Brand Elevation Pack (Rp1.499.000).":"Hello 2RC, I would like to order the Brand Elevation Pack (Rp1.499.000).","Halo 2RC, saya ingin memesan paket Business Rise Pack (Rp249.000).":"Hello 2RC, I would like to order the Business Rise Pack (Rp249.000).","Halo 2RC, saya ingin memesan paket Creator Boost (3 in 1) (promo Rp91.000, harga normal Rp129.000).":"Hello 2RC, I would like to order the Creator Boost (3 in 1) package (promo Rp91.000, regular price Rp129.000).","Halo 2RC, saya ingin memesan paket Easy Launch Bundle (Rp299.000).":"Hello 2RC, I would like to order the Easy Launch Bundle (Rp299.000).","Halo 2RC, saya ingin memesan paket Expert EduPack (Rp579.000).":"Hello 2RC, I would like to order the Expert EduPack package (Rp579.000).","Halo 2RC, saya ingin memesan paket Full Content Retainer (promo Rp1.680.000/bulan, harga normal Rp2.400.000/bulan).":"Hello 2RC, I would like to order the Full Content Retainer package (promo Rp1.680.000/month, regular price Rp2.400.000/month).","Halo 2RC, saya ingin memesan paket Funnel Video Kit (Rp1.200.000).":"Hello 2RC, I would like to order the Funnel Video Kit (Rp1.200.000).","Halo 2RC, saya ingin memesan paket Personal Brand Kit (promo Rp350.000, harga normal Rp499.000).":"Hello 2RC, I would like to order the Personal Brand Kit (promo Rp350.000, regular price Rp499.000).","Halo 2RC, saya ingin memesan paket Premium Rebranding Retainer (Rp3.900.000/bulan).":"Hello 2RC, I would like to order the Premium Rebranding Retainer package (Rp3.900.000/month).","Halo 2RC, saya ingin memesan paket Product Studio (Rp159.000).":"Hello 2RC, I would like to order the Product Studio package (Rp159.000).","Halo 2RC, saya ingin memesan paket Reels Express (promo Rp35.000, harga normal Rp49.000).":"Hello 2RC, I would like to order the Reels Express package (promo Rp35.000, regular price Rp49.000).","Halo 2RC, saya ingin memesan paket Speed Reels Plan (10x) (promo Rp245.000, harga normal Rp349.000).":"Hello 2RC, I would like to order the Speed Reels Plan (10x) (promo Rp245.000, regular price Rp349.000).","Halo 2RC, saya ingin memesan paket Swipe to Learn (Carousel to Video) (Rp79.000).":"Hello 2RC, I would like to order the Swipe to Learn (Carousel to Video) package (Rp79.000).","Halo 2RC, saya ingin memesan paket Testimony Builder (Rp199.000).":"Hello 2RC, I would like to order the Testimony Builder package (Rp199.000).","Halo 2RC, saya ingin memesan paket Thought Leader Monthly Plan (Rp2.800.000/bulan).":"Hello 2RC, I would like to order the Thought Leader Monthly Plan (Rp2.800.000/month).","Halo 2RC, saya ingin memesan paket Visual Identity Pro Kit (Monthly) (Rp6.700.000/bulan).":"Hello 2RC, I would like to order the Visual Identity Pro Kit (Monthly) package (Rp6.700.000/month).","Halo 2RC, saya ingin memesan video animasi seperti di situs 2RC.":"Hello 2RC, I would like to order an animation video like the one on the 2RC website.","Halo 2RC, saya ingin memesan video edukasi seperti di situs 2RC.":"Hello 2RC, I would like to order an educational video like the one on the 2RC website.","Halo 2RC, saya ingin memesan video intro seperti di situs 2RC.":"Hello 2RC, I would like to order an intro video like the one on the 2RC website.","Halo 2RC, saya ingin memesan video lirik seperti di situs 2RC.":"Hello 2RC, I would like to order a lyric video like the one on the 2RC website.","Halo 2RC, saya ingin memesan video tipografi seperti di situs 2RC.":"Hello 2RC, I would like to order a typography video like the one on the 2RC website.","Halo 2RC, saya ingin memesan video vertikal seperti di situs 2RC.":"Hello 2RC, I would like to order a vertical video like the one on the 2RC website.","Halo 2RC, saya ingin memesan animasi logo seperti di situs 2RC.":"Hello 2RC, I would like to order a logo animation like the one on the 2RC website.","Halo 2RC, saya ingin memesan backdrop looping seperti di situs 2RC.":"Hello 2RC, I would like to order a looping backdrop like the one on the 2RC website.","Halo 2RC, saya ingin membeli buku digital 150 Skrip Balas Chat untuk Seller (Rp14.900).":"Hello 2RC, I would like to buy the digital book 150 Skrip Balas Chat untuk Seller (Rp14.900).","Halo 2RC, saya ingin membeli buku digital Jago Claude Buat Jualan (Rp24.900).":"Hello 2RC, I would like to buy the digital book Jago Claude Buat Jualan (Rp24.900).","Halo 2RC, saya ingin membeli buku digital 300 Prompt ChatGPT untuk Seller (Rp24.900).":"Hello 2RC, I would like to buy the digital book 300 Prompt ChatGPT untuk Seller (Rp24.900).","Halo 2RC, saya ingin membeli buku digital Perangkat Ajar Guru Madrasah (Rp34.500).":"Hello 2RC, I would like to buy the digital book Perangkat Ajar Guru Madrasah (Rp34.500).","Halo 2RC, saya ingin membeli buku digital 250 Hook Konten untuk Seller (Rp24.900).":"Hello 2RC, I would like to buy the digital book 250 Hook Konten untuk Seller (Rp24.900).","Halo 2RC, saya ingin membeli buku digital Kalender Konten 30 Hari untuk UMKM (Rp19.900).":"Hello 2RC, I would like to buy the digital book Kalender Konten 30 Hari untuk UMKM (Rp19.900).","Halo 2RC, saya ingin membeli buku digital Foto Produk Pakai HP (Rp19.900).":"Hello 2RC, I would like to buy the digital book Foto Produk Pakai HP (Rp19.900).","Halo 2RC, saya ingin membeli buku digital Shopee Affiliate dan TikTok Affiliate dari Nol (Rp19.900).":"Hello 2RC, I would like to buy the digital book Shopee Affiliate dan TikTok Affiliate dari Nol (Rp19.900).","Halo 2RC, saya ingin membeli buku digital Branding untuk Usaha Kecil (Rp49.900).":"Hello 2RC, I would like to buy the digital book Branding untuk Usaha Kecil (Rp49.900).","Halo 2RC, saya ingin membeli buku digital Jualan Produk Digital Pertamamu (Rp49.900).":"Hello 2RC, I would like to buy the digital book Jualan Produk Digital Pertamamu (Rp49.900).","Halo 2RC, saya ingin membeli buku digital Berkas Lamaran CPNS dan BUMN (Rp24.900).":"Hello 2RC, I would like to buy the digital book Berkas Lamaran CPNS dan BUMN (Rp24.900).","Halo 2RC, saya ingin membeli buku digital Asesmen dan Rubrik Guru Madrasah (Rp29.900).":"Hello 2RC, I would like to buy the digital book Asesmen dan Rubrik Guru Madrasah (Rp29.900).","Halo 2RC, saya ingin membeli buku digital Skrip Video Jualan 60 Detik (Rp24.900).":"Hello 2RC, I would like to buy the digital book Skrip Video Jualan 60 Detik (Rp24.900).","Halo 2RC, saya ingin membeli buku digital Live Selling untuk Seller Kecil (Rp24.900).":"Hello 2RC, I would like to buy the digital book Live Selling untuk Seller Kecil (Rp24.900).","Halo 2RC, saya ingin membeli buku digital Pembukuan Sederhana untuk Seller (Rp24.900).":"Hello 2RC, I would like to buy the digital book Pembukuan Sederhana untuk Seller (Rp24.900).","Halo 2RC, saya ingin membeli buku digital AI untuk Admin Toko (Rp9.900).":"Hello 2RC, I would like to buy the digital book AI untuk Admin Toko (Rp9.900).","Halo 2RC, saya ingin membeli buku digital HPP dan Harga Jual Makanan Rumahan (Rp49.900).":"Hello 2RC, I would like to buy the digital book HPP dan Harga Jual Makanan Rumahan (Rp49.900).",
    "Halo 2RC, saya ingin membeli buku digital Melatih Agen AI Pertamamu (Rp59.900).":"Hello 2RC, I would like to buy the digital book Melatih Agen AI Pertamamu (Rp59.900).",
    "Halo 2RC, saya ingin memesan Motion Director.":"Hello 2RC, I would like to order Motion Director."};
  var waLinks = [];
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){
    var m = a.getAttribute('href').match(/([?&]text=)([^&]*)/);
    if (m) waLinks.push({ el: a, idText: decodeURIComponent(m[2]) });
  });
  function splitWords(h2){
    if (h2.querySelector('.w')) return;
    var wi = 0;
    function splitInto(node){
      Array.prototype.slice.call(node.childNodes).forEach(function(child){
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function(part){
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var s = document.createElement('span'); s.className = 'w'; s.textContent = part;
            s.style.transitionDelay = Math.min(wi * 45, 450) + 'ms'; wi++;
            frag.appendChild(s);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) { splitInto(child); }
      });
    }
    splitInto(h2);
  }
  function applyLang(l){
    lang = l;
    document.documentElement.setAttribute('lang', l === 'en' ? 'en' : 'id');
    document.querySelectorAll('[data-i18n]').forEach(function(el){
      var k = el.getAttribute('data-i18n');
      if (l === 'en') { if (EN[k]) el.innerHTML = EN[k]; }
      else if (origHTML.has(el)) { el.innerHTML = origHTML.get(el); }
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
      var k = el.getAttribute('data-i18n-ph');
      if (l === 'en') { if (EN[k]) el.setAttribute('placeholder', EN[k]); }
      else if (origPH.has(el)) { el.setAttribute('placeholder', origPH.get(el)); }
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function(el){
      var k = el.getAttribute('data-i18n-aria');
      if (l === 'en') { if (EN[k]) el.setAttribute('aria-label', EN[k]); }
      else if (origAria.has(el)) { el.setAttribute('aria-label', origAria.get(el)); }
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function(el){
      var k = el.getAttribute('data-i18n-alt');
      if (l === 'en') { if (EN[k]) el.setAttribute('alt', EN[k]); }
      else if (origAlt.has(el)) { el.setAttribute('alt', origAlt.get(el)); }
    });
    document.title = t('docTitle');
    if (metaDescEl) metaDescEl.setAttribute('content', t('metaDesc'));
    if (langIdBtn && langEnBtn) {
      langIdBtn.classList.toggle('on', l === 'id');
      langEnBtn.classList.toggle('on', l === 'en');
      langIdBtn.setAttribute('aria-pressed', l === 'id' ? 'true' : 'false');
      langEnBtn.setAttribute('aria-pressed', l === 'en' ? 'true' : 'false');
    }
    waLinks.forEach(function(w){
      var target = (l === 'en' && WA_EN[w.idText]) ? WA_EN[w.idText] : w.idText;
      var href = w.el.getAttribute('href');
      w.el.setAttribute('href', href.replace(/([?&]text=)[^&]*/, '$1' + encodeURIComponent(target)));
    });
    var ut = document.querySelector('.ulasan-toggle');
    if (ut) {
      var uw = ut.closest('.ulasan-wrap');
      ut.firstChild.textContent = t(uw && uw.classList.contains('open') ? 'ulasanClose' : 'ulasanOpen');
    }
    if (!reduced && 'IntersectionObserver' in window) {
      document.querySelectorAll('.sec-head h2, .hero h1').forEach(splitWords);
    }
    try { localStorage.setItem('rc2lang', l); } catch (e) {}
  }
  if (langIdBtn) langIdBtn.addEventListener('click', function(){ if (lang !== 'id') applyLang('id'); });
  if (langEnBtn) langEnBtn.addEventListener('click', function(){ if (lang !== 'en') applyLang('en'); });
  var savedLang = null;
  try { savedLang = localStorage.getItem('rc2lang'); } catch (e) {}
  if (savedLang === 'en') applyLang('en');

  // Gerbang kelompok masuk hero (kontrak PM B): ditahan sampai opening memberi tanda selesai, gagal terbuka
  var heroFired = false;
  var heroQueue = [];
  function heroTrigger(){
    if (heroFired) return;
    heroFired = true;
    var q = heroQueue; heroQueue = [];
    q.forEach(function(fn){ fn(); });
  }
  function heroGate(fn){ if (heroFired) fn(); else heroQueue.push(fn); }
  var opnEl = document.getElementById('opn');
  if (!opnEl || window.__openingSelesai) {
    heroTrigger();
  } else {
    window.addEventListener('opening-selesai', heroTrigger);
    var armHeroFallback = function(){ setTimeout(heroTrigger, 9000); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', armHeroFallback);
    else armHeroFallback();
  }

  var revealEls = document.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    // Satu pola animasi scroll: kartu naik dari bawah secara berurutan dalam kelompoknya
    var byParent = new Map();
    revealEls.forEach(function(el){
      var p = el.parentElement; if(!p) return;
      if(!byParent.has(p)) byParent.set(p, 0);
      var i = byParent.get(p); byParent.set(p, i + 1);
      el.style.transitionDelay = Math.min(i * 60, 300) + 'ms';
    });
    // Judul section muncul per kata
    document.querySelectorAll('.sec-head h2, .hero h1').forEach(splitWords);
    // Kata H1 tampil oleh kelas .in pada pembungkus hero, ditahan gerbang sampai opening selesai
    heroGate(function(){
      var heroEl = document.querySelector('.hero');
      if (heroEl) heroEl.classList.add('in');
    });
  }
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  } else {
    var ro = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (!e.isIntersecting) return;
        ro.unobserve(e.target);
        if (e.target.closest('.hero')) heroGate(function(){ e.target.classList.add('in'); });
        else e.target.classList.add('in');
      });
    }, {threshold:.08});
    revealEls.forEach(function(el){ ro.observe(el); });
  }

  // Count-up angka bukti: diskret 320ms sekali per elemen, nilai akhir persis teks statis aslinya
  var numEls = document.querySelectorAll('.num[data-count]');
  if (!reduced && 'IntersectionObserver' in window && numEls.length) {
    function bezierY(x){
      var t = x;
      for (var i = 0; i < 5; i++) {
        var xt = 3*(1-t)*(1-t)*t*0.22 + 3*(1-t)*t*t*0.36 + t*t*t;
        var dx = 3*(1-t)*(1-t)*0.22 + 6*(1-t)*t*(0.36-0.22) + 3*t*t*(1-0.36);
        if (dx === 0) break;
        t -= (xt - x) / dx;
      }
      return 3*(1-t)*(1-t)*t + 3*(1-t)*t*t + t*t*t;
    }
    function runCount(el){
      var finalText = el.textContent;
      var target = parseFloat(el.getAttribute('data-count'));
      var dec = el.getAttribute('data-format') === 'id1' ? 1 : 0;
      var fmt = new Intl.NumberFormat('id-ID', {minimumFractionDigits: dec, maximumFractionDigits: dec});
      var steps = [0.5, 0.85];
      var written = -1;
      var t0 = null;
      function frame(ts){
        if (t0 === null) t0 = ts;
        var p = Math.min((ts - t0) / 320, 1);
        if (p >= 1) { el.textContent = finalText; return; }
        var e = bezierY(p);
        var si = 0;
        while (si < steps.length && e >= steps[si]) si++;
        if (si !== written) { written = si; el.textContent = fmt.format(target * (si === 0 ? 0 : steps[si - 1])); }
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    heroGate(function(){
      var cio = new IntersectionObserver(function(es){
        es.forEach(function(e){ if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } });
      }, {threshold:.4});
      numEls.forEach(function(el){ cio.observe(el); });
    });
  }

  // Kilau label Promo sekali saat Harga pertama terlihat; denyut WhatsApp sekali sesudah Harga terlewati
  var hargaSec = document.getElementById('harga');
  if (!reduced && 'IntersectionObserver' in window && hargaSec) {
    var kio = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { hargaSec.classList.add('kilau-sudah'); kio.disconnect(); } });
    }, {threshold:.15});
    kio.observe(hargaSec);
    var pulseBtns = [document.querySelector('.btn-head'), document.querySelector('.sticky-bar .btn-wa')];
    pulseBtns.forEach(function(b){
      if (b) b.addEventListener('animationend', function(ev){ if (ev.animationName === 'denyut') b.classList.remove('denyut'); });
    });
    var dio = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (!e.isIntersecting && e.boundingClientRect.bottom < 0) {
          pulseBtns.forEach(function(b){ if (b) b.classList.add('denyut'); });
          dio.disconnect();
        }
      });
    }, {threshold:0});
    dio.observe(hargaSec);
  }

  // Bilah lengket mobile: muncul sesudah Layanan mulai terlewati, hilang saat pita CTA atau form terlihat
  var bar = document.querySelector('.sticky-bar');
  var firstCards = document.querySelector('#layanan .cards');
  var cta = document.getElementById('pesan');
  var formCard = document.getElementById('form-wa');
  if (bar && firstCards && cta && 'IntersectionObserver' in window) {
    var pastLayanan = false, ctaVisible = false, formVisible = false;
    function apply(){ bar.classList.toggle('show', pastLayanan && !ctaVisible && !formVisible); }
    new IntersectionObserver(function(es){
      es.forEach(function(e){ pastLayanan = !e.isIntersecting && e.boundingClientRect.bottom < 0; apply(); });
    }, {threshold:0}).observe(firstCards);
    new IntersectionObserver(function(es){
      es.forEach(function(e){ ctaVisible = e.isIntersecting; apply(); });
    }, {threshold:.05}).observe(cta);
    if (formCard) new IntersectionObserver(function(es){
      es.forEach(function(e){ formVisible = e.isIntersecting; apply(); });
    }, {threshold:.05}).observe(formCard);
  }

  // Portofolio: poster dulu, video dibuat saat diklik (satu aktif, dilepas saat diganti/ditutup)
  var activeBox = null;
  function teardown(box){
    if(!box) return;
    var v = box.querySelector('video'); if(v){ v.pause(); v.removeAttribute('src'); v.load(); v.remove(); }
    var st = box.querySelector('.vstate'); if(st) st.remove();
    var pl = box.querySelector('.play'); if(pl) pl.style.display='flex';
    var im = box.querySelector('img'); if(im) im.style.display='block';
    if(activeBox===box) activeBox=null;
  }
  document.querySelectorAll('.poster-box').forEach(function(box){
    box.addEventListener('keydown', function(ev){
      if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); box.click(); }
    });
    box.addEventListener('click', function(){
      if (box.querySelector('video')) { teardown(box); return; }
      if (activeBox && activeBox!==box) teardown(activeBox);
      var src = box.getAttribute('data-video'); if(!src) return;
      var pl = box.querySelector('.play'); if(pl) pl.style.display='none';
      var state = document.createElement('div'); state.className='vstate'; state.textContent=t('jsLoading');
      box.appendChild(state);
      var video = document.createElement('video');
      video.setAttribute('controls',''); video.setAttribute('playsinline','');
      video.preload='auto'; video.src=src;
      var settled=false, stallTimer=null;
      function fail(){
        if(settled) return; settled=true;
        video.remove();
        state.textContent=t('jsFail');
        if(pl) pl.style.display='flex';
        activeBox=null;
      }
      stallTimer=setTimeout(function(){ if(!settled && video.readyState<3) fail(); }, 12000);
      video.addEventListener('error', fail);
      video.addEventListener('canplay', function(){
        if(settled) return; settled=true; clearTimeout(stallTimer);
        state.remove();
        var im = box.querySelector('img'); if(im) im.style.display='none';
        box.appendChild(video); activeBox=box;
        video.play().catch(function(){});
      });
    });
  });

  // FAQ: satu terbuka dalam satu waktu
  var faqs = document.querySelectorAll('details.faq');
  faqs.forEach(function(d){
    d.addEventListener('toggle', function(){
      if (d.open) faqs.forEach(function(o){ if(o!==d) o.open=false; });
    });
  });

  // Harga: akordeon kartu paket, satu terbuka dalam satu kelompok
  document.querySelectorAll('.paket-group').forEach(function(group){
    var heads = group.querySelectorAll('.paket-head');
    heads.forEach(function(head){
      head.addEventListener('click', function(){
        var card = head.closest('.paket');
        var wasOpen = card.classList.contains('open');
        group.querySelectorAll('.paket.open').forEach(function(c){
          c.classList.remove('open');
          c.querySelector('.paket-head').setAttribute('aria-expanded','false');
        });
        if (!wasOpen) {
          card.classList.add('open');
          head.setAttribute('aria-expanded','true');
        }
      });
    });
  });

  // Testimoni: panel semua ulasan, buka dan tutup
  var ulasanToggle = document.querySelector('.ulasan-toggle');
  if (ulasanToggle) {
    var ulasanWrap = ulasanToggle.closest('.ulasan-wrap');
    ulasanToggle.addEventListener('click', function(){
      var open = ulasanWrap.classList.toggle('open');
      ulasanToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      ulasanToggle.firstChild.textContent = t(open ? 'ulasanClose' : 'ulasanOpen');
    });
  }

  // Form mini: susun pesan WhatsApp dari isian, tanpa menyimpan data
  var fNama=document.getElementById('f-nama'), fLay=document.getElementById('f-layanan'),
      fButuh=document.getElementById('f-butuh'), fKirim=document.getElementById('f-kirim'),
      fSalin=document.getElementById('f-salin'), fNote=document.getElementById('f-note');
  function susunPesan(){
    var nama=(fNama.value||'').trim(), lay=fLay.value, butuh=(fButuh.value||'').trim();
    if (lang === 'en') {
      if(!nama && !lay && !butuh) return 'Hello 2RC, I would like to ask about 2RC Digital Creative services.';
      var eparts=['Hello 2RC.'];
      if(nama) eparts.push('I am '+nama+'.');
      if(lay) eparts.push('I would like to order '+lay+'.');
      if(butuh) eparts.push('My needs: '+butuh);
      return eparts.join(' ');
    }
    if(!nama && !lay && !butuh) return 'Halo 2RC, saya ingin bertanya tentang layanan 2RC Digital Creative.';
    var parts=['Halo 2RC.'];
    if(nama) parts.push('Saya '+nama+'.');
    if(lay) parts.push('Saya ingin memesan '+lay+'.');
    if(butuh) parts.push('Kebutuhan saya: '+butuh);
    return parts.join(' ');
  }
  if (fKirim) fKirim.addEventListener('click', function(){
    window.open('https://wa.me/6281554034879?text='+encodeURIComponent(susunPesan()), '_blank', 'noopener');
  });
  if (fSalin) fSalin.addEventListener('click', function(){
    var teks = susunPesan();
    function done(){ if(fNote) fNote.textContent=t('jsCopied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(teks).then(done, function(){ if(fNote) fNote.textContent=t('jsCopyManual')+teks; });
    } else if (fNote) { fNote.textContent=t('jsCopyManual')+teks; }
  });

  // Footer: modal Readme dan License (tombol tutup, klik latar, dan Escape menutup)
  var lastFocus = null;
  function openModal(modal){
    if(!modal) return;
    lastFocus = document.activeElement;
    modal.hidden = false;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ modal.classList.add('show'); }); });
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }
  function closeModal(modal){
    if(!modal) return;
    modal.classList.remove('show');
    setTimeout(function(){ modal.hidden = true; }, reduced ? 0 : 260);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll('[data-modal]').forEach(function(btn){
    btn.addEventListener('click', function(){ openModal(document.getElementById(btn.getAttribute('data-modal'))); });
  });
  document.querySelectorAll('.modal').forEach(function(modal){
    modal.querySelectorAll('[data-close]').forEach(function(el){
      el.addEventListener('click', function(){ closeModal(modal); });
    });
  });
  document.addEventListener('keydown', function(ev){
    if (ev.key === 'Escape') document.querySelectorAll('.modal.show').forEach(closeModal);
  });

  var csFloat = document.getElementById('csFloat');
  if (csFloat) {
    var csPill = csFloat.querySelector('.cs-pill');
    function csSetOpen(o) {
      csFloat.classList.toggle('open', o);
      csPill.setAttribute('aria-expanded', o ? 'true' : 'false');
    }
    csPill.addEventListener('click', function() { csSetOpen(!csFloat.classList.contains('open')); });
    csFloat.querySelector('.cs-x').addEventListener('click', function() { csSetOpen(false); });
    csFloat.querySelectorAll('.cs-link').forEach(function(a) { a.addEventListener('click', function() { csSetOpen(false); }); });
    document.addEventListener('click', function(e) { if (csFloat.classList.contains('open') && !csFloat.contains(e.target)) csSetOpen(false); });
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') csSetOpen(false); });
  }

  var cdD = document.getElementById('cd-d');
  if (cdD) {
    var cdTarget = new Date('2027-01-05T23:59:59+07:00').getTime();
    var cdH = document.getElementById('cd-h');
    var cdM = document.getElementById('cd-m');
    var cdS = document.getElementById('cd-s');
    function cdIsi(el, v) { el.textContent = String(v).padStart(2, '0'); }
    function cdTick() {
      var sisa = Math.max(0, cdTarget - Date.now());
      cdIsi(cdD, Math.floor(sisa / 864e5));
      cdIsi(cdH, Math.floor(sisa / 36e5) % 24);
      cdIsi(cdM, Math.floor(sisa / 6e4) % 60);
      cdIsi(cdS, Math.floor(sisa / 1e3) % 60);
    }
    cdTick();
    setInterval(cdTick, 1000);
  }

  var menuBtn = document.querySelector('.menu-btn');
  if (menuBtn) {
    var siteHeader = document.querySelector('.site-header');
    var menuPanel = document.getElementById('menuPanel');
    function menuSetOpen(o) {
      siteHeader.classList.toggle('menu-open', o);
      menuBtn.setAttribute('aria-expanded', o ? 'true' : 'false');
    }
    menuBtn.addEventListener('click', function() { menuSetOpen(!siteHeader.classList.contains('menu-open')); });
    menuPanel.querySelectorAll('a').forEach(function(a) { a.addEventListener('click', function() { menuSetOpen(false); }); });
    document.addEventListener('click', function(e) { if (siteHeader.classList.contains('menu-open') && !menuPanel.contains(e.target) && !menuBtn.contains(e.target)) menuSetOpen(false); });
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') menuSetOpen(false); });
  }

  var csFloatEl = document.getElementById('csFloat');
  if (csFloatEl) {
    function csTerapkanStatus() {
      /* Putusan Master 3 Des 2026 18.12 WIB: CS aktif 24 jam penuh, tanpa jendela offline. */
      csFloat.classList.add('is-online');
      csFloat.classList.remove('is-offline');
    }
  csTerapkanStatus();
  }





  /* Popup Motion Director: satu video berbunyi, yang lain berhenti. */
  var modalMotion = document.getElementById('modal-motion');
  if (modalMotion) {
    modalMotion.querySelectorAll('video').forEach(function (v) {
      v.addEventListener('play', function () {
        modalMotion.querySelectorAll('video').forEach(function (o) { if (o !== v) o.pause(); });
      });
    });
  }

  /* Blok ulasan pembeli: ringkasan bintang, pengalih daftar, dan lipatan per ulasan. */
  document.querySelectorAll('.buku-ulasan').forEach(function (blok) {
    var n = parseInt(blok.getAttribute('data-n'), 10) || 0;
    var avg = parseFloat(blok.getAttribute('data-avg')) || 0;
    var avgEl = blok.querySelector('.ulasan-avg');
    var fromEl = blok.querySelector('[data-i18n="reviews_from"]');
    function segarRingkasan() {
      if (avgEl) avgEl.textContent = (lang === 'en' ? String(avg.toFixed(1)) : String(avg.toFixed(1)).replace('.', ','));
      if (fromEl) fromEl.textContent = fromEl.textContent.replace('{n}', String(n));
    }
    segarRingkasan();
    ['langId', 'langEn'].forEach(function (id) { var b = document.getElementById(id); if (b) b.addEventListener('click', function () { setTimeout(segarRingkasan, 0); }); });
    var lain = blok.querySelector('.ulasan-lain');
    var alih = blok.querySelector('.ulasan-alih');
    if (lain && alih) {
      var buka = alih.querySelector('.lbl-buka'), tutup = alih.querySelector('.lbl-tutup');
      alih.addEventListener('click', function () {
        var jadi = !lain.classList.contains('tampil');
        lain.classList.toggle('tampil', jadi);
        alih.setAttribute('aria-expanded', jadi ? 'true' : 'false');
        if (buka) buka.style.display = jadi ? 'none' : '';
        if (tutup) tutup.style.display = jadi ? '' : 'none';
      });
    }
    blok.querySelectorAll('.ulasan-item').forEach(function (item) {
      var teks = item.querySelector('.ulasan-teks.dipotong');
      var tomb = item.querySelector('.ulasan-tombol');
      if (!teks || !tomb) return;
      function ukur() { tomb.classList.toggle('ada', teks.scrollHeight > teks.clientHeight + 4); }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(ukur);
      window.addEventListener('load', ukur); ukur();
      var b2 = tomb.querySelector('.lbl-buka'), t2 = tomb.querySelector('.lbl-tutup');
      tomb.addEventListener('click', function () {
        var jadi = teks.classList.toggle('dipotong') === false;
        tomb.setAttribute('aria-expanded', jadi ? 'true' : 'false');
        if (b2) b2.style.display = jadi ? 'none' : '';
        if (t2) t2.style.display = jadi ? '' : 'none';
      });
    });
  });

  /* Perlakuan khusus buku: kartu Claude dan Muse menyala satu kali saat masuk viewport. */
  var kartuKhusus = document.querySelectorAll('.buku-khusus');
  if (kartuKhusus.length) {
    if ('IntersectionObserver' in window) {
      var kObs = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('masuk'); kObs.unobserve(en.target); } }); }, { threshold: 0.3 });
      kartuKhusus.forEach(function (k) { kObs.observe(k); });
    } else { kartuKhusus.forEach(function (k) { k.classList.add('masuk'); }); }
  }

  /* Pita Cara Kerja: gerak masuk pita + hitung naik angka volume (satu kali). */
  var ckBand = document.querySelector('.ck');
  if (ckBand) {
    var kurangiGerak = false;
    try { kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
    if (!kurangiGerak) document.documentElement.classList.add('ck-js');
    var ckJalan = false;
    function ckMasuk() {
      if (ckJalan) return; ckJalan = true;
      ckBand.classList.add('ck-masuk');
      var val = ckBand.querySelector('.ck-angka-val');
      if (val) {
        var target = parseInt(val.getAttribute('data-target'), 10) || 0;
        var fmt = function (n) { try { return n.toLocaleString(lang === 'en' ? 'en-US' : 'id-ID'); } catch (e) { return String(n); } };
        if (kurangiGerak || !('requestAnimationFrame' in window)) { val.textContent = fmt(target); return; }
        var t0 = null;
        function langkah(ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 700, 1);
          var e = 1 - Math.pow(1 - p, 3);
          val.textContent = fmt(Math.round(target * e));
          if (p < 1) window.requestAnimationFrame(langkah);
        }
        val.textContent = fmt(0);
        window.requestAnimationFrame(langkah);
      }
    }
    if ('IntersectionObserver' in window && !kurangiGerak) {
      var ckObs = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { ckMasuk(); ckObs.disconnect(); } }); }, { threshold: 0.25 });
      ckObs.observe(ckBand);
    } else { ckMasuk(); }
  }

  /* Pemandu pilih paket Harga (paket UI/UX C2): sorot kartu cocok, tanpa menyembunyikan. */
  var pchip=[].slice.call(document.querySelectorAll('.pchip[data-audiens]'));
  if(pchip.length){
    var kartuAud=[].slice.call(document.querySelectorAll('#harga article.paket'));
    function pemanduBersih(){ kartuAud.forEach(function(k){ k.classList.remove('paket-cocok'); });
      pchip.forEach(function(c){ c.classList.toggle('aktif', c.getAttribute('data-audiens')===''); }); }
    pchip.forEach(function(chip){ chip.addEventListener('click', function(){
      var nilai=chip.getAttribute('data-audiens');
      if(!nilai || chip.classList.contains('aktif')){ pemanduBersih(); return; }
      pchip.forEach(function(c){ c.classList.toggle('aktif', c===chip); });
      var pertama=null;
      kartuAud.forEach(function(k){ var cocok=(k.getAttribute('data-audiens')||'').split(' ').indexOf(nilai)>-1;
        k.classList.toggle('paket-cocok', cocok); if(cocok && !pertama) pertama=k; });
      if(pertama){ var rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        pertama.scrollIntoView({behavior: rm?'auto':'smooth', block:'start'}); }
    }); });
  }

  /* Filter kategori Portofolio (paket UI/UX B2): sorot cocok, redupkan lain, tanpa menyembunyikan. */
  var fchip=[].slice.call(document.querySelectorAll('.fchip[data-kat]'));
  if(fchip.length){
    var karya=[].slice.call(document.querySelectorAll('#portofolio article.work'));
    fchip.forEach(function(chip){ chip.addEventListener('click', function(){
      var nilai=chip.getAttribute('data-kat');
      var ulang=!nilai || chip.classList.contains('aktif');
      fchip.forEach(function(c){ c.classList.toggle('aktif', ulang ? c.getAttribute('data-kat')==='' : c===chip); });
      karya.forEach(function(k){ if(ulang){ k.classList.remove('pf-cocok','pf-redup'); }
        else { var cocok=k.getAttribute('data-cat')===nilai; k.classList.toggle('pf-cocok', cocok); k.classList.toggle('pf-redup', !cocok); } });
    }); });
  }

  /* Lightbox Koleksi Konsep Logo (paket UI/UX B1). */
  var modalLogo = document.getElementById('modal-logo');
  if (modalLogo) {
    var mlImg = modalLogo.querySelector('.ml-img'), mlNama = modalLogo.querySelector('.ml-nama'), mlWa = modalLogo.querySelector('.ml-wa');
    document.querySelectorAll('#koleksi-logo .logo-box').forEach(function(box){
      function buka(){
        var card = box.closest('article'); if(!card) return;
        var img = box.querySelector('img'), nama = card.querySelector('h3');
        if(img){ mlImg.src = img.getAttribute('src'); mlImg.alt = img.getAttribute('alt') || ''; }
        var n = nama ? nama.textContent.trim() : '';
        mlNama.textContent = n;
        var teks = (lang === 'en')
          ? 'Hello 2RC, I would like to order a logo like the ' + n + ' concept from the Logo Concept Collection.'
          : 'Halo 2RC, saya ingin memesan logo seperti konsep ' + n + ' dari Koleksi Konsep Logo.';
        mlWa.setAttribute('href', 'https://wa.me/6281554034879?text=' + encodeURIComponent(teks));
        openModal(modalLogo);
      }
      box.addEventListener('click', buka);
      box.addEventListener('keydown', function(ev){ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); buka(); } });
    });
  }

  /* Buku Digital: galeri set lengkap per buku; thumbnail membuka lightbox. */
  var modalGaleri = document.getElementById('modal-galeri');
  if (modalGaleri) {
    var gImg = modalGaleri.querySelector('.gal-besar'), gKet = modalGaleri.querySelector('.gal-ket');
    var ID_KET = {k527:'Mockup',k528:'Sampul',k529:'Janji Hasil',k530:'Daftar Isi',k531:'Cuplikan Isi',k532:'Untuk Siapa',k533:'Isi Paket',k534:'Cara Terima',k535:'Tentang 2RC',k536:'Harga'};
    document.querySelectorAll('#buku .gal-thumb').forEach(function(th){
      th.addEventListener('click', function(){
        var kunci = th.getAttribute('data-kunci');
        var ket = (lang === 'en' && EN[kunci]) ? EN[kunci] : (ID_KET[kunci] || '');
        gImg.src = th.getAttribute('data-besar');
        gImg.alt = ket;
        gKet.textContent = (th.getAttribute('data-buku') || '') + (ket ? ' · ' + ket : '');
        openModal(modalGaleri);
      });
    });
  }

  /* Testimoni: potong tampilan saja, teks utuh tetap di DOM (paket UI/UX C3). */
  var bacaBtns=[].slice.call(document.querySelectorAll('#testimoni .baca'));
  if(bacaBtns.length){
    function bacaUkur(){ bacaBtns.forEach(function(btn){ var q=btn.parentElement.querySelector('blockquote'); if(!q) return;
      q.classList.add('dipotong'); btn.hidden = !(q.scrollHeight > q.clientHeight + 4); }); }
    bacaBtns.forEach(function(btn){ btn.addEventListener('click', function(){
      var q=btn.parentElement.querySelector('blockquote'); if(!q) return;
      var buka=q.classList.toggle('dipotong')===false;
      btn.setAttribute('aria-expanded', buka?'true':'false');
      btn.querySelector('.baca-buka').hidden=buka; btn.querySelector('.baca-tutup').hidden=!buka;
    }); });
    bacaUkur();
    window.addEventListener('load', bacaUkur);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(bacaUkur);
  }
})();
