import { achievements, type Achievement, type Category } from './achievements';
import { posts, type Post } from './news';

export interface Contest {
  slug: string;
  year: number;
  name: string;
  date?: string;
  category: Category;
  rows: Achievement[];
  news: Post[];
  boardUrl?: string;
}

interface ContestDetails {
  year: number;
  contest: string;
  boardUrl?: string;
  newsSlugs?: string[];
}

/**
 * Optional contest metadata keyed by the exact year and contest name used in
 * achievements.ts. Contests without an entry still get a page generated from
 * their results; news and links are simply omitted.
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
  },
  {
    year: 2025,
    contest: '50th ICPC Asia Nanjing Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/50th/nanjing',
    newsSlugs: ['regional-contests-2025-26'],
  },
  {
    year: 2025,
    contest: 'ACM-HK Programming Contest',
    newsSlugs: ['acm-hk-2026'],
  },
  {
    year: 2024,
    contest: '49th ICPC World Finals, Baku, Azerbaijan',
    boardUrl: 'https://xcpcio.com/board/icpc/49th/world-finals',
    newsSlugs: ['world-finals-2025-baku'],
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
  },
  {
    year: 2024,
    contest: '49th ICPC Asia Nanjing Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/49th/nanjing',
    newsSlugs: ['regional-contests-2024-25'],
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
  },
  {
    year: 2018,
    contest: '43rd ICPC Asia Nanjing Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/43rd/nanjing',
    newsSlugs: ['nanjing-regional-2018'],
  },
  {
    year: 2018,
    contest: '4th CCPC Final, Shenzhen',
    newsSlugs: ['ccpc-finals-2018-shenzhen'],
  },
  {
    year: 2017,
    contest: 'ACM-HK Programming Contest',
    newsSlugs: ['acm-hk-2018'],
  },
  {
    year: 2017,
    contest: '42nd ACM-ICPC Asia East Continent League Final, Shanghai',
    boardUrl: 'https://xcpcio.com/board/icpc/42nd/ecfinal',
    newsSlugs: ['ec-league-final-2017-shanghai'],
  },
  {
    year: 2017,
    contest: '42nd ACM-ICPC Asia Qingdao Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/42nd/qingdao',
    newsSlugs: ['regional-contests-2017'],
  },
  {
    year: 2017,
    contest: '42nd ACM-ICPC Asia Xi’an Regional',
    boardUrl: 'https://xcpcio.com/board/icpc/42nd/xian',
    newsSlugs: ['regional-contests-2017'],
  },
  {
    year: 2017,
    contest: '42nd ACM-ICPC Asia Hong Kong Regional',
    newsSlugs: ['hong-kong-regional-2017'],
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
  },
  {
    year: 2012,
    contest: '37th ACM-ICPC Asia Jakarta Regional',
    newsSlugs: ['regional-contests-2012'],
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
