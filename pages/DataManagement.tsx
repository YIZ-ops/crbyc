import React, { useState } from 'react';
import { Plus, Search, Trash2, Edit2, Save, X, Database, Dna, MapPin, Activity, Filter, ChevronDown, Inbox } from 'lucide-react';
import { EpidemicData, GenomicData, PolicyData, SpatialData } from '../types';
import { MOCK_EPIDEMIC_DATA, MOCK_GENOMIC_DATA, MOCK_POLICY_DATA, MOCK_SPATIAL_DATA } from '../constants';

type DataType = 'policy' | 'genomic' | 'spatial' | 'epidemic';

// Helper component for badges
const Badge = ({ children, color = 'blue' }: { children: React.ReactNode, color?: 'blue'|'amber'|'rose'|'emerald'|'purple' }) => {
  const styles = {
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    amber: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    purple: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  };
  return (
    <span className={`px-2 py-0.5 rounded text-xs font-medium border ${styles[color]} whitespace-nowrap`}>
      {children}
    </span>
  );
};

const DataManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DataType>('policy');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [policyData, setPolicyData] = useState<PolicyData[]>(MOCK_POLICY_DATA);
  const [genomicData, setGenomicData] = useState<GenomicData[]>(MOCK_GENOMIC_DATA);
  const [spatialData, setSpatialData] = useState<SpatialData[]>(MOCK_SPATIAL_DATA);
  const [epidemicData, setEpidemicData] = useState<EpidemicData[]>(MOCK_EPIDEMIC_DATA);

  const [formData, setFormData] = useState<any>({});

  const getTabLabel = (type: DataType) => {
    switch(type) {
      case 'policy': return '公共卫生政策';
      case 'genomic': return '基因组监测';
      case 'spatial': return '空间与人口';
      case 'epidemic': return '流行病学时序';
    }
  };

  const getTabIcon = (type: DataType) => {
    switch(type) {
      case 'policy': return <Database size={16} />;
      case 'genomic': return <Dna size={16} />;
      case 'spatial': return <MapPin size={16} />;
      case 'epidemic': return <Activity size={16} />;
    }
  };

  const handleOpenModal = (record?: any) => {
    setEditingId(record ? record.id : null);
    if (record) {
      setFormData({ ...record });
    } else {
      switch(activeTab) {
        case 'policy': setFormData({ region: '', date: '', policyText: '', intensityChange: '' }); break;
        case 'genomic': setFormData({ variantName: '', reportDate: '', reportSource: '', transmissionAdvantage: '' }); break;
        case 'spatial': setFormData({ state: '', elderlyPopulationRatio: 0, medicalSystemScore: 0, electionResult2020: 'Republican', rankingDescription: '' }); break;
        case 'epidemic': setFormData({ week: '', region: '', hospitalizationRate: 0, reportedCases: 0, vaccinationRate: 0, trendDescription: '' }); break;
      }
    }
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('确认删除此记录？')) return;
    switch(activeTab) {
      case 'policy': setPolicyData(prev => prev.filter(r => r.id !== id)); break;
      case 'genomic': setGenomicData(prev => prev.filter(r => r.id !== id)); break;
      case 'spatial': setSpatialData(prev => prev.filter(r => r.id !== id)); break;
      case 'epidemic': setEpidemicData(prev => prev.filter(r => r.id !== id)); break;
    }
  };

  const handleSave = () => {
    const newId = editingId || Date.now().toString();
    const newRecord = { ...formData, id: newId };

    switch(activeTab) {
      case 'policy': setPolicyData(prev => editingId ? prev.map(r => r.id === editingId ? newRecord : r) : [newRecord, ...prev]); break;
      case 'genomic': setGenomicData(prev => editingId ? prev.map(r => r.id === editingId ? newRecord : r) : [newRecord, ...prev]); break;
      case 'spatial': setSpatialData(prev => editingId ? prev.map(r => r.id === editingId ? newRecord : r) : [newRecord, ...prev]); break;
      case 'epidemic': setEpidemicData(prev => editingId ? prev.map(r => r.id === editingId ? newRecord : r) : [newRecord, ...prev]); break;
    }
    setIsModalOpen(false);
  };

  const renderTableHead = () => {
    const cellClass = "p-4 font-semibold text-xs uppercase tracking-wider text-slate-400";
    switch(activeTab) {
      case 'policy': return <><th className={cellClass}>区域</th><th className={cellClass}>日期</th><th className={cellClass}>政策内容</th><th className={cellClass}>力度变化</th></>;
      case 'genomic': return <><th className={cellClass}>变异株</th><th className={cellClass}>报告日期</th><th className={cellClass}>来源</th><th className={cellClass}>传播特性解析</th></>;
      case 'spatial': return <><th className={cellClass}>州/地区</th><th className={cellClass}>老年人口比</th><th className={cellClass}>医疗评分</th><th className={cellClass}>选举倾向</th><th className={cellClass}>排名描述</th></>;
      case 'epidemic': return <><th className={cellClass}>周次</th><th className={cellClass}>区域</th><th className={cellClass}>住院率 (/万)</th><th className={cellClass}>报告病例</th><th className={cellClass}>趋势描述</th></>;
    }
  };

  const renderTableBody = () => {
    let data: any[] = [];
    switch(activeTab) {
      case 'policy': data = policyData; break;
      case 'genomic': data = genomicData; break;
      case 'spatial': data = spatialData; break;
      case 'epidemic': data = epidemicData; break;
    }

    const filtered = data.filter(item => JSON.stringify(item).toLowerCase().includes(searchTerm.toLowerCase()));

    if (filtered.length === 0) {
      return (
        <tr>
          <td colSpan={6} className="p-12 text-center">
             <div className="flex flex-col items-center justify-center text-slate-500">
                <Inbox className="w-12 h-12 mb-3 opacity-50" />
                <p className="text-sm">暂无符合条件的数据记录</p>
             </div>
          </td>
        </tr>
      );
    }

    return filtered.map((record) => (
      <tr key={record.id} className="border-b border-slate-800/50 hover:bg-slate-800/40 transition-colors group">
        {activeTab === 'policy' && (
          <>
            <td className="p-4 text-white font-medium">{record.region}</td>
            <td className="p-4 text-slate-400 font-mono text-sm">{record.date}</td>
            <td className="p-4 text-slate-300">{record.policyText}</td>
            <td className="p-4"><Badge color="amber">{record.intensityChange}</Badge></td>
          </>
        )}
        {activeTab === 'genomic' && (
          <>
            <td className="p-4 text-purple-300 font-bold font-mono">{record.variantName}</td>
            <td className="p-4 text-slate-400 font-mono text-sm">{record.reportDate}</td>
            <td className="p-4 text-slate-300 text-sm">{record.reportSource}</td>
            <td className="p-4"><Badge color="rose">{record.transmissionAdvantage}</Badge></td>
          </>
        )}
        {activeTab === 'spatial' && (
          <>
            <td className="p-4 text-white font-medium">{record.state}</td>
            <td className="p-4 text-slate-300">{record.elderlyPopulationRatio}%</td>
            <td className="p-4">
                <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500" style={{width: `${record.medicalSystemScore}%`}}></div>
                    </div>
                    <span className="text-xs text-slate-400">{record.medicalSystemScore}</span>
                </div>
            </td>
            <td className="p-4">
              <Badge color={record.electionResult2020 === 'Democrat' ? 'blue' : 'rose'}>
                {record.electionResult2020}
              </Badge>
            </td>
            <td className="p-4 text-slate-400 text-sm italic">{record.rankingDescription}</td>
          </>
        )}
        {activeTab === 'epidemic' && (
          <>
            <td className="p-4 text-teal-400 font-mono text-sm">{record.week}</td>
            <td className="p-4 text-white">{record.region}</td>
            <td className="p-4 text-slate-300">{record.hospitalizationRate}</td>
            <td className="p-4 text-white font-mono">{record.reportedCases.toLocaleString()}</td>
            <td className="p-4"><span className="text-slate-400 text-sm">{record.trendDescription}</span></td>
          </>
        )}
        <td className="p-4 text-right">
          <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => handleOpenModal(record)} className="p-1.5 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded transition-colors"><Edit2 size={16} /></button>
            <button onClick={() => handleDelete(record.id)} className="p-1.5 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded transition-colors"><Trash2 size={16} /></button>
          </div>
        </td>
      </tr>
    ));
  };

  const renderFormFields = () => {
    const inputClass = "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/50 transition-all";
    const labelClass = "block text-xs font-medium text-slate-400 mb-1";
    
    switch(activeTab) {
      case 'policy': return (
        <>
          <div><label className={labelClass}>区域</label><input className={inputClass} value={formData.region || ''} onChange={e => setFormData({...formData, region: e.target.value})} /></div>
          <div><label className={labelClass}>日期</label><input type="date" className={inputClass} value={formData.date || ''} onChange={e => setFormData({...formData, date: e.target.value})} /></div>
          <div className="col-span-2"><label className={labelClass}>政策内容</label><input className={inputClass} value={formData.policyText || ''} onChange={e => setFormData({...formData, policyText: e.target.value})} /></div>
          <div className="col-span-2"><label className={labelClass}>力度变化</label><input className={inputClass} placeholder="e.g. 强制 -> 建议" value={formData.intensityChange || ''} onChange={e => setFormData({...formData, intensityChange: e.target.value})} /></div>
        </>
      );
      case 'genomic': return (
        <>
          <div><label className={labelClass}>变异株名称</label><input className={inputClass} value={formData.variantName || ''} onChange={e => setFormData({...formData, variantName: e.target.value})} /></div>
          <div><label className={labelClass}>报告日期</label><input type="date" className={inputClass} value={formData.reportDate || ''} onChange={e => setFormData({...formData, reportDate: e.target.value})} /></div>
          <div><label className={labelClass}>来源组织</label><input className={inputClass} value={formData.reportSource || ''} onChange={e => setFormData({...formData, reportSource: e.target.value})} /></div>
          <div className="col-span-2"><label className={labelClass}>传播特性/优势描述</label><input className={inputClass} value={formData.transmissionAdvantage || ''} onChange={e => setFormData({...formData, transmissionAdvantage: e.target.value})} /></div>
        </>
      );
      case 'spatial': return (
        <>
          <div><label className={labelClass}>州/地区</label><input className={inputClass} value={formData.state || ''} onChange={e => setFormData({...formData, state: e.target.value})} /></div>
          <div><label className={labelClass}>老年人口比例 (%)</label><input type="number" className={inputClass} value={formData.elderlyPopulationRatio ?? ''} onChange={e => setFormData({...formData, elderlyPopulationRatio: e.target.value === '' ? '' : parseFloat(e.target.value)})} /></div>
          <div><label className={labelClass}>医疗系统评分</label><input type="number" className={inputClass} value={formData.medicalSystemScore ?? ''} onChange={e => setFormData({...formData, medicalSystemScore: e.target.value === '' ? '' : parseFloat(e.target.value)})} /></div>
          <div>
              <label className={labelClass}>2020 选举结果</label>
              <select className={inputClass} value={formData.electionResult2020 || 'Republican'} onChange={e => setFormData({...formData, electionResult2020: e.target.value})}>
                  <option value="Republican">Republican (红)</option>
                  <option value="Democrat">Democrat (蓝)</option>
              </select>
          </div>
          <div className="col-span-2"><label className={labelClass}>排名描述</label><input className={inputClass} value={formData.rankingDescription || ''} onChange={e => setFormData({...formData, rankingDescription: e.target.value})} /></div>
        </>
      );
      case 'epidemic': return (
        <>
           <div><label className={labelClass}>周次 (e.g. 2023-W40)</label><input className={inputClass} value={formData.week || ''} onChange={e => setFormData({...formData, week: e.target.value})} /></div>
           <div><label className={labelClass}>区域</label><input className={inputClass} value={formData.region || ''} onChange={e => setFormData({...formData, region: e.target.value})} /></div>
           <div><label className={labelClass}>住院率 (每万人口)</label><input type="number" className={inputClass} value={formData.hospitalizationRate ?? ''} onChange={e => setFormData({...formData, hospitalizationRate: e.target.value === '' ? '' : parseFloat(e.target.value)})} /></div>
           <div><label className={labelClass}>报告病例数</label><input type="number" className={inputClass} value={formData.reportedCases ?? ''} onChange={e => setFormData({...formData, reportedCases: e.target.value === '' ? '' : parseInt(e.target.value)})} /></div>
           <div className="col-span-2"><label className={labelClass}>趋势描述</label><input className={inputClass} value={formData.trendDescription || ''} onChange={e => setFormData({...formData, trendDescription: e.target.value})} /></div>
        </>
      );
    }
  }

  return (
    <div className="p-6 md:p-8 h-full flex flex-col bg-[#020617] text-slate-200">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">核心数据资产管理</h1>
          <p className="text-slate-400 text-sm max-w-xl">
             系统核心知识库。用于支持大模型 RAG (检索增强生成) 与时空预测算法的基础数据集。
          </p>
        </div>
        <div className="flex gap-2">
            <div className="bg-slate-900 border border-slate-700 rounded-lg p-1 flex">
                {(['policy', 'genomic', 'spatial', 'epidemic'] as DataType[]).map(type => (
                <button
                    key={type}
                    onClick={() => setActiveTab(type)}
                    className={`flex items-center px-4 py-2 rounded-md transition-all text-sm font-medium
                    ${activeTab === type 
                        ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/20' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'}`}
                >
                    <span className="mr-2 hidden md:inline">{getTabIcon(type)}</span>
                    {getTabLabel(type)}
                </button>
                ))}
            </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-slate-900/50 backdrop-blur border border-slate-800 rounded-t-xl p-4 flex flex-col sm:flex-row justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
          <input 
            type="text" 
            placeholder="搜索记录..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 text-slate-200 pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/50 transition-all text-sm"
          />
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center justify-center bg-teal-600 hover:bg-teal-500 text-white px-4 py-2 rounded-lg transition-all shadow-lg shadow-teal-900/20 font-medium text-sm hover:scale-105 active:scale-95"
        >
          <Plus size={16} className="mr-2" />
          添加新记录
        </button>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-hidden bg-slate-900/30 backdrop-blur border-x border-b border-slate-800 rounded-b-xl shadow-2xl relative">
        <div className="absolute inset-0 overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 sticky top-0 backdrop-blur-md z-10 shadow-sm">
                {renderTableHead()}
                <th className="p-4 font-semibold text-xs uppercase tracking-wider text-slate-400 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {renderTableBody()}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 ring-1 ring-white/10">
            <div className="p-5 border-b border-slate-800 flex justify-between items-center bg-slate-950/50">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                 <div className="p-1.5 bg-teal-500/10 rounded border border-teal-500/20">
                     {getTabIcon(activeTab)}
                 </div>
                 {editingId ? 'Edit Record' : 'Create New Record'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white transition-colors hover:bg-slate-800 rounded-full p-1">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
               {renderFormFields()}
            </div>

            <div className="p-5 border-t border-slate-800 bg-slate-950/30 flex justify-end gap-3">
              <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-400 hover:text-white transition-colors">Cancel</button>
              <button onClick={handleSave} className="px-6 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg flex items-center shadow-lg shadow-teal-500/20 text-sm font-medium transition-transform active:scale-95">
                <Save size={16} className="mr-2" /> Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DataManagement;