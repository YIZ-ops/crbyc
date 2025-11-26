
import { EpidemicData, GenomicData, PolicyData, SpatialData, StatePrediction } from './types';

// Extend StatePrediction to include englishName for ECharts mapping
interface ExtendedStatePrediction extends StatePrediction {
  englishName: string;
}

export const MOCK_POLICY_DATA: PolicyData[] = [
  { id: '1', region: '加利福尼亚州', date: '2023-11-01', policyText: '公立学校强制口罩令', intensityChange: '建议 -> 强制' },
  { id: '2', region: '德克萨斯州', date: '2023-10-28', policyText: '大型集会人数限制取消', intensityChange: '限制100人 -> 无限制' },
  { id: '3', region: '纽约州', date: '2023-11-05', policyText: '医疗机构疫苗接种要求', intensityChange: '保持严格' },
];

export const MOCK_GENOMIC_DATA: GenomicData[] = [
  { id: '1', variantName: 'BQ.1', reportDate: '2023-11-02', reportSource: 'CDC', transmissionAdvantage: '比 BA.5 高 40%' },
  { id: '2', variantName: 'XBB.1.5', reportDate: '2023-11-04', reportSource: 'WHO', transmissionAdvantage: '免疫逃逸能力极强' },
  { id: '3', variantName: 'BA.2.86', reportDate: '2023-10-30', reportSource: 'Scripps Research', transmissionAdvantage: '突变数量多，传播不确定' },
];

export const MOCK_SPATIAL_DATA: SpatialData[] = [
  { id: '1', state: '佛罗里达州', elderlyPopulationRatio: 21.3, medicalSystemScore: 78, electionResult2020: 'Republican', rankingDescription: '老年人口比例全美前二，重症风险高' },
  { id: '2', state: '加利福尼亚州', elderlyPopulationRatio: 14.8, medicalSystemScore: 92, electionResult2020: 'Democrat', rankingDescription: '医疗资源丰富，人口流动性极大' },
  { id: '3', state: '西弗吉尼亚州', elderlyPopulationRatio: 20.5, medicalSystemScore: 65, electionResult2020: 'Republican', rankingDescription: '医疗资源匮乏，基础疾病率全美前三' },
];

export const MOCK_EPIDEMIC_DATA: EpidemicData[] = [
  { id: '1', week: '2023-W44', region: '全美', hospitalizationRate: 4.2, reportedCases: 210000, vaccinationRate: 68.5, trendDescription: '住院率连续两周上升' },
  { id: '2', week: '2023-W44', region: '东北部', hospitalizationRate: 3.1, reportedCases: 45000, vaccinationRate: 75.2, trendDescription: '病例数趋于稳定' },
  { id: '3', week: '2023-W44', region: '南部', hospitalizationRate: 5.8, reportedCases: 95000, vaccinationRate: 55.4, trendDescription: '病例数快速增加' },
];

