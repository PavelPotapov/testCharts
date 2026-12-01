export const months = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const actual = [38, 46, 42, 58, 54, 71, 68, 83, 76, 89, 84, 98];
const plan = [30, 32, 39, 36, 47, 50, 46, 60, 64, 61, 70, 74];

export const monthly = months.map((month, i) => ({ month, actual: actual[i], plan: plan[i] }));
