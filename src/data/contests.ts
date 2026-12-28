import { achievements, type Achievement, type Category } from './achievements';
import { posts, type Post } from './news';

export interface ContestPhoto {
  /** Path under public/, e.g. "/contests/2026-nanchang-regional-01.webp". */
  src: string;
  alt: string;
  caption?: string;
}

export interface Contest {
  slug: string;
  year: number;
  name: string;
  date?: string;
  category: Category;
  rows: Achievement[];
  photos: ContestPhoto[];
  news: Post[];
  boardUrl?: string;
}

interface ContestDetails {
  year: number;
  contest: string;
  boardUrl?: string;
  photos?: ContestPhoto[];
  newsSlugs?: string[];
}

/**
 * Optional contest metadata keyed by the exact year and contest name used in
 * achievements.ts. Contests without an entry still get a page generated from
 * their results; photos, news and board links are simply omitted.
 */
export const contestDetails: ContestDetails[] = [
  {
    year: 2026,
    contest: '51st ICPC Asia Nanchang Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/51st/nanchang',
    newsSlugs: ['nanchang-regional-2026'],
  },
  {
    year: 2026,
    contest: '51st ICPC Asia Shanghai Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/51st/shanghai',
    newsSlugs: ['shanghai-regional-2026'],
  },
  {
    year: 2026,
    contest: '12th CCPC Jingzhou',
    boardUrl: 'https://xcpcio.com/board/ccpc/12th/jingzhou',
    newsSlugs: ['ccpc-jingzhou-2026'],
  },
  {
    year: 2026,
    contest: '51st ICPC Asia Nanjing Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/51st/nanjing',
    newsSlugs: ['nanjing-regional-2026'],
  },
  {
    year: 2026,
    contest: '51st ICPC Asia Chengdu Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/51st/chengdu',
    newsSlugs: ['chengdu-regional-2026'],
  },
  {
    year: 2026,
    contest: '51st ICPC Asia Xi’an Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/51st/xian',
    newsSlugs: ['xian-regional-2026'],
  },
  {
    year: 2025,
    contest: '50th ICPC Asia East Continent Final, Hangzhou',
    boardUrl: 'https://xcpcio.com/board/icpc/50th/ecfinal',
    newsSlugs: ['regional-contests-2025-26'],
  },
  {
    year: 2025,
    contest: '50th ICPC Asia Hong Kong Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/50th/hongkong',
    newsSlugs: ['regional-contests-2025-26'],
  },
  {
    year: 2025,
    contest: '50th ICPC Asia Shanghai Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/50th/shanghai',
    newsSlugs: ['regional-contests-2025-26'],
    photos: [
      {
        src: '/contests/icpc-asia-shanghai-regional-2025-01.webp',
        alt: 'HKU teams at the 50th ICPC Asia Shanghai Regional',
        caption: 'HKU at the 50th ICPC Asia Shanghai Regional.',
      },
    ],
  },
  {
    year: 2025,
    contest: '50th ICPC Asia Nanjing Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/50th/nanjing',
    newsSlugs: ['regional-contests-2025-26'],
    photos: [
      {
        src: '/contests/icpc-asia-nanjing-regional-2025-01.webp',
        alt: 'HKU teams at the 50th ICPC Asia Nanjing Regional',
        caption: 'HKU at the 50th ICPC Asia Nanjing Regional.',
      },
    ],
  },
  {
    year: 2025,
    contest: 'ACM-HK Programming Contest',
    newsSlugs: ['acm-hk-2026'],
    photos: [
      {
        src: '/contests/acm-hk-programming-contest-2025-01.webp',
        alt: 'Team name ddl today and teammates in front of the ACM-HK Programming Contest scoreboard',
        caption: 'Team name ddl today at the ACM-HK Programming Contest 2026.',
      },
    ],
  },
  {
    year: 2024,
    contest: '49th ICPC World Finals, Baku, Azerbaijan',
    boardUrl: 'https://xcpcio.com/board/icpc/49th/world-finals',
    newsSlugs: ['world-finals-2025-baku'],
    photos: [
      {
        src: '/contests/icpc-world-finals-baku-azerbaijan-2024-01.webp',
        alt: 'HKU team at the 49th ICPC World Finals in Baku',
        caption: 'Hot Kpop Union at the 49th ICPC World Finals.',
      },
      {
        src: '/contests/icpc-world-finals-baku-azerbaijan-2024-02.webp',
        alt: 'Certificate of Achievement for 40th place at the 49th ICPC World Finals',
        caption: 'Certificate of Achievement: 40th place.',
      },
    ],
  },
  {
    year: 2024,
    contest: '49th ICPC Asia East Continent Final, Xi’an',
    boardUrl: 'https://xcpcio.com/board/icpc/49th/ecfinal',
    newsSlugs: ['regional-contests-2024-25'],
  },
  {
    year: 2024,
    contest: '49th ICPC Asia Hong Kong Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/49th/hongkong',
    newsSlugs: ['regional-contests-2024-25'],
  },
  {
    year: 2024,
    contest: '49th ICPC Asia Hangzhou Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/49th/hangzhou',
    newsSlugs: ['regional-contests-2024-25'],
    photos: [
      {
        src: '/contests/icpc-asia-hangzhou-regional-2024-01.webp',
        alt: 'HKU teams at the 49th ICPC Asia Hangzhou Regional',
        caption: 'HKU at the 49th ICPC Asia Hangzhou Regional.',
      },
    ],
  },
  {
    year: 2024,
    contest: '49th ICPC Asia Nanjing Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/49th/nanjing',
    newsSlugs: ['regional-contests-2024-25'],
    photos: [
      {
        src: '/contests/icpc-asia-nanjing-regional-2024-01.webp',
        alt: 'HKU teams at the 49th ICPC Asia Nanjing Regional',
        caption: 'HKU at the 49th ICPC Asia Nanjing Regional.',
      },
    ],
  },
  {
    year: 2024,
    contest: 'ACM-HK Programming Contest',
    newsSlugs: ['acm-hk-2025'],
  },
  {
    year: 2023,
    contest: '48th ICPC Asia East Continent Final, Shanghai',
    boardUrl: 'https://xcpcio.com/board/icpc/48th/ecfinal',
    newsSlugs: ['regional-contests-2023-24'],
    photos: [
      {
        src: '/contests/icpc-asia-east-continent-final-shanghai-2023-01.webp',
        alt: 'Two HKU students on the contest floor at the 2023 East Continent Final in Shanghai',
        caption: 'HKU on the contest floor.',
      },
      {
        src: '/contests/icpc-asia-east-continent-final-shanghai-2023-02.webp',
        alt: 'Team Better rua turtle at their desk with balloons at the 2023 East Continent Final',
        caption: 'Better rua turtle, silver medallists.',
      },
    ],
  },
  {
    year: 2023,
    contest: '48th ICPC Asia Jinan Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/48th/jinan',
    newsSlugs: ['regional-contests-2023-24'],
  },
  {
    year: 2023,
    contest: '48th ICPC Asia Hefei Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/48th/hefei',
    newsSlugs: ['regional-contests-2023-24'],
  },
  {
    year: 2023,
    contest: '48th ICPC Asia Macau Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/48th/macau',
    newsSlugs: ['regional-contests-2023-24'],
  },
  {
    year: 2022,
    contest: '47th ICPC World Finals, Luxor, Egypt',
    boardUrl: 'https://xcpcio.com/board/icpc/47th/world-finals',
    newsSlugs: ['world-finals-2024-luxor'],
    photos: [
      {
        src: '/contests/icpc-world-finals-luxor-egypt-2022-01.webp',
        alt: 'HKU team at their desk at the 47th ICPC World Finals in Luxor',
        caption: 'I am not in danger. I am the danger. at the 47th ICPC World Finals.',
      },
      {
        src: '/contests/icpc-world-finals-luxor-egypt-2022-02.webp',
        alt: 'Certificate of Achievement for 36th place at the 47th ICPC World Finals',
        caption: 'Certificate of Achievement: 36th place.',
      },
    ],
  },
  {
    year: 2022,
    contest: '47th ICPC Asia East Continent Final, Shanghai',
    boardUrl: 'https://xcpcio.com/board/icpc/47th/ecfinal',
  },
  {
    year: 2022,
    contest: '47th ICPC Asia Hong Kong Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/47th/hongkong',
  },
  {
    year: 2022,
    contest: '47th ICPC Asia Jinan Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/47th/jinan',
  },
  {
    year: 2022,
    contest: 'ACM-HK Programming Contest',
    boardUrl:
      'https://web.archive.org/web/20240416025548/http://acmhk.cse.cuhk.edu.hk/contest/2023/Scoreboard-ACMHK2023.png',
  },
  {
    year: 2023,
    contest: 'ACM-HK Programming Contest',
    newsSlugs: ['acm-hk-2024'],
    photos: [
      {
        src: '/contests/acm-hk-programming-contest-2023-01.webp',
        alt: 'HKU team Cargo, Run! holding certificates in front of the scoreboard at the ACM-HK Programming Contest 2024',
        caption: 'Cargo, Run! at PolyU.',
      },
      {
        src: '/contests/acm-hk-programming-contest-2023-02.webp',
        alt: 'ACM Hong Kong Chapter winner certificate for Cargo, Run!, 3rd Place Team at the ACM-HK Programming Contest 2024',
        caption: '3rd Place Team certificate.',
      },
    ],
  },
  {
    year: 2021,
    contest: '46th ICPC Asia Shanghai Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/46th/shanghai',
  },
  {
    year: 2021,
    contest: 'ACM-HK Programming Contest',
    newsSlugs: ['acm-hk-2022'],
    photos: [
      {
        src: '/contests/acm-hk-programming-contest-2021-01.webp',
        alt: 'HKU team working at computers during the ACM-HK Programming Contest 2022',
        caption: 'The Sorting Hat says we belong to Azkaban at work.',
      },
      {
        src: '/contests/acm-hk-programming-contest-2021-02.webp',
        alt: 'The HKU team and their coach holding certificates in front of the ACM-HK Programming Contest 2022 banner',
        caption: 'The Sorting Hat says we belong to Azkaban with their certificates.',
      },
    ],
  },
  {
    year: 2020,
    contest: '45th ICPC World Finals, Dhaka, Bangladesh',
    boardUrl: 'https://xcpcio.com/board/icpc/45th/world-finals',
  },
  {
    year: 2020,
    contest: '45th ICPC Asia Jinan Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/45th/jinan',
  },
  {
    year: 2020,
    contest: '45th ICPC Asia Nanjing Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/45th/nanjing',
  },
  {
    year: 2020,
    contest: '45th ICPC Asia Shanghai Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/45th/shanghai',
  },
  {
    year: 2019,
    contest: '44th ICPC Asia East Continent Final, Xi’an',
    boardUrl: 'https://xcpcio.com/board/icpc/44th/ecfinal',
  },
  {
    year: 2019,
    contest: '44th ICPC Asia Shanghai Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/44th/shanghai',
  },
  {
    year: 2018,
    contest: '43rd ICPC Asia East Continent Final, Xi’an',
    boardUrl: 'https://xcpcio.com/board/icpc/43rd/ecfinal',
    newsSlugs: ['ec-final-2018-xian'],
    photos: [
      {
        src: '/contests/icpc-asia-east-continent-final-xian-2018-01.webp',
        alt: 'Team ^^rising hairline^^ at the East Continent Final in Xi’an',
        caption: '^^rising hairline^^, gold medallists.',
      },
    ],
  },
  {
    year: 2018,
    contest: '43rd ICPC Asia Nanjing Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/43rd/nanjing',
    newsSlugs: ['nanjing-regional-2018'],
    photos: [
      {
        src: '/contests/icpc-asia-nanjing-regional-2018-01.webp',
        alt: 'Team ^^rising hairline^^ holding balloons at the Nanjing regional contest',
        caption: '^^rising hairline^^, silver medallists.',
      },
    ],
  },
  {
    year: 2018,
    contest: '4th CCPC Final, Shenzhen',
    newsSlugs: ['ccpc-finals-2018-shenzhen'],
    photos: [
      {
        src: '/contests/ccpc-final-shenzhen-2018-01.webp',
        alt: 'Team GMT+7 holding balloons at the CCPC Final in Shenzhen',
        caption: 'GMT+7, gold medallists.',
      },
    ],
  },
  {
    year: 2017,
    contest: 'ACM-HK Programming Contest',
    newsSlugs: ['acm-hk-2018'],
    photos: [
      {
        src: '/contests/acm-hk-programming-contest-2017-01.webp',
        alt: 'Team --Div3 Borderline-- with balloons at the ACM-HK Programming Contest 2018',
        caption: '--Div3 Borderline--.',
      },
      {
        src: '/contests/acm-hk-programming-contest-2017-02.webp',
        alt: 'Team --Div3 Borderline-- receiving their award on stage',
        caption: 'First runner-up.',
      },
    ],
  },
  {
    year: 2017,
    contest: '42nd ACM-ICPC Asia East Continent League Final, Shanghai',
    boardUrl: 'https://xcpcio.com/board/icpc/42nd/ecfinal',
    newsSlugs: ['ec-league-final-2017-shanghai'],
    photos: [
      {
        src: '/contests/acm-icpc-asia-east-continent-league-final-shanghai-2017-01.webp',
        alt: 'Team Aha! at the East Continent League Final in Shanghai',
        caption: 'Aha!, silver medallists.',
      },
    ],
  },
  {
    year: 2017,
    contest: '42nd ACM-ICPC Asia Qingdao Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/42nd/qingdao',
    newsSlugs: ['regional-contests-2017'],
    photos: [
      {
        src: '/contests/acm-icpc-asia-qingdao-regional-2017-01.webp',
        alt: 'Team Too young to AC at the Qingdao regional contest',
        caption: 'Too young to AC, bronze medallists.',
      },
      {
        src: '/contests/acm-icpc-asia-qingdao-regional-2017-02.webp',
        alt: 'Team Turtle Racer at the Qingdao regional contest',
        caption: 'Turtle Racer, silver medallists.',
      },
    ],
  },
  {
    year: 2017,
    contest: '42nd ACM-ICPC Asia Xi’an Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/42nd/xian',
    newsSlugs: ['regional-contests-2017'],
    photos: [
      {
        src: '/contests/acm-icpc-asia-xian-regional-2017-01.webp',
        alt: 'Team Aha! at the Xi’an regional contest',
        caption: 'Aha!, gold medallists.',
      },
      {
        src: '/contests/acm-icpc-asia-xian-regional-2017-02.webp',
        alt: 'Team Too young to AC at the Xi’an regional contest',
        caption: 'Too young to AC, silver medallists.',
      },
    ],
  },
  {
    year: 2017,
    contest: '42nd ACM-ICPC Asia Hong Kong Regional',
    newsSlugs: ['hong-kong-regional-2017'],
    photos: [
      {
        src: '/contests/acm-icpc-asia-hong-kong-regional-2017-01.webp',
        alt: 'Team Aha! holding balloons at the Hong Kong Regional',
        caption: 'Aha! at PolyU.',
      },
      {
        src: '/contests/acm-icpc-asia-hong-kong-regional-2017-02.webp',
        alt: 'Team Aha! on stage at the Hong Kong Regional award ceremony',
        caption: 'Aha! on stage.',
      },
    ],
  },
  {
    year: 2016,
    contest: '41st ACM-ICPC Asia Hong Kong Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/41st/cuhk_onsite',
  },
  {
    year: 2016,
    contest: '41st ACM-ICPC Asia Dalian Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/41st/dlmu_onsite',
  },
  {
    year: 2014,
    contest: '39th ACM-ICPC Asia Guangzhou Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/39th/scut_onsite',
  },
  {
    year: 2014,
    contest: 'ACM-HK Programming Contest',
    newsSlugs: ['acm-hk-2015'],
  },
  {
    year: 2013,
    contest: 'ACM Collegiate Programming Contest (Hong Kong)',
    newsSlugs: ['acm-hk-2014'],
  },
  {
    year: 2012,
    contest: '37th ACM-ICPC Asia Hanoi Regional',
    newsSlugs: ['regional-contests-2012'],
    photos: [
      {
        src: '/contests/acm-icpc-asia-hanoi-regional-2012-01.webp',
        alt: 'HKU teams and supporters gathered outside the contest venue in Hanoi',
        caption: 'HKU teams in Hanoi.',
      },
      {
        src: '/contests/acm-icpc-asia-hanoi-regional-2012-02.webp',
        alt: 'Team GMT receiving the champion award on stage at the closing ceremony in Hanoi',
        caption: 'Champion team GMT.',
      },
      {
        src: '/contests/acm-icpc-asia-hanoi-regional-2012-03.webp',
        alt: 'Team GMT holding the trophy and certificate in front of the Hanoi contest banner',
        caption: 'GMT, champions.',
      },
      {
        src: '/contests/acm-icpc-asia-hanoi-regional-2012-04.webp',
        alt: 'Team IT Genius in front of the Hanoi contest banner',
        caption: 'IT Genius, 3rd place.',
      },
      {
        src: '/contests/acm-icpc-asia-hanoi-regional-2012-05.webp',
        alt: 'Team Sisyphus in front of the Hanoi contest banner',
        caption: 'Sisyphus.',
      },
    ],
  },
  {
    year: 2012,
    contest: '37th ACM-ICPC Asia Jakarta Regional',
    newsSlugs: ['regional-contests-2012'],
    photos: [
      {
        src: '/contests/acm-icpc-asia-jakarta-regional-2012-01.webp',
        alt: 'Team Azureus on stage at the Jakarta regional contest',
        caption: 'Azureus, 4th place.',
      },
    ],
  },
];

