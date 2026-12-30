export type NewsTag =
  | 'Competition'
  | 'World Finals'
  | 'Regional'
  | 'CCPC'
  | 'Local'
  | 'Training'
  | 'Announcement'
  | 'Community';

export interface NewsPhoto {
  /** Path under public/, e.g. "/news/acm-hk-2024-01.webp". */
  src: string;
  alt: string;
  caption?: string;
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  tags: NewsTag[];
  excerpt: string;
  featured?: boolean;
  /** Author credited on the article, e.g. "HKU CPC" or "HKU Provincists". */
  author: string;
  host?: string;
  links?: { label: string; href: string }[];
  body: string[];
  photos?: NewsPhoto[];
}

export const posts: Post[] = [
  {
    slug: 'nanchang-regional-2026',
    host: 'Jiangxi Normal University',
    title: 'sysmss_hku takes bronze in Nanchang',
    date: '2026-12-20',
    displayDate: '20 Dec 2026',
    author: 'HKU CPC',
    tags: ['Competition', 'Regional'],
    excerpt:
      'sysmss_hku finishes 133rd for bronze at the 51st ICPC Asia Nanchang Regional.',
    body: [
      'HKU added a bronze medal at the 51st ICPC Asia Nanchang Regional on 19–20 December. The contest was hosted by Jiangxi Normal University.',
      '[sysmss_hku](/people/2026-sysmss-hku/) finished 133rd for bronze.',
      'The result adds to a season of medals across Xi’an, Chengdu, Nanjing, Jingzhou and Shanghai.',
    ],
    photos: [
      {
        src: '/news/nanchang-regional-2026-01.webp',
        alt: 'HKU team sysmss_hku holding their team board in front of the 51st ICPC Asia Nanchang Regional Contest banner',
        caption: 'sysmss_hku at the 51st ICPC Asia Nanchang Regional.',
      },
    ],
  },
  {
    slug: 'shanghai-regional-2026',
    host: 'Shanghai University',
    title: 'Hot Kpop Union takes silver in Shanghai',
    date: '2026-12-06',
    displayDate: '6 Dec 2026',
    author: 'HKU CPC',
    tags: ['Competition', 'Regional'],
    excerpt:
      'Hot Kpop Union finishes 42nd for silver at the 51st ICPC Asia Shanghai Regional.',
    body: [
      'HKU added a silver medal at the 51st ICPC Asia Shanghai Regional on 5–6 December. The contest was hosted by Shanghai University.',
      '[Hot Kpop Union](/people/2026-hot-kpop-union-a/) finished 42nd for silver.',
      'The result follows a season of medals across Xi’an, Chengdu, Nanjing and Jingzhou.',
    ],
  },
  {
    slug: 'ccpc-jingzhou-2026',
    host: 'Yangtze University and Wuhan University',
    title: 'HKU returns to CCPC with silver and bronze in Jingzhou',
    date: '2026-11-15',
    displayDate: '15 Nov 2026',
    author: 'HKU CPC',
    tags: ['Competition', 'CCPC'],
    excerpt:
      'Beginner Sophomore Team 0 wins silver and RIA takes bronze at the 12th CCPC Jingzhou, marking HKU’s return to the main CCPC series.',
    body: [
      'HKU returned to the China Collegiate Programming Contest at the 12th CCPC Jingzhou on 14–15 November, hosted by Yangtze University and Wuhan University, earning one silver and one bronze medal.',
      '[Beginner Sophomore Team 0](/people/2026-beginner-sophomore-team-0/) finished 55th for silver, while [RIA](/people/2026-ria/) took bronze in 178th.',
      'HKU CPC thanks the Foreign Affairs Office of Jingzhou Municipal People’s Government for its warm reception and support.',
      '## Back in the CCPC',
      'The result marks HKU’s first appearance in the main CCPC series since the 2018–19 season, when GMT+7 won gold and finished 5th at the CCPC Final in Shenzhen. HKU also entered the 2022 CCPC for Girls, where [不要指望我们](/people/2022-bu-yao-zhi-wang-wo-men/) won bronze in 116th. After several years away from the main series, HKU squads are competing in the CCPC again.',
    ],
    photos: [
      {
        src: '/news/ccpc-jingzhou-2026-01.webp',
        alt: 'HKU teams in front of the 12th China Collegiate Programming Contest Jingzhou banner',
        caption: 'HKU at the 12th CCPC Jingzhou.',
      },
    ],
  },
  {
    slug: 'nanjing-regional-2026',
    host: 'Nanjing University of Aeronautics and Astronautics',
    title: 'HKU takes silver and bronze in Nanjing',
    date: '2026-11-08',
    displayDate: '8 Nov 2026',
    author: 'HKU CPC',
    tags: ['Competition', 'Regional'],
    excerpt:
      'A wine still dominates the tomb wins silver and WeShowSpeed takes bronze at the 51st ICPC Asia Nanjing Regional.',
    body: [
      'HKU added two medals at the 51st ICPC Asia Nanjing Regional on 7–8 November. The contest was hosted by Nanjing University of Aeronautics and Astronautics.',
      '[A wine still dominates the tomb](/people/2026-a-wine-still-dominates-the-tomb/) finished 63rd for silver, while [WeShowSpeed](/people/2026-weshowspeed/) took bronze in 190th.',
      'The results follow the season’s Chengdu and Xi’an regionals, where HKU won six medals across the two contests.',
    ],
    photos: [
      {
        src: '/news/nanjing-regional-2026-01.webp',
        alt: 'HKU teams in front of the 51st ICPC Asia Nanjing Regional Contest banner',
        caption: 'HKU at the 51st ICPC Asia Nanjing Regional.',
      },
    ],
  },
  {
    slug: 'new-website-2026',
    title: 'The new HKU CPC website is live',
    date: '2026-11-01',
    displayDate: '1 Nov 2026',
    author: 'HKU CPC',
    tags: ['Announcement', 'Community'],
    featured: true,
    excerpt:
      'A new home for the community’s record, people and joining information. The original site remains online as an archive.',
    body: [
      'The HKU Competitive Programming Community has a new website. It brings the contest record, season-by-season squads, member profiles and joining information into one place.',
      '## What is here',
      'The [People](/people/) section lists every recorded squad from 1990–91 to 2026–27, with coordinators, coaches and contestants. [Achievements](/achievements/) covers ICPC World Finals, regional and local results, including the 1990–91 Hong Kong title.',
      'The [Join](/join/) section explains how to subscribe to the community channels, attend an info session, take the selection contest and start training.',
      '## The original site',
      'The previous site remains online as an archive and is still available at the address below.',
    ],
    links: [
      {
        label: 'Visit the original site',
        href: 'https://i.cs.hku.hk/~provinci/',
      },
    ],
  },
  {
    slug: 'chengdu-regional-2026',
    host: 'University of Electronic Science and Technology of China',
    title: 'HKU adds three medals in Chengdu',
    date: '2026-10-25',
    displayDate: '25 Oct 2026',
    author: 'HKU CPC',
    tags: ['Competition', 'Regional'],
    excerpt:
      'Team name ddl today and Hot Kpop Union take silver, while A wine still dominates the tomb earns bronze at the 51st ICPC Asia Chengdu Regional.',
    body: [
      'HKU added three more medals at the 51st ICPC Asia Chengdu Regional on 24–25 October. The contest was hosted by the University of Electronic Science and Technology of China.',
      '[Team name ddl today](/people/2026-team-name-ddl-today/) finished 41st for silver, [Hot Kpop Union](/people/2026-hot-kpop-union-b/) finished 43rd for silver, and [A wine still dominates the tomb](/people/2026-a-wine-still-dominates-the-tomb/) took bronze in 137th.',
      'The Chengdu result follows three medals at the Xi’an Regional the previous weekend, giving HKU six regional medals from the two contests.',
    ],
  },
  {
    slug: 'xian-regional-2026',
    host: 'Northwestern Polytechnical University',
    title: 'HKU takes three medals in Xi’an',
    date: '2026-10-18',
    displayDate: '18 Oct 2026',
    author: 'HKU CPC',
    tags: ['Competition', 'Regional'],
    excerpt:
      'Team name ddl today wins silver, with sysmss_hku and WeShowSpeed taking bronze at the 51st ICPC Asia Xi’an Regional.',
    body: [
      'HKU opened its 2026–27 regional campaign with three medals at the 51st ICPC Asia Xi’an Regional on 17–18 October. The contest was hosted by Northwestern Polytechnical University.',
      '[Team name ddl today](/people/2026-team-name-ddl-today/) finished 90th for silver, [sysmss_hku](/people/2026-sysmss-hku/) took bronze in 155th, and [WeShowSpeed](/people/2026-weshowspeed/) took bronze in 161st.',
      'The result gives HKU one silver and two bronze medals from the first regional weekend of the season.',
    ],
    photos: [
      {
        src: '/news/xian-regional-2026-01.webp',
        alt: 'HKU teams in front of the 2026 ICPC Asia Xi’an Regional Contest banner',
        caption: 'HKU at the 51st ICPC Asia Xi’an Regional.',
      },
    ],
  },
  {
    slug: 'acm-hk-2026',
    title: 'Team name ddl today takes third at the ACM-HK Programming Contest 2026',
    date: '2026-06-14',
    displayDate: '14 Jun 2026',
    author: 'HKU Provincists',
    tags: ['Competition', 'Local'],
    excerpt:
      'Team name ddl today finished 3rd at the ACM-HK Programming Contest 2026.',
    body: [
      'Congratulations to HKU team “Team name ddl today” for winning 3rd place at the ACM-HK Programming Contest 2026!',
    ],
    photos: [
      {
        src: '/news/acm-hk-2026-01.webp',
        alt: 'Team name ddl today and teammates in front of the ACM-HK Programming Contest scoreboard',
        caption: 'Team name ddl today at the ACM-HK Programming Contest 2026.',
      },
    ],
  },
  {
    slug: 'regional-contests-2025-26',
    title: 'HKU teams win six medals across the 2025–26 regionals',
    date: '2026-02-10',
    displayDate: '10 Feb 2026',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt:
      'The regional season closed with one gold, three silver and two bronze medals for HKU.',
    body: [
      'The regional contests of academic year 2025–26 have finished. Congratulations to the HKU teams, who won a total of 1 gold medal, 3 silver medals and 2 bronze medals!',
    ],
    photos: [
      {
        src: '/news/regional-contests-2025-26-01.webp',
        alt: 'HKU teams at the 50th ICPC Asia Nanjing Regional',
        caption: 'HKU at the 50th ICPC Asia Nanjing Regional.',
      },
      {
        src: '/news/regional-contests-2025-26-02.webp',
        alt: 'HKU teams at the 50th ICPC Asia Shanghai Regional',
        caption: 'HKU at the 50th ICPC Asia Shanghai Regional.',
      },
    ],
  },
  {
    slug: 'world-finals-2025-baku',
    title: 'Hot Kpop Union finishes 40th at the 49th ICPC World Finals',
    date: '2025-09-07',
    displayDate: '7 Sep 2025',
    author: 'HKU Provincists',
    tags: ['Competition', 'World Finals'],
    excerpt:
      'HKU competed at the 49th ICPC World Finals in Baku, Azerbaijan, finishing 40th.',
    body: [
      'Congratulations to the HKU team for their impressive performance at the 49th International Collegiate Programming Contest (ICPC) World Finals, held on 1–4 September 2025 in Baku, Azerbaijan!',
      'Hot Kpop Union finished 40th and received a Certificate of Achievement.',
    ],
    photos: [
      {
        src: '/news/world-finals-2025-baku-01.webp',
        alt: 'HKU team at the 49th ICPC World Finals in Baku',
        caption: 'Hot Kpop Union at the 49th ICPC World Finals.',
      },
      {
        src: '/news/world-finals-2025-baku-02.webp',
        alt: 'Certificate of Achievement for 40th place at the 49th ICPC World Finals',
        caption: 'Certificate of Achievement: 40th place.',
      },
    ],
  },
  {
    slug: 'acm-hk-2025',
    title: 'Hot Kpop Union wins the ACM-HK Programming Contest 2025',
    date: '2025-06-07',
    displayDate: '7 Jun 2025',
    author: 'HKU Provincists',
    tags: ['Competition', 'Local'],
    excerpt: 'Hot Kpop Union took the championship at the ACM-HK Programming Contest 2025.',
    body: [
      'A big thumbs up to HKU team “Hot Kpop Union” for winning the championship at the ACM-HK Programming Contest 2025!',
      '> Perhaps they were too excited that they forgot to take a photo...',
    ],
  },
  {
    slug: 'regional-contests-2024-25',
    title: 'Four HKU teams win eight medals across the 2024–25 regionals',
    date: '2024-12-31',
    displayDate: '31 Dec 2024',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt:
      'HKU closed the 2024–25 regional season with two gold, one silver and five bronze medals, and Hot Kpop Union advanced to the 49th World Finals.',
    body: [
      'The regional contests of academic year 2024–25 have finished. Congratulations to the 4 teams from HKU, who won a total of 2 gold medals, 1 silver medal and 5 bronze medals!',
      'Hot Kpop Union also advanced to the 49th World Finals.',
    ],
    photos: [
      {
        src: '/news/regional-contests-2024-25-01.webp',
        alt: 'HKU teams at the 49th ICPC Asia Nanjing Regional',
        caption: 'HKU at the 49th ICPC Asia Nanjing Regional.',
      },
      {
        src: '/news/regional-contests-2024-25-02.webp',
        alt: 'HKU teams at the 49th ICPC Asia Hangzhou Regional',
        caption: 'HKU at the 49th ICPC Asia Hangzhou Regional.',
      },
    ],
  },
  {
    slug: 'acm-hk-2024',
    title: 'Cargo, Run! takes third place at the ACM-HK Programming Contest 2024',
    date: '2024-06-08',
    displayDate: '8 Jun 2024',
    author: 'HKU Provincists',
    tags: ['Competition', 'Local'],
    host: 'The Hong Kong Polytechnic University',
    excerpt:
      'Team Cargo, Run! won the 3rd Place Team Award at the ACM-HK Programming Contest 2024 at PolyU.',
    body: [
      'A big thumbs up to HKU team “Cargo, Run!” for winning the 3rd Place Team Award at the ACM-HK Programming Contest 2024, held at PolyU on 8 June 2024.',
    ],
    photos: [
      {
        src: '/news/acm-hk-2024-01.webp',
        alt: 'HKU team Cargo, Run! holding certificates in front of the scoreboard at the ACM-HK Programming Contest 2024',
        caption: 'Cargo, Run! at PolyU.',
      },
      {
        src: '/news/acm-hk-2024-02.webp',
        alt: 'ACM Hong Kong Chapter winner certificate for Cargo, Run!, 3rd Place Team at the ACM-HK Programming Contest 2024',
        caption: '3rd Place Team certificate.',
      },
    ],
  },
  {
    slug: 'world-finals-2024-luxor',
    title: 'HKU finishes 36th at the 47th ICPC World Finals',
    date: '2024-04-20',
    displayDate: '20 Apr 2024',
    author: 'HKU Provincists',
    tags: ['Competition', 'World Finals'],
    excerpt:
      'Team I am not in danger. I am the danger. finished 36th at the 47th ICPC World Finals in Luxor, Egypt.',
    body: [
      'Congratulations to the HKU team for their impressive performance at the 47th International Collegiate Programming Contest (ICPC) World Finals, held on 14–19 April 2024 in Luxor, Egypt!',
      'The HKU team, named “I am not in danger. I am the danger.”, finished 36th at the finals. It had ranked 5th among 296 universities in Asia East and was one of the 16 teams that secured a ticket for the World Finals — the second time in the past decade that an HKU team had advanced to the ICPC World Finals.',
    ],
    photos: [
      {
        src: '/news/world-finals-2024-luxor-01.webp',
        alt: 'HKU team at their desk at the 47th ICPC World Finals in Luxor',
        caption: 'I am not in danger. I am the danger. at the 47th ICPC World Finals.',
      },
      {
        src: '/news/world-finals-2024-luxor-02.webp',
        alt: 'Certificate of Achievement for 36th place at the 47th ICPC World Finals',
        caption: 'Certificate of Achievement: 36th place.',
      },
    ],
  },
  {
    slug: 'regional-contests-2023-24',
    title: 'HKU teams win nine medals across the 2023–24 regionals',
    date: '2024-01-15',
    displayDate: '15 Jan 2024',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt:
      'The 2023–24 regional season brought an outstanding local team award, two gold, two silver and five bronze medals.',
    body: [
      'The regional contests of academic year 2023–24 have finished. Congratulations to the 4 teams from HKU, who won 1 outstanding local team award, 2 gold medals, 2 silver medals and 5 bronze medals!',
    ],
    photos: [
      {
        src: '/news/regional-contests-2023-24-01.webp',
        alt: 'Two HKU students on the contest floor at the 2023 East Continent Final in Shanghai',
        caption: 'HKU on the contest floor.',
      },
      {
        src: '/news/regional-contests-2023-24-02.webp',
        alt: 'Team Better rua turtle at their desk with balloons at the 2023 East Continent Final',
        caption: 'Better rua turtle, silver medallists.',
      },
    ],
  },
  {
    slug: 'acm-hk-2022',
    title: 'The Sorting Hat says we belong to Azkaban defends first runner-up at ACM-HK 2022',
    date: '2022-06-26',
    displayDate: '26 Jun 2022',
    author: 'HKU Provincists',
    tags: ['Competition', 'Local'],
    host: 'The Chinese University of Hong Kong',
    excerpt:
      'The team solved 4 of 7 problems at the ACM-HK Programming Contest 2022 at CUHK, again taking first runner-up.',
    body: [
      'The ACM-HK Programming Contest returned to normal this year, held at The Chinese University of Hong Kong on 26 June 2022.',
      'Team “The Sorting Hat says we belong to Azkaban” solved 4 problems out of 7, again “defending” HKU’s first runner-up position, and were the first to solve problem C.',
    ],
    links: [
      {
        label: 'Final standing (PDF)',
        href: 'https://appsrv.cse.cuhk.edu.hk/~acmhk/contest/2022/Scoreboard-ACMHK2022.pdf',
      },
    ],
    photos: [
      {
        src: '/news/acm-hk-2022-01.webp',
        alt: 'HKU team working at computers during the ACM-HK Programming Contest 2022',
        caption: 'The Sorting Hat says we belong to Azkaban at work.',
      },
      {
        src: '/news/acm-hk-2022-02.webp',
        alt: 'The HKU team and their coach holding certificates in front of the ACM-HK Programming Contest 2022 banner',
        caption: 'The Sorting Hat says we belong to Azkaban with their certificates.',
      },
    ],
  },
  {
    slug: 'ec-final-2018-xian',
    title: '^^rising hairline^^ wins gold at the 2018 East Continent Final',
    date: '2018-12-19',
    displayDate: '19 Dec 2018',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt: 'The team solved 5 of 12 problems to rank 32nd among 382 teams in Xi’an.',
    body: [
      'Team “^^rising hairline^^” won a gold medal at the ACM-ICPC Asia East Continent Final on 16 December by solving 5 problems out of 12. They ranked 32nd among 382 teams.',
      'Thanks for their hard work, and congratulations on their achievement!',
    ],
    photos: [
      {
        src: '/news/ec-final-2018-xian-01.webp',
        alt: 'Team ^^rising hairline^^ at the East Continent Final in Xi’an',
        caption: '^^rising hairline^^, gold medallists.',
      },
    ],
  },
  {
    slug: 'ccpc-finals-2018-shenzhen',
    title: 'GMT+7 wins gold at the 2018 CCPC Final in Shenzhen',
    date: '2018-11-28',
    displayDate: '28 Nov 2018',
    author: 'HKU Provincists',
    tags: ['Competition', 'CCPC'],
    excerpt:
      'In HKU’s first CCPC appearance, GMT+7 solved 7 of 12 problems, ranked 5th among 114 teams and won gold.',
    body: [
      'The China Collegiate Programming Contest (CCPC) Finals 2018 was held at Harbin Institute of Technology (Shenzhen) on 25 November. HKU was invited to the CCPC for the first time.',
      'Team “GMT+7” solved 7 out of 12 problems, ranked 5th out of 114 teams and won a gold medal. Congratulations!',
    ],
    links: [{ label: 'CCPC Finals 2018 report', href: 'https://ccpc.io/post/163' }],
    photos: [
      {
        src: '/news/ccpc-finals-2018-shenzhen-01.webp',
        alt: 'Team GMT+7 holding balloons at the CCPC Final in Shenzhen',
        caption: 'GMT+7, gold medallists.',
      },
    ],
  },
  {
    slug: 'nanjing-regional-2018',
    title: '^^rising hairline^^ takes silver in Nanjing',
    date: '2018-10-17',
    displayDate: '17 Oct 2018',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt: 'The team solved 5 of 13 problems for a silver medal at the 43rd ICPC Asia Nanjing Regional.',
    body: [
      'Team “^^rising hairline^^” solved 5 out of 13 challenging problems and won a silver medal at the ACM-ICPC Asia Nanjing Regional Contest on 14 October. Great job!',
    ],
    photos: [
      {
        src: '/news/nanjing-regional-2018-01.webp',
        alt: 'Team ^^rising hairline^^ holding balloons at the Nanjing regional contest',
        caption: '^^rising hairline^^, silver medallists.',
      },
    ],
  },
  {
    slug: 'acm-hk-2018',
    title: '--Div3 Borderline-- defends first runner-up at ACM-HK 2018',
    date: '2018-07-09',
    displayDate: '9 Jul 2018',
    author: 'HKU Provincists',
    tags: ['Competition', 'Local'],
    host: 'City University of Hong Kong',
    excerpt:
      'The team solved 6 of 7 problems at the ACM-HK Programming Contest 2018 at City University of Hong Kong.',
    body: [
      'This year’s ACM-HK Programming Contest was held at City University of Hong Kong on 23 June. Team “--Div3 Borderline--” solved 6 problems out of 7, “defending” HKU’s first runner-up position.',
      'Thanks to Haley Kwok from “--Div3 Borderline--”, who shared the team’s solutions to the contest problems.',
    ],
    photos: [
      {
        src: '/news/acm-hk-2018-01.webp',
        alt: 'Team --Div3 Borderline-- with balloons at the ACM-HK Programming Contest 2018',
        caption: '--Div3 Borderline--.',
      },
      {
        src: '/news/acm-hk-2018-02.webp',
        alt: 'Team --Div3 Borderline-- receiving their award on stage',
        caption: 'First runner-up.',
      },
    ],
  },
  {
    slug: 'ec-league-final-2017-shanghai',
    title: 'Aha! takes silver at the 2017 East Continent League Final',
    date: '2017-12-25',
    displayDate: '25 Dec 2017',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt: 'Aha! solved 8 of 13 problems at the Shanghai final to win a silver medal.',
    body: [
      'At the East Continent League Final held by Shanghai University in Shanghai on 17 December, team “Aha!” solved 8 problems out of 13, winning a silver medal. Congratulations!',
      'Can you outperform them and advance to the World Final next year?',
    ],
    photos: [
      {
        src: '/news/ec-league-final-2017-shanghai-01.webp',
        alt: 'Team Aha! at the East Continent League Final in Shanghai',
        caption: 'Aha!, silver medallists.',
      },
    ],
  },
  {
    slug: 'hong-kong-regional-2017',
    title: 'Aha! wins silver at the 2017 Hong Kong Regional',
    date: '2017-12-03',
    displayDate: '3 Dec 2017',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt: 'Hosted by PolyU, the team solved 9 of 11 problems for a silver medal.',
    body: [
      'At the Hong Kong Regional Contest held by PolyU, team “Aha!” solved 9 problems out of 11, winning a silver medal. Congratulations!',
    ],
    photos: [
      {
        src: '/news/hong-kong-regional-2017-01.webp',
        alt: 'Team Aha! holding balloons at the Hong Kong Regional',
        caption: 'Aha! at PolyU.',
      },
      {
        src: '/news/hong-kong-regional-2017-02.webp',
        alt: 'Team Aha! on stage at the Hong Kong Regional award ceremony',
        caption: 'Aha! on stage.',
      },
    ],
  },
  {
    slug: 'regional-contests-2017',
    title: 'Aha!, Too young to AC and Turtle Racer medal across the 2017 regionals',
    date: '2017-11-17',
    displayDate: '17 Nov 2017',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt:
      'HKU teams won gold in Xi’an, silver in Xi’an and Qingdao, and bronze in Qingdao.',
    body: [
      'HKU teams performed excellently at the ACM-ICPC Asia Regional Contests 2017. Team “Aha!” won a gold medal in Xi’an; team “Too young to AC” won a silver medal in Xi’an and a bronze medal in Qingdao; team “Turtle Racer” won a silver medal in Qingdao. Congratulations!',
    ],
    photos: [
      {
        src: '/news/regional-contests-2017-01.webp',
        alt: 'Team Aha! at the Xi’an regional contest',
        caption: 'Aha! at the Xi’an site.',
      },
      {
        src: '/news/regional-contests-2017-02.webp',
        alt: 'Team Too young to AC at the Xi’an regional contest',
        caption: 'Too young to AC at the Xi’an site.',
      },
      {
        src: '/news/regional-contests-2017-03.webp',
        alt: 'Team Too young to AC at the Qingdao regional contest',
        caption: 'Too young to AC at the Qingdao site.',
      },
      {
        src: '/news/regional-contests-2017-04.webp',
        alt: 'Team Turtle Racer at the Qingdao regional contest',
        caption: 'Turtle Racer at the Qingdao site.',
      },
    ],
  },
  {
    slug: 'acm-hk-2015',
    title: 'BIG BOSS defends the Hong Kong local title',
    date: '2015-06-30',
    displayDate: '30 Jun 2015',
    author: 'HKU Provincists',
    tags: ['Competition', 'Local'],
    excerpt:
      'BIG BOSS defended the championship at the local contest, with HKU Beta and Bombers also performing well.',
    body: [
      'Team “BIG BOSS” defended the championship at the local contest! Teams “HKU Beta” and “Bombers” also performed well.',
      'Congratulations, and thanks for your hard work!',
    ],
  },
  {
    slug: 'acm-hk-2014',
    title: 'BIG BOSS wins the Hong Kong local contest',
    date: '2014-06-30',
    displayDate: '30 Jun 2014',
    author: 'HKU Provincists',
    tags: ['Competition', 'Local'],
    excerpt: 'BIG BOSS won the local contest, with IT Genius and Godzilla also performing well.',
    body: [
      'HKU teams performed excellently at the Hong Kong local contest. Team BIG BOSS won the championship, and IT Genius and Godzilla also performed well. Congratulations to them!',
    ],
  },
  {
    slug: 'regional-contests-2012',
    title: 'GMT wins Hanoi and Azureus finishes fourth in Jakarta',
    date: '2012-12-03',
    displayDate: '3 Dec 2012',
    author: 'HKU Provincists',
    tags: ['Competition', 'Regional'],
    excerpt:
      'At the 2012 ACM-ICPC Asia regionals, GMT won the Hanoi site, IT Genius finished 3rd, and Azureus came 4th in Jakarta.',
    body: [
      'HKU teams performed excellently at the ACM-ICPC Asia Regional Contests 2012. At the Jakarta site, Azureus finished 4th. At the Hanoi site, GMT won the championship, IT Genius ranked 3rd, and Sisyphus also performed well. Congratulations to them!',
    ],
    photos: [
      {
        src: '/news/regional-contests-2012-01.webp',
        alt: 'HKU teams and supporters gathered outside the contest venue in Hanoi',
        caption: 'HKU teams in Hanoi.',
      },
      {
        src: '/news/regional-contests-2012-02.webp',
        alt: 'Team GMT receiving the champion award on stage at the closing ceremony in Hanoi',
        caption: 'Champion team GMT.',
      },
      {
        src: '/news/regional-contests-2012-03.webp',
        alt: 'Team GMT holding the trophy and certificate in front of the Hanoi contest banner',
        caption: 'GMT, champions.',
      },
      {
        src: '/news/regional-contests-2012-04.webp',
        alt: 'Team IT Genius in front of the Hanoi contest banner',
        caption: 'IT Genius, 3rd place.',
      },
      {
        src: '/news/regional-contests-2012-05.webp',
        alt: 'Team Sisyphus in front of the Hanoi contest banner',
        caption: 'Sisyphus.',
      },
      {
        src: '/news/regional-contests-2012-06.webp',
        alt: 'Team Azureus on stage at the Jakarta regional contest',
        caption: 'Azureus, 4th place.',
      },
    ],
  },
];

export const featuredPost = posts.find((post) => post.featured) ?? posts[0];
