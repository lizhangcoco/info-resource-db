const data = require('../data/info-data.js');

let failures = 0;
function check(name, condition, detail) {
  if (condition) {
    console.log(`PASS  ${name}`);
  } else {
    failures += 1;
    console.error(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

const expectedColumns = ['序号', '编号', '区县', '资产类型', '项目名称', '项目所在地', '面积', '期限', '详细情况'];
const columns = data.columns || [];
const rows = data.rows || [];

check('列数与列序固定为 9 列', columns.join(',') === expectedColumns.join(','), columns.join(','));
check('数据条数为 339', rows.length === 339, `实际 ${rows.length}`);
check('每行均为 9 列', rows.every((row) => Array.isArray(row) && row.length === 9));
check('序号连续且唯一', rows.every((row, index) => String(row[0]) === String(index + 1)));
check('编号列非空', rows.every((row) => typeof row[1] === 'string' && row[1].trim() !== ''));
check('区县列非空', rows.every((row) => typeof row[2] === 'string' && row[2].trim() !== ''));
check('资产类型列非空', rows.every((row) => typeof row[3] === 'string' && row[3].trim() !== ''));
check('项目名称列非空', rows.every((row) => typeof row[4] === 'string' && row[4].trim() !== ''));
check('项目所在地列非空', rows.every((row) => typeof row[5] === 'string' && row[5].trim() !== ''));
check('末尾三列均为字符串', rows.every((row) => row.slice(6).every((value) => typeof value === 'string')));
check('区县筛选值可枚举', new Set(rows.map((row) => row[2])).size > 1);

console.log(failures === 0 ? '\nDATA VALIDATION PASS' : `\nDATA VALIDATION FAIL (${failures})`);
process.exitCode = failures === 0 ? 0 : 1;