const contestKey = (year: number, contest: string) => `${year}|${contest}`;

const slugify = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[’'`]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase();

export const contestSlug = (year: number, name: string) =>
  `${slugify(name.replace(/^\d+(?:st|nd|rd|th)\s+/i, ''))}-${year}`;

const buildContests = (): Contest[] => {
  const rowsByKey = new Map<string, Achievement[]>();
  for (const row of achievements) {
    const key = contestKey(row.year, row.contest);
    const rows = rowsByKey.get(key);
    if (rows) rows.push(row);
    else rowsByKey.set(key, [row]);
  }

  const detailsByKey = new Map(
    contestDetails.map((details) => [
      contestKey(details.year, details.contest),
      details,
    ]),
  );
  const postBySlug = new Map(posts.map((post) => [post.slug, post]));

  const list: Contest[] = [];
  for (const [key, rows] of rowsByKey) {
    const first = rows[0];
    const details = detailsByKey.get(key);
    const news = (details?.newsSlugs ?? []).flatMap((slug) => {
      const post = postBySlug.get(slug);
      return post ? [post] : [];
    });

    list.push({
      slug: contestSlug(first.year, first.contest),
      year: first.year,
      name: first.contest,
      date: rows.find((row) => row.date)?.date,
      category: first.category,
      rows,
      photos: details?.photos ?? [],
      news,
      boardUrl: details?.boardUrl,
    });
  }

  return list.sort(
    (a, b) =>
      b.year - a.year ||
      (b.date ?? '').localeCompare(a.date ?? '') ||
      a.name.localeCompare(b.name),
  );
};

export const contests = buildContests();

export const contestBySlug = new Map(contests.map((contest) => [contest.slug, contest]));

export const contestByKey = new Map(
  contests.map((contest) => [contestKey(contest.year, contest.name), contest]),
);

export function getContest(year: number, name: string): Contest | undefined {
  return contestByKey.get(contestKey(year, name));
}

export function getContestByRow(row: Achievement): Contest | undefined {
  return getContest(row.year, row.contest);
}

export function getContestsByNewsSlug(slug: string): Contest[] {
  return contests.filter((contest) => contest.news.some((post) => post.slug === slug));
}
