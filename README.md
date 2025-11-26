# 前端

**Prerequisites:**  Node.js 20
`npm install`
`npm run dev`

# 模型

https://github.com/miemieyanga/PandemicLLM/tree/main

# 模块

核心数据可视化大屏

![1](pic/1.png)

llm对话模块

![2](pic/2.png)

数据管理模块

![3](pic/3.png)



# Dataset

四类数据：

- 公共卫生政策数据，如政府干预政策文本，记录学校与公共活动限令、口罩令等 → 提炼防控力度变化（例如“学校从强制关闭转为建议关闭”）；
- 因组监测数据，既有权威组织对新变异株的文本报告，也有 CDC 加权估算的变异株比例→ 解析病毒特性（例如“BQ.1 变种传播力比 BA.5 高 40%”）；
- 空间数据，包括人口结构、医疗系统评分及 2020 年总统选举结果 → 转化为排名描述（例如“加州老年人口比例全美前五”）；
- 周度流行病学时序数据，如每万居民住院率、报告病例与疫苗接种率→ 关键趋势描述
- 五类预测结果：大幅下降、适度下降、稳定、适度增加和大幅增加

PandemicLLM在数据准备阶段，构建了覆盖美国50个州、104周(2021年1月至2023年2月)的5 200条记录，包含四类信息：一是静态的空间数据，包括人口结构、医疗系统评分及2020年总统选举结果；二是周度流行病学时序数据，如每万居民住院率、报告病例与疫苗接种率；三是公共卫生政策数据，如政府干预政策文本，记录学校与公共活动限令、口罩令等；四是基因组监测数据，既有权威组织对新变异株的文本报告，也有CDC加权估算的变异株比例。

数据列说明  
## data：原始数据  
data 形状: (5200, 54)
data 列名: ['state_name', 'fips', 'Week', 'Week_start', 'Week_end', 'hospitalization_per_100k', 'hospitalization_per_100k_sm', 'reported_cases_per_100k', 'Dose1_Pop_Pct', 'Series_Complete_Pop_Pct', 'Additional_Doses_Vax_Pct', 'Abs_Change', 'Abs_Trend', 'reported_cases_per_100k_gpt_trend', 'hospitalization_per_100k_gpt_trend', 'Trend_prompt', 'dynamic_prompt', 'dynamic_prompt_v2', 'dynamic_prompt_v3', 'week_id', 'uid', 'Population', 'under_20', 'over_65', 'White', 'Black', 'Multiple_race', 'Not_Hispanic', 'Hispanic', 'medicaid_coverage', 'medicare_coverage', 'uninsured_percent', 'medicaid_spending', 'private_health_insurance_spending', 'medicare_spending_by_residence', 'health_care_spending', 'healthcare_utilization', 'poor_health_status', 'adults_at_high_risk', 'poverty_rate', 'social_vulnerability_index', 'Healthcare Access and Quality Index', 'Older_at_high_risk', 'dem_percent', 'rep_percent', 'other_percent', 'State', 'Static_description', 'Static_description_v2', 'Static_description_v3', 'Static_description_v4', 'Static_description_v5', 't1', 't3']
data 前 3 行:
  state_name fips  ...                      t1                      t3
0    Alabama   01  ...  SUBSTANTIAL INCREASING  SUBSTANTIAL DECREASING
1    Alabama   01  ...  SUBSTANTIAL DECREASING  SUBSTANTIAL DECREASING
2    Alabama   01  ...  SUBSTANTIAL DECREASING  SUBSTANTIAL DECREASING

