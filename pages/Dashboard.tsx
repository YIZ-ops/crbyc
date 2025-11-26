import React, { useState, useEffect, useRef } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell, Legend
} from 'recharts';
import * as echarts from 'echarts';
import { CHART_DATA_TREND, CHART_DATA_RISK, CHART_DATA_VARIANTS, STATE_PREDICTIONS } from '../constants';
import { ShieldAlert, TrendingUp, Activity, Map as MapIcon, Layers, Loader2, AlertTriangle } from 'lucide-react';
import { PredictionClass } from '../types';
import usaGeoJson from '../utils/USA.json';

// Map Prediction Class to numeric value for ECharts VisualMap
const getPredictionValue = (prediction: PredictionClass): number => {
  switch (prediction) {
    case '大幅下降': return 0;
    case '适度下降': return 1;
    case '稳定': return 2;
    case '适度增加': return 3;
    case '大幅增加': return 4;
    default: return 2;
  }
};

// Colors matching the prediction classes
const PREDICTION_COLORS = ['#10b981', '#34d399', '#3b82f6', '#f59e0b', '#ef4444'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-950/90 backdrop-blur-md border border-slate-700/50 p-4 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.5)] z-50">
        <p className="text-slate-400 text-xs font-mono mb-2 uppercase tracking-wider">{label}</p>
        {payload.map((p: any, index: number) => (
          <div key={index} className="flex items-center gap-2 mb-1">
             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }}></div>
             <span className="text-sm font-medium text-slate-200">{p.name}:</span>
             <span className="text-sm font-bold font-mono text-white">{p.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// HUD Corner Component
const HUDCorner = ({ className }: { className?: string }) => (
  <svg className={`absolute w-8 h-8 text-teal-500/50 ${className}`} viewBox="0 0 40 40" fill="none">
    <path d="M1 1H10V3H3V10H1V1Z" fill="currentColor" />
  </svg>
);

const Dashboard: React.FC = () => {
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);
  const [isChartReady, setIsChartReady] = useState(false);
  const [isMapLoading, setIsMapLoading] = useState(true);
  const [mapError, setMapError] = useState<string | null>(null);

  useEffect(() => {
    const element = chartRef.current;
    if (!element) return;

    const initializeChart = () => {
      if (chartInstance.current || !chartRef.current) return;
      const { clientWidth, clientHeight } = chartRef.current;
      if (!clientWidth || !clientHeight) return;
      chartInstance.current = echarts.init(chartRef.current, null, { renderer: 'svg' });
      setIsChartReady(true);
    };

    initializeChart();

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          if (!chartInstance.current) {
            initializeChart();
            return;
          }
          chartInstance.current.resize();
        })
      : null;

    if (observer && element) {
      observer.observe(element);
    }

    const handleResize = () => {
      if (!chartInstance.current) {
        initializeChart();
        return;
      }
      chartInstance.current.resize();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', handleResize);
      chartInstance.current?.dispose();
      chartInstance.current = null;
    };
  }, []);

  useEffect(() => {
    if (!isChartReady || !chartInstance.current) return;

    try {
      setIsMapLoading(true);
      setMapError(null);

      echarts.registerMap('USA', usaGeoJson as any, {
        Alaska: { left: -131, top: 25, width: 15 },
        Hawaii: { left: -110, top: 28, width: 5 },
        'Puerto Rico': { left: -76, top: 26, width: 2 }
      });

      const mapData = STATE_PREDICTIONS.map(item => ({
        name: item.englishName,
        value: getPredictionValue(item.prediction),
        originalItem: item
      }));

      const option: echarts.EChartsOption = {
        tooltip: {
          trigger: 'item',
          backgroundColor: 'transparent',
          borderColor: 'transparent',
          padding: 0,
          borderWidth: 0,
          formatter: (params: any) => {
            const data = params.data?.originalItem;
            if (!data) return '';

            const color = PREDICTION_COLORS[getPredictionValue(data.prediction)];
            
            return `
              <div class="bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 p-0 rounded-xl shadow-[0_0_40px_rgba(0,0,0,0.6)] overflow-hidden max-w-xs font-sans ring-1 ring-white/10 pointer-events-none">
                <div class="px-4 py-3 bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700/50 flex justify-between items-center">
                  <h3 class="font-bold text-lg text-white tracking-wide">${data.stateName}</h3>
                  <span class="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">${data.abbreviation}</span>
                </div>
                <div class="p-4">
                  <div class="flex items-center justify-between mb-4">
                     <span class="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold shadow-lg" style="background-color: ${color}20; color: ${color}; border: 1px solid ${color}40">
                       <span class="w-1.5 h-1.5 rounded-full mr-1.5" style="background-color: ${color}"></span>
                       ${data.prediction}
                     </span>
                     <div class="text-right">
                       <div class="text-[10px] text-slate-500 uppercase tracking-wider">活跃病例</div>
                       <div class="text-sm font-mono font-bold text-slate-200">${data.activeCases.toLocaleString()}</div>
                     </div>
                  </div>
                  <div class="relative bg-slate-950/50 rounded-lg p-3 border border-slate-800/50">
                    <div class="absolute -top-2 -left-1 text-[10px] text-teal-500/80 bg-slate-900 px-1 font-mono uppercase">AI Analysis</div>
                    <p class="text-xs text-slate-300 leading-relaxed pt-1">
                      ${data.description}
                    </p>
                  </div>
                </div>
              </div>
            `;
          }
        },
        visualMap: {
          left: 'right',
          min: 0,
          max: 4,
          inRange: { color: PREDICTION_COLORS },
          text: ['High', 'Low'],
          textStyle: { color: '#64748b', fontSize: 10, fontFamily: 'monospace' },
          calculable: false,
          type: 'piecewise',
          pieces: [
            { value: 4, label: '大幅增加', color: '#ef4444' },
            { value: 3, label: '适度增加', color: '#f59e0b' },
            { value: 2, label: '稳定', color: '#3b82f6' },
            { value: 1, label: '适度下降', color: '#34d399' },
            { value: 0, label: '大幅下降', color: '#10b981' }
          ],
          orient: 'vertical',
          bottom: 30,
          right: 30,
          padding: 10,
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          borderColor: 'rgba(51, 65, 85, 0.5)',
          borderWidth: 1,
          itemWidth: 14,
          itemHeight: 14,
          itemGap: 8
        },
        geo: {
          map: 'USA',
          roam: true,
          zoom: 1.2,
          label: { show: false },
          itemStyle: {
            areaColor: '#1e293b',
            borderColor: '#334155',
            borderWidth: 1
          },
          emphasis: {
            itemStyle: {
              areaColor: '#475569'
            }
          }
        },
        series: [
          {
            type: 'map',
            map: 'USA',
            geoIndex: 0,
            data: mapData,
          }
        ]
      };

      chartInstance.current?.setOption(option);
      setIsMapLoading(false);
    } catch (error) {
      console.error("Failed to load map data", error);
      setMapError("Unable to load US Map data.");
      setIsMapLoading(false);
    }
  }, [isChartReady]);

  return (
    <div className="flex flex-col h-full bg-[#020617] text-slate-100 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-32 bg-teal-500/10 blur-[100px] pointer-events-none" />

      {/* Top Bar */}
      <div className="h-20 shrink-0 px-8 flex items-center justify-between z-20 bg-gradient-to-b from-slate-900/80 to-transparent">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center tracking-tight">
            <span className="p-2 bg-teal-500/10 rounded-lg mr-3 border border-teal-500/20 shadow-[0_0_15px_rgba(20,184,166,0.2)]">
               <MapIcon className="w-5 h-5 text-teal-400" />
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
               全美传染病态势感知大屏
            </span>
          </h1>
        </div>
        <div className="flex items-center gap-6">
           <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-slate-800/40 rounded-full border border-slate-700/50 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span className="text-xs font-mono text-teal-300 tracking-wide">LIVE DATA STREAM</span>
           </div>
           <div className="text-right hidden sm:block">
              <p className="text-xs text-slate-500 font-mono">LAST UPDATED</p>
              <p className="text-sm font-bold text-slate-300 font-mono">2023-11-15 14:30:00 UTC</p>
           </div>
        </div>
      </div>

      <div className="flex-1 overflow-hidden p-6 pt-0">
        <div className="grid grid-cols-12 gap-6 h-full">
          
          {/* Left Column */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-1 pb-4 custom-scrollbar">
            {/* Stats Card */}
            <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800/60 shadow-xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Activity className="w-16 h-16 text-teal-400" />
               </div>
               <h3 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-6 flex items-center">
                  <span className="w-1 h-4 bg-teal-500 mr-2 rounded-full"></span>
                  全美概览
               </h3>
               <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-end mb-1">
                       <span className="text-3xl font-bold text-white tracking-tight font-mono">1,240,592</span>
                       <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 mb-1">+12.5%</span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">现存确诊 (活跃)</p>
                    <div className="w-full h-1 bg-slate-800 mt-3 rounded-full overflow-hidden">
                       <div className="h-full bg-gradient-to-r from-rose-600 to-orange-500 w-[65%] rounded-full shadow-[0_0_10px_rgba(225,29,72,0.5)]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between items-end mb-1">
                       <span className="text-3xl font-bold text-amber-400 tracking-tight font-mono">1.45</span>
                       <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 mb-1">High Risk</span>
                    </div>
                    <p className="text-xs text-slate-500 font-medium">平均 R0 预测值</p>
                  </div>
               </div>
            </div>

            {/* Trend Chart */}
            <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800/60 shadow-xl flex-1 min-h-[300px] flex flex-col relative">
               <h3 className="text-slate-100 font-bold mb-6 flex items-center text-sm">
                <div className="p-1.5 bg-blue-500/10 rounded mr-2 border border-blue-500/20">
                   <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                </div>
                7日确诊趋势预测
              </h3>
              <div className="flex-1 w-full text-xs min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={CHART_DATA_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#475569" tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#475569" tickLine={false} axisLine={false} />
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <Tooltip content={<CustomTooltip />} cursor={{stroke: '#64748b', strokeWidth: 1, strokeDasharray: '4 4'}} />
                    <Area type="monotone" dataKey="active" name="实际" stroke="#ec4899" strokeWidth={3} fill="url(#colorActive)" />
                    <Area type="monotone" dataKey="predicted" name="预测" stroke="#3b82f6" strokeWidth={3} strokeDasharray="4 4" fill="url(#colorPredicted)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Center Column: Map */}
          <div className="col-span-12 lg:col-span-6 flex flex-col relative">
             <div className="flex-1 bg-slate-900/40 backdrop-blur-sm rounded-2xl border border-slate-700/30 relative overflow-hidden flex flex-col shadow-2xl">
                {/* HUD Decorations */}
                <HUDCorner className="top-0 left-0" />
                <HUDCorner className="top-0 right-0 rotate-90" />
                <HUDCorner className="bottom-0 right-0 rotate-180" />
                <HUDCorner className="bottom-0 left-0 -rotate-90" />
                
                {/* Grid Overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(20,184,166,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(20,184,166,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

                <div className="absolute top-6 left-6 z-10">
                    <div className="bg-slate-950/80 backdrop-blur border border-slate-700 p-3 rounded-lg shadow-lg">
                      <div className="flex items-center gap-2 mb-1">
                         <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
                         <span className="text-[14px] font-bold text-white tracking-wider">预测模型可视化</span>
                      </div>
                      <div className="text-[12px] text-slate-100 font-mono">区域: 美国</div>
                    </div>
                </div>

                {/* ECharts Container with Loading/Error State */}
                <div className="relative w-full h-full z-0 flex items-center justify-center">
                   {isMapLoading && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/50 z-20 backdrop-blur-sm">
                         <Loader2 className="w-10 h-10 text-teal-500 animate-spin mb-3" />
                         <span className="text-teal-400 font-mono text-xs tracking-widest animate-pulse">INITIALIZING GEO-DATA...</span>
                      </div>
                   )}
                   
                   {mapError && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center z-20 bg-slate-950/80 p-6 text-center">
                         <AlertTriangle className="w-12 h-12 text-rose-500 mb-4" />
                         <h3 className="text-rose-400 font-bold mb-2">Data Stream Interrupted</h3>
                         <p className="text-slate-400 text-sm max-w-xs">{mapError}</p>
                         <button 
                            onClick={() => window.location.reload()}
                            className="mt-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-600 text-xs uppercase tracking-wider transition-colors"
                         >
                            Reconnect
                         </button>
                      </div>
                   )}

                   <div ref={chartRef} className="w-full h-full" />
                </div>
             </div>
          </div>

          {/* Right Column */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-6 overflow-y-auto pr-1 pb-4 custom-scrollbar">
            
            {/* Pie Chart */}
            <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800/60 shadow-xl h-[340px]">
               <h3 className="text-slate-100 font-bold mb-6 flex items-center text-sm">
                 <div className="p-1.5 bg-purple-500/10 rounded mr-2 border border-purple-500/20">
                   <Layers className="w-3.5 h-3.5 text-purple-400" />
                 </div>
                 变异株占比 (基因组监测)
               </h3>
               <div className="h-[240px] w-full text-xs">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={CHART_DATA_VARIANTS}
                        innerRadius={65}
                        outerRadius={85}
                        paddingAngle={6}
                        dataKey="value"
                        stroke="none"
                      >
                        {CHART_DATA_VARIANTS.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={['#8b5cf6', '#ec4899', '#f43f5e', '#334155'][index % 4]} className="drop-shadow-[0_0_10px_rgba(0,0,0,0.5)] outline-none" />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                      <Legend 
                        verticalAlign="bottom" 
                        height={36} 
                        iconType="circle"
                        formatter={(value) => <span className="text-slate-400 text-xs ml-1">{value}</span>}
                      />
                    </PieChart>
                 </ResponsiveContainer>
               </div>
            </div>

            {/* Radar Chart */}
            <div className="bg-slate-900/60 backdrop-blur-md p-6 rounded-2xl border border-slate-800/60 shadow-xl flex-1 min-h-[300px] flex flex-col">
              <h3 className="text-slate-100 font-bold mb-2 flex items-center text-sm">
                <div className="p-1.5 bg-orange-500/10 rounded mr-2 border border-orange-500/20">
                  <ShieldAlert className="w-3.5 h-3.5 text-orange-400" />
                </div>
                综合风险评估
              </h3>
              <div className="flex-1 w-full text-xs min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="65%" data={CHART_DATA_RISK}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, dy: 3 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                    <Radar 
                        name="当前毒株" 
                        dataKey="A" 
                        stroke="#f59e0b" 
                        strokeWidth={2}
                        fill="#f59e0b" 
                        fillOpacity={0.2} 
                    />
                    <Tooltip content={<CustomTooltip />} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="mt-2 grid grid-cols-2 gap-2">
                 <div className="bg-slate-950/50 p-2 rounded border border-slate-800 text-center">
                    <div className="text-[10px] text-slate-500 uppercase">人口加权</div>
                    <div className="text-xs font-bold text-orange-400">HIGH</div>
                 </div>
                 <div className="bg-slate-950/50 p-2 rounded border border-slate-800 text-center">
                    <div className="text-[10px] text-slate-500 uppercase">政策强度</div>
                    <div className="text-xs font-bold text-blue-400">MED</div>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;