// Complete Mock Prediction Results for ALL 50 States + DC
// Added englishName for ECharts GeoJSON matching
export const STATE_PREDICTIONS: ExtendedStatePrediction[] = [
  { id: 'AL', englishName: 'Alabama', stateName: '阿拉巴马', abbreviation: 'AL', prediction: '大幅增加', description: '【时序】疫苗接种率全美垫底；【空间】医疗资源评分低；预测将出现医疗挤兑。', activeCases: 14500 },
  { id: 'AK', englishName: 'Alaska', stateName: '阿拉斯加', abbreviation: 'AK', prediction: '稳定', description: '【空间】人口密度低自然阻断；【政策】由于寒冷天气，室内聚集增加但已被高接种率抵消。', activeCases: 2100 },
  { id: 'AZ', englishName: 'Arizona', stateName: '亚利桑那', abbreviation: 'AZ', prediction: '适度增加', description: '【时序】病例数周环比上升5%；【空间】退休社区聚集性疫情风险高。', activeCases: 18900 },
  { id: 'AR', englishName: 'Arkansas', stateName: '阿肯色', abbreviation: 'AR', prediction: '大幅增加', description: '【时序】住院率激增；【政策】缺乏有效公共卫生干预；【基因】新变种占比超60%。', activeCases: 9800 },
  { id: 'CA', englishName: 'California', stateName: '加利福尼亚', abbreviation: 'CA', prediction: '适度增加', description: '【空间】高人口流动性；【基因】BQ.1 占比上升；【政策】虽有建议口罩令，但执行力度减弱。', activeCases: 45200 },
  { id: 'CO', englishName: 'Colorado', stateName: '科罗拉多', abbreviation: 'CO', prediction: '稳定', description: '【政策】学校监测系统完善；【时序】数据处于平台期。', activeCases: 8400 },
  { id: 'CT', englishName: 'Connecticut', stateName: '康涅狄格', abbreviation: 'CT', prediction: '适度下降', description: '【时序】疫苗加强针覆盖率高；【空间】医疗系统评分全美前十。', activeCases: 3200 },
  { id: 'DE', englishName: 'Delaware', stateName: '特拉华', abbreviation: 'DE', prediction: '稳定', description: '【时序】小幅波动；【空间】社区医疗网络健全。', activeCases: 1500 },
  { id: 'DC', englishName: 'District of Columbia', stateName: '华盛顿特区', abbreviation: 'DC', prediction: '适度下降', description: '【政策】联邦机构强制接种率高；【空间】医疗资源高度集中。', activeCases: 800 },
  { id: 'FL', englishName: 'Florida', stateName: '佛罗里达', abbreviation: 'FL', prediction: '大幅增加', description: '【空间】老年人口比例极高；【政策】几乎无干预措施；【基因】免疫逃逸变种快速扩散。', activeCases: 51000 },
  { id: 'GA', englishName: 'Georgia', stateName: '佐治亚', abbreviation: 'GA', prediction: '适度增加', description: '【时序】检测阳性率上升；【空间】亚特兰大都会区传播加速。', activeCases: 18200 },
  { id: 'HI', englishName: 'Hawaii', stateName: '夏威夷', abbreviation: 'HI', prediction: '适度下降', description: '【政策】严格的旅行筛查；【空间】地理隔离优势显著。', activeCases: 1200 },
  { id: 'ID', englishName: 'Idaho', stateName: '爱达荷', abbreviation: 'ID', prediction: '适度增加', description: '【时序】疫苗接种停滞；【空间】农村地区医疗资源紧张。', activeCases: 4500 },
  { id: 'IL', englishName: 'Illinois', stateName: '伊利诺伊', abbreviation: 'IL', prediction: '适度下降', description: '【政策】公共卫生干预措施见效；【时序】R0 值降至 0.9 以下。', activeCases: 12500 },
  { id: 'IN', englishName: 'Indiana', stateName: '印第安纳', abbreviation: 'IN', prediction: '稳定', description: '【时序】病例数平稳；【基因】未发现新变种显著优势。', activeCases: 10100 },
  { id: 'IA', englishName: 'Iowa', stateName: '艾奥瓦', abbreviation: 'IA', prediction: '稳定', description: '【时序】住院率维持低位；【空间】人口密度较低。', activeCases: 5600 },
  { id: 'KS', englishName: 'Kansas', stateName: '堪萨斯', abbreviation: 'KS', prediction: '适度增加', description: '【时序】学校开学后聚集性病例增加；【政策】缺乏校园防控。', activeCases: 6700 },
  { id: 'KY', englishName: 'Kentucky', stateName: '肯塔基', abbreviation: 'KY', prediction: '大幅增加', description: '【空间】基础疾病率高；【基因】BA.5 及其子代快速传播；【时序】死亡率抬头。', activeCases: 11200 },
  { id: 'LA', englishName: 'Louisiana', stateName: '路易斯安那', abbreviation: 'LA', prediction: '适度增加', description: '【时序】节庆活动后病例反弹；【空间】疫苗犹豫人群比例高。', activeCases: 13400 },
  { id: 'ME', englishName: 'Maine', stateName: '缅因', abbreviation: 'ME', prediction: '大幅下降', description: '【时序】加强针覆盖率全美领先；【政策】社区防控意识强。', activeCases: 1800 },
  { id: 'MD', englishName: 'Maryland', stateName: '马里兰', abbreviation: 'MD', prediction: '适度下降', description: '【空间】医疗资源极其丰富；【时序】废水监测病毒载量下降。', activeCases: 7600 },
  { id: 'MA', englishName: 'Massachusetts', stateName: '马萨诸塞', abbreviation: 'MA', prediction: '大幅下降', description: '【基因】群体免疫屏障高；【政策】高效的公共卫生响应体系。', activeCases: 8900 },
  { id: 'MI', englishName: 'Michigan', stateName: '密歇根', abbreviation: 'MI', prediction: '适度下降', description: '【政策】气温下降但室内口罩佩戴建议生效；【时序】传播速度减缓。', activeCases: 11200 },
  { id: 'MN', englishName: 'Minnesota', stateName: '明尼苏达', abbreviation: 'MN', prediction: '稳定', description: '【空间】医疗系统承压能力强；【时序】目前数据无显著异常。', activeCases: 9500 },
  { id: 'MS', englishName: 'Mississippi', stateName: '密西西比', abbreviation: 'MS', prediction: '大幅增加', description: '【空间】医疗系统评分全美倒数；【时序】疫苗接种率极低；风险极高。', activeCases: 8900 },
  { id: 'MO', englishName: 'Missouri', stateName: '密苏里', abbreviation: 'MO', prediction: '适度增加', description: '【基因】XBB 变种在城市废水中检出；【时序】住院率微升。', activeCases: 10500 },
  { id: 'MT', englishName: 'Montana', stateName: '蒙大拿', abbreviation: 'MT', prediction: '稳定', description: '【空间】地广人稀，自然传播慢；【时序】数据稳定。', activeCases: 2300 },
  { id: 'NE', englishName: 'Nebraska', stateName: '内布拉斯加', abbreviation: 'NE', prediction: '稳定', description: '【时序】农业社区疫情平稳；【政策】无重大变化。', activeCases: 3400 },
  { id: 'NV', englishName: 'Nevada', stateName: '内华达', abbreviation: 'NV', prediction: '适度增加', description: '【空间】旅游业复苏带来输入风险；【时序】R0 值接近 1.1。', activeCases: 7800 },
  { id: 'NH', englishName: 'New Hampshire', stateName: '新罕布什尔', abbreviation: 'NH', prediction: '适度下降', description: '【时序】病例数自高点回落；【空间】北部地区风险低。', activeCases: 2100 },
  { id: 'NJ', englishName: 'New Jersey', stateName: '新泽西', abbreviation: 'NJ', prediction: '稳定', description: '【空间】虽然人口稠密，但免疫屏障较好；【时序】平台期。', activeCases: 14500 },
  { id: 'NM', englishName: 'New Mexico', stateName: '新墨西哥', abbreviation: 'NM', prediction: '适度增加', description: '【空间】土著社区医疗资源不足；【时序】聚集性爆发增加。', activeCases: 4500 },
  { id: 'NY', englishName: 'New York', stateName: '纽约', abbreviation: 'NY', prediction: '稳定', description: '【基因】高免疫屏障抵消了新变种影响；【政策】监测系统灵敏。', activeCases: 22100 },
  { id: 'NC', englishName: 'North Carolina', stateName: '北卡罗来纳', abbreviation: 'NC', prediction: '适度增加', description: '【时序】大学城区域病例激增；【空间】科研三角区外接种率低。', activeCases: 16700 },
  { id: 'ND', englishName: 'North Dakota', stateName: '北达科他', abbreviation: 'ND', prediction: '稳定', description: '【空间】寒冷天气导致室内活动，但人口密度低平衡了风险。', activeCases: 1900 },
  { id: 'OH', englishName: 'Ohio', stateName: '俄亥俄', abbreviation: 'OH', prediction: '稳定', description: '【时序】数据无显著波动；【空间】城乡差异大，总体平衡。', activeCases: 13400 },
  { id: 'OK', englishName: 'Oklahoma', stateName: '俄克拉荷马', abbreviation: 'OK', prediction: '适度增加', description: '【时序】阳性率上升趋势明显；【政策】几乎无限制措施。', activeCases: 8900 },
  { id: 'OR', englishName: 'Oregon', stateName: '俄勒冈', abbreviation: 'OR', prediction: '适度下降', description: '【政策】医疗系统准备充分；【时序】有效传染数小于1。', activeCases: 6700 },
  { id: 'PA', englishName: 'Pennsylvania', stateName: '宾夕法尼亚', abbreviation: 'PA', prediction: '适度增加', description: '【时序】学校聚集性疫情抬头；【空间】费城周边压力增大。', activeCases: 15600 },
  { id: 'RI', englishName: 'Rhode Island', stateName: '罗德岛', abbreviation: 'RI', prediction: '适度下降', description: '【空间】全州检测覆盖率高，早发现早隔离。', activeCases: 1200 },
  { id: 'SC', englishName: 'South Carolina', stateName: '南卡罗来纳', abbreviation: 'SC', prediction: '适度增加', description: '【时序】沿海旅游区病例增加；【基因】变异株输入风险。', activeCases: 9800 },
  { id: 'SD', englishName: 'South Dakota', stateName: '南达科他', abbreviation: 'SD', prediction: '稳定', description: '【时序】大型集会后未见显著反弹；【空间】分散居住。', activeCases: 2100 },
  { id: 'TN', englishName: 'Tennessee', stateName: '田纳西', abbreviation: 'TN', prediction: '大幅增加', description: '【时序】疫苗接种率滞后；【空间】农村医院承载力已达极限。', activeCases: 14500 },
  { id: 'TX', englishName: 'Texas', stateName: '德克萨斯', abbreviation: 'TX', prediction: '大幅增加', description: '【政策】全面放宽；【时序】R0 值全美前列；【基因】新变种快速取代旧毒株。', activeCases: 38900 },
  { id: 'UT', englishName: 'Utah', stateName: '犹他', abbreviation: 'UT', prediction: '稳定', description: '【空间】人口结构最年轻，重症率低；【时序】温和增长。', activeCases: 5600 },
  { id: 'VT', englishName: 'Vermont', stateName: '佛蒙特', abbreviation: 'VT', prediction: '大幅下降', description: '【空间】接种率全美最高；【政策】居民依从性好。', activeCases: 800 },
  { id: 'VA', englishName: 'Virginia', stateName: '弗吉尼亚', abbreviation: 'VA', prediction: '适度下降', description: '【时序】北弗吉尼亚地区病例下降带动全州趋势。', activeCases: 11200 },
  { id: 'WA', englishName: 'Washington', stateName: '华盛顿', abbreviation: 'WA', prediction: '稳定', description: '【时序】传播率 R0 接近 1.0；【基因】监测网络完善。', activeCases: 8900 },
  { id: 'WV', englishName: 'West Virginia', stateName: '西弗吉尼亚', abbreviation: 'WV', prediction: '大幅增加', description: '【空间】老龄化与基础病叠加；【时序】死亡率高位运行。', activeCases: 5400 },
  { id: 'WI', englishName: 'Wisconsin', stateName: '威斯康星', abbreviation: 'WI', prediction: '适度增加', description: '【时序】寒冷季节室内传播增加；【空间】北部地区资源少。', activeCases: 9800 },
  { id: 'WY', englishName: 'Wyoming', stateName: '怀俄明', abbreviation: 'WY', prediction: '稳定', description: '【空间】人口最少，自然社交距离大。', activeCases: 1200 },
];

export const CHART_DATA_TREND = [
  { day: 'W40', active: 150000, predicted: 148000 },
  { day: 'W41', active: 162000, predicted: 165000 },
  { day: 'W42', active: 180000, predicted: 185000 },
  { day: 'W43', active: 195000, predicted: 210000 },
  { day: 'W44', active: 210000, predicted: 245000 },
  { day: 'W45', active: null, predicted: 280000 },
  { day: 'W46', active: null, predicted: 320000 },
];

export const CHART_DATA_VARIANTS = [
  { name: 'BA.5', value: 30 },
  { name: 'BQ.1', value: 25 },
  { name: 'XBB', value: 15 },
  { name: 'Other', value: 30 },
];

export const CHART_DATA_RISK = [
  { subject: '传播速度', A: 130, B: 110, fullMark: 150 },
  { subject: '重症率', A: 85, B: 130, fullMark: 150 },
  { subject: '免疫逃逸', A: 140, B: 90, fullMark: 150 },
  { subject: '医疗负担', A: 95, B: 100, fullMark: 150 },
  { subject: '社会影响', A: 70, B: 85, fullMark: 150 },
];