[3 rows x 54 columns]
data 数据类型:
state_name                                    object
fips                                          object
Week                                   period[W-SUN]
Week_start                                    object
Week_end                                      object
hospitalization_per_100k                      object
hospitalization_per_100k_sm                   object
reported_cases_per_100k                       object
Dose1_Pop_Pct                                 object
Series_Complete_Pop_Pct                       object
Additional_Doses_Vax_Pct                      object
Abs_Change                                    object
Abs_Trend                                     object
reported_cases_per_100k_gpt_trend             object
hospitalization_per_100k_gpt_trend            object
Trend_prompt                                  object
dynamic_prompt                                object
dynamic_prompt_v2                             object
dynamic_prompt_v3                             object
week_id                                        int64
uid                                           object
Population                                     int64
under_20                                     float64
over_65                                      float64
White                                        float64
Black                                        float64
Multiple_race                                float64
Not_Hispanic                                 float64
Hispanic                                     float64
medicaid_coverage                             object
medicare_coverage                             object
uninsured_percent                             object
medicaid_spending                            float64
private_health_insurance_spending            float64
medicare_spending_by_residence               float64
health_care_spending                         float64
healthcare_utilization                        object
poor_health_status                            object
adults_at_high_risk                           object
poverty_rate                                  object
social_vulnerability_index                   float64
Healthcare Access and Quality Index          float64
Older_at_high_risk                           float64
dem_percent                                  float64
rep_percent                                  float64
other_percent                                float64
State                                         object
Static_description                            object
Static_description_v2                         object
Static_description_v3                         object
Static_description_v4                         object
Static_description_v5                         object
t1                                            object
t3                                            object
## sta_dy_aug_data：经过静态与动态增强的数据
sta_dy_aug_data 形状: (78000, 59)
sta_dy_aug_data 列名: ['level_0', 'index', 'state_name', 'fips', 'Week_x', 'Week_start', 'Week_end_x', 'hospitalization_per_100k', 'hospitalization_per_100k_sm', 'reported_cases_per_100k', 'Dose1_Pop_Pct', 'Series_Complete_Pop_Pct', 'Additional_Doses_Vax_Pct', 'Abs_Change', 'Abs_Trend', 'reported_cases_per_100k_gpt_trend', 'hospitalization_per_100k_gpt_trend', 'Trend_prompt', 'dynamic_prompt', 'week_id', 'uid', 'Population', 'under_20', 'over_65', 'White', 'Black', 'Multiple_race', 'Not_Hispanic', 'Hispanic', 'medicaid_coverage', 'medicare_coverage', 'uninsured_percent', 'medicaid_spending', 'private_health_insurance_spending', 'medicare_spending_by_residence', 'health_care_spending', 'healthcare_utilization', 'poor_health_status', 'adults_at_high_risk', 'poverty_rate', 'social_vulnerability_index', 'Healthcare Access and Quality Index', 'Older_at_high_risk', 'dem_percent', 'rep_percent', 'other_percent', 'State', 'Static_description', 't1', 't3', 'variant', 'Week_y', 'Week_end_y', 'variant_gpt_trend', 'transmission', 'immunity', 'severity', 'Week_since_reported', 'variant_prompt']
## 数据分割索引
base_splits, sta_aug_splits, dy_aug_splits, sta_dy_aug_splits：分别代表 sta_dy_aug_data 中原始数据、静态增强数据、动态增强数据、静态与动态联合增强数据的索引标识
base_splits:
  by_time: <class 'easydict.EasyDict'> - 长度: 3
  random: <class 'easydict.EasyDict'> - 长度: 3

sta_aug_splits:
  by_time: <class 'easydict.EasyDict'> - 长度: 3
  random: <class 'easydict.EasyDict'> - 长度: 3

dy_aug_splits:
  by_time: <class 'easydict.EasyDict'> - 长度: 3
  random: <class 'easydict.EasyDict'> - 长度: 3

sta_dy_aug_splits:
  by_time: <class 'easydict.EasyDict'> - 长度: 3
  random: <class 'easydict.EasyDict'> - 长度: 3
## 标签信息
预测目标设计为住院趋势类别(HTC)，分为五类：大幅下降、适度下降、稳定、适度增加和大幅增加
label_info 形状: (5, 3)
label_info 内容:
  label_type              label_name             label_token
0      trend  Substantial Increasing  SUBSTANTIAL INCREASING
1      trend  Substantial Decreasing  SUBSTANTIAL DECREASING
2      trend                  Stable                  STABLE
3      trend     Moderate Decreasing     MODERATE DECREASING
4      trend     Moderate Increasing     MODERATE INCREASING
## MSE 验证映射
mse_val_map 键: ['SUBSTANTIAL DECREASING', 'MODERATE DECREASING', 'STABLE', 'MODERATE INCREASING', 'SUBSTANTIAL INCREASING', 'LOW', 'MEDIUM', 'HIGH']
  SUBSTANTIAL DECREASING: <class 'int'>
  MODERATE DECREASING: <class 'int'>
  STABLE: <class 'int'>
  MODERATE INCREASING: <class 'int'>
  SUBSTANTIAL INCREASING: <class 'int'>
  LOW: <class 'int'>
  MEDIUM: <class 'int'>
  HIGH: <class 'int'>