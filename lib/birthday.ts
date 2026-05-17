export type FamilyMember = {
  name: string;      // 表示名
  birthday: string;  // 生年月日 (YYYY-MM-DD)
};

/**
 * 満年齢を計算する
 */
export function calculateAge(birthdayStr: string): number {
  const birthday = new Date(birthdayStr);
  const today = new Date();
  let age = today.getFullYear() - birthday.getFullYear();
  const m = today.getMonth() - birthday.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthday.getDate())) {
    age--;
  }
  return age;
}

/**
 * 和暦に変換する (昭和・平成・令和)
 */
export function toJapaneseEra(birthdayStr: string): string {
  const date = new Date(birthdayStr);
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();

  // 令和: 2019年5月1日〜
  if (y > 2019 || (y === 2019 && (m > 5 || (m === 5 && d >= 1)))) {
    const eraYear = y - 2019 + 1;
    return `令和${eraYear === 1 ? "元" : eraYear}年${m}月${d}日`;
  }
  // 平成: 1989年1月8日〜2019年4月30日
  if (y > 1989 || (y === 1989 && (m > 1 || (m === 1 && d >= 8)))) {
    const eraYear = y - 1989 + 1;
    return `平成${eraYear === 1 ? "元" : eraYear}年${m}月${d}日`;
  }
  // 昭和: 1926年12月25日〜1989年1月7日
  if (y > 1926 || (y === 1926 && (m === 12 && d >= 25))) {
    const eraYear = y - 1926 + 1;
    return `昭和${eraYear === 1 ? "元" : eraYear}年${m}月${d}日`;
  }

  return `${y}年${m}月${d}日`;
}

/**
 * 誕生日までの日数を計算する (仕様書 4-4 通り)
 */
export function daysUntilBirthday(birthdayStr: string): number {
  const birthdayDate = new Date(birthdayStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const bMonth = birthdayDate.getMonth();
  const bDay   = birthdayDate.getDate();

  let nextBirthday = new Date(today.getFullYear(), bMonth, bDay);

  if (nextBirthday < today) {
    nextBirthday = new Date(today.getFullYear() + 1, bMonth, bDay);
  }

  const diffMs   = nextBirthday.getTime() - today.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return diffDays; // 0 = 今日が誕生日
}
