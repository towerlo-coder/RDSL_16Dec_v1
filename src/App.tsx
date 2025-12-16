import React, { useState, useEffect, FormEvent } from 'react';

// --- Type Definitions (TypeScript) ---

interface Order {
  id: string;
  source: string;
  product: string;
  qty: string;
  from: string;
  to: string;
  tags: string[];
  sla: string;
  status: string;
  sapStatus: string;
  category: 'urgent' | 'error' | 'approval' | 'shipment';
  time: string;
  batch?: string;
  trackingNo?: string;
}

interface InventoryItem {
  batch: string;
  product: string;
  qty: number;
  type?: string;
  warehouse: string;
  expiry: string;
  status: string;
  safetyStock?: number;
}

interface ReconciliationItem {
  id: string | number;
  product: string;
  sapQty: number;
  wmsQty: number;
  diff: number;
  reason: string;
}

interface IconProps {
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

// --- Inline Icons Wrapper ---
const IconWrapper: React.FC<IconProps> = ({
  children,
  size = 24,
  className = '',
}) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    {children}
  </svg>
);

// --- Re-declaring icons for completeness ---
const LayoutDashboard: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </IconWrapper>
);
const Truck: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </IconWrapper>
);
const AlertTriangle: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <path d="M12 9v4" />
    <path d="M12 17h.01" />
  </IconWrapper>
);
const Package: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="m7.5 4.27 9 5.15" />
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22v-9.9" />
  </IconWrapper>
);
const FileText: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
    <path d="M14 2v4a2 2 0 0 0 2 2h4" />
    <path d="M10 9H8" />
    <path d="M16 13H8" />
    <path d="M16 17H8" />
  </IconWrapper>
);
const Smartphone: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <rect width="14" height="20" x="5" y="2" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </IconWrapper>
);
const RefreshCw: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
    <path d="M21 3v5h-5" />
    <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
    <path d="M8 16H3v5" />
  </IconWrapper>
);
const Search: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </IconWrapper>
);
const MapPin: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </IconWrapper>
);
const CheckCircle: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <path d="m9 11 3 3L22 4" />
  </IconWrapper>
);
const Thermometer: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
  </IconWrapper>
);
const Clock: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </IconWrapper>
);
const ShieldAlert: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    <path d="M12 8v4" />
    <path d="M12 16h.01" />
  </IconWrapper>
);
const ArrowRightLeft: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="m16 3 4 4-4 4" />
    <path d="M20 7H4" />
    <path d="m8 21-4-4 4-4" />
    <path d="M4 17h16" />
  </IconWrapper>
);
const ChevronRight: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="m9 18 6-6-6-6" />
  </IconWrapper>
);
const User: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </IconWrapper>
);
const Phone: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </IconWrapper>
);
const ArrowLeft: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </IconWrapper>
);
const Filter: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
  </IconWrapper>
);
const Snowflake: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <line x1="2" x2="22" y1="12" y2="12" />
    <line x1="12" x2="12" y1="2" y2="22" />
    <path d="m20 16-4-4 4-4" />
    <path d="m4 8 4 4-4 4" />
    <path d="m16 4-4 4-4-4" />
    <path d="m8 20 4-4 4 4" />
  </IconWrapper>
);
const Box: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.29 8.7 12 13.44 20.71 8.7" />
    <line x1="12" x2="12" y1="22" y2="13.44" />
  </IconWrapper>
);
const Zap: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </IconWrapper>
);
const Bike: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <circle cx="5.5" cy="17.5" r="3.5" />
    <circle cx="18.5" cy="17.5" r="3.5" />
    <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2" />
    <path d="M5 17.5h14" />
  </IconWrapper>
);
const Activity: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </IconWrapper>
);
const Server: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
    <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
    <line x1="6" x2="6.01" y1="6" y2="6" />
    <line x1="6" x2="6.01" y1="18" y2="18" />
  </IconWrapper>
);
const Bell: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </IconWrapper>
);
const TrendingUp: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </IconWrapper>
);
const BarChart2: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <line x1="18" x2="18" y1="20" y2="10" />
    <line x1="12" x2="12" y1="20" y2="4" />
    <line x1="6" x2="6" y1="20" y2="14" />
  </IconWrapper>
);
const Plus: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M5 12h14" />
    <path d="M12 5v14" />
  </IconWrapper>
);
const X: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </IconWrapper>
);
const Edit3: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
  </IconWrapper>
);
const Save: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </IconWrapper>
);
const ClipboardList: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
    <path d="M12 11h4" />
    <path d="M12 16h4" />
    <path d="M8 11h.01" />
    <path d="M8 16h.01" />
  </IconWrapper>
);
const Layers: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </IconWrapper>
);
const Archive: React.FC<IconProps> = (props) => (
  <IconWrapper {...props}>
    <rect width="20" height="5" x="2" y="3" rx="1" />
    <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
    <path d="M10 12h4" />
  </IconWrapper>
);

// --- Mock Components for Charts ---
const TempChart = () => (
  <div className="h-32 flex items-end space-x-1 mt-4 border-b border-l border-slate-200 p-2 relative">
    <div className="absolute top-0 right-0 text-xs text-red-400 font-bold border-b border-dashed border-red-300 w-full text-right pr-2">
      Max 8°C
    </div>
    <div className="absolute bottom-10 right-0 text-xs text-blue-400 font-bold border-b border-dashed border-blue-300 w-full text-right pr-2">
      Min 2°C
    </div>
    {[
      4, 4.2, 4.5, 5.1, 4.8, 4.3, 4.1, 3.9, 4.0, 4.2, 4.6, 5.0, 5.5, 5.2, 4.9,
      4.5,
    ].map((val, i) => (
      <div
        key={i}
        className="bg-blue-500 w-full rounded-t opacity-80 hover:opacity-100 transition-opacity"
        style={{ height: `${val * 10}%` }}
        title={`${val}°C`}
      ></div>
    ))}
  </div>
);

const OrderTrendChart = () => {
  const data = [
    { day: '周一', total: 120, error: 5 },
    { day: '周二', total: 145, error: 8 },
    { day: '周三', total: 132, error: 2 },
    { day: '周四', total: 180, error: 12 },
    { day: '周五', total: 155, error: 6 },
    { day: '周六', total: 90, error: 3 },
    { day: '周日', total: 85, error: 1 },
  ];
  const max = 200;

  return (
    <div className="h-full w-full flex flex-col justify-end pt-4">
      <div className="flex justify-between items-end h-40 px-2 space-x-4">
        {data.map((item, i) => (
          <div
            key={i}
            className="w-full flex flex-col justify-end relative group h-full"
          >
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
              总量: {item.total} | 异常: {item.error}
            </div>
            <div className="w-full bg-slate-100 rounded-t relative overflow-hidden h-full flex items-end">
              <div
                className="w-full bg-blue-500 rounded-t absolute bottom-0"
                style={{ height: `${(item.total / max) * 100}%` }}
              ></div>
              <div
                className="w-full bg-red-400 absolute bottom-0 z-10 opacity-80"
                style={{ height: `${(item.error / max) * 100}%` }}
              ></div>
            </div>
            <div className="text-xs text-slate-400 mt-2 text-center">
              {item.day}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center space-x-4 mt-2 text-xs">
        <div className="flex items-center">
          <span className="w-2 h-2 bg-blue-500 rounded-full mr-1"></span>{' '}
          正常订单
        </div>
        <div className="flex items-center">
          <span className="w-2 h-2 bg-red-400 rounded-full mr-1"></span>{' '}
          异常/人工
        </div>
      </div>
    </div>
  );
};

const WarehouseLoad = () => (
  <div className="space-y-4">
    {[
      {
        name: '上海嘉里仓 (冷链)',
        load: 85,
        color: 'bg-red-500',
        status: '高负载',
      },
      {
        name: '北京外运仓 (常温)',
        load: 45,
        color: 'bg-green-500',
        status: '正常',
      },
      { name: '广州分仓', load: 60, color: 'bg-yellow-500', status: '中等' },
      { name: '成都转运中心', load: 30, color: 'bg-green-500', status: '空闲' },
    ].map((wh, i) => (
      <div key={i}>
        <div className="flex justify-between text-sm mb-1">
          <span className="text-slate-600 font-medium">{wh.name}</span>
          <span
            className={`text-xs px-1.5 py-0.5 rounded ${
              wh.load > 80
                ? 'bg-red-50 text-red-600'
                : 'text-slate-400 bg-slate-50'
            }`}
          >
            {wh.status} ({wh.load}%)
          </span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={`h-full ${wh.color} rounded-full`}
            style={{ width: `${wh.load}%` }}
          ></div>
        </div>
      </div>
    ))}
  </div>
);

const SCLCPDemo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [drillDownView, setDrillDownView] = useState<string | null>(null);
  const [trackingViewMode, setTrackingViewMode] = useState<'list' | 'detail'>(
    'list'
  );
  const [selectedTrackingOrder, setSelectedTrackingOrder] =
    useState<Order | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // --- Auto-Inject Tailwind CSS ---
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdn.tailwindcss.com';
    script.async = true;
    document.head.appendChild(script);
    return () => {};
  }, []);

  // --- State for Modals ---
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [isInterventionModalOpen, setIsInterventionModalOpen] = useState(false);
  const [isStocktakeModalOpen, setIsStocktakeModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);

  const [selectedOrderForIntervention, setSelectedOrderForIntervention] =
    useState<Order | null>(null);

  // --- Mock Data ---

  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'URG-001',
      source: 'FSE App',
      product: '主板 (Cobas e411)',
      qty: '1 Pc',
      from: '上海嘉里仓',
      to: '上海瑞金医院',
      tags: ['急救', '需SN扫描'],
      sla: '剩余 1h',
      status: '已发货',
      sapStatus: 'Linkage Pending',
      category: 'urgent',
      time: '昨晚 22:15',
      batch: 'B2305 (FEFO)',
    },
    {
      id: 'URG-002',
      source: 'FSE App',
      product: '激光发射器',
      qty: '1 Pc',
      from: '北京分仓',
      to: '北京协和医院',
      tags: ['急救', '易碎'],
      sla: '剩余 2h',
      status: '拣货中',
      sapStatus: 'Synced',
      category: 'urgent',
      time: '今日 08:30',
      batch: 'SN-9981',
    },
    {
      id: 'URG-003', // SLA Breach Scenario
      source: 'FSE App',
      product: '采样针组件',
      qty: '2 Pcs',
      from: '广州分仓',
      to: '中山大学附属一院',
      tags: ['急救'],
      sla: '已超时 10min',
      status: '待分配',
      sapStatus: 'Synced',
      category: 'urgent',
      time: '今日 08:00',
      batch: '待定',
    },
    {
      id: 'SO-ERR-01',
      source: 'SAP ERP',
      product: '免疫试剂盒 A',
      qty: '50 Boxes',
      from: '上海嘉里仓',
      to: '南京鼓楼医院',
      tags: ['冷链'],
      sla: 'N/A',
      status: '路由失败',
      sapStatus: 'Error: SKU Not Found',
      category: 'error',
      time: '今日 09:05',
      batch: '-',
    },
    {
      id: 'RET-001',
      source: 'FSE App',
      product: '旧主板 (坏件)',
      qty: '1 Pc',
      from: 'FSE 张工',
      to: '上海逆向仓',
      tags: ['RMA退货', '需鉴定'],
      sla: '24h 内审核',
      status: '待审核',
      sapStatus: 'N/A',
      category: 'approval',
      time: '昨晚 18:00',
    },
    {
      id: 'SO-88231022',
      source: 'SAP ERP',
      product: '生化试剂盒 (冷链)',
      qty: '100 Boxes',
      from: '上海嘉里仓',
      to: '西藏自治区人民医院',
      tags: ['冷链', '空运'],
      sla: '剩余 4h',
      status: '待路由',
      sapStatus: 'Synced',
      category: 'shipment',
      time: '今日 09:30',
      batch: 'B2306',
    },
    {
      id: 'SO-88231023',
      source: 'SAP ERP',
      product: 'Cobas c702 分析仪',
      qty: '1 Unit',
      from: '上海重货仓',
      to: '北京协和医院',
      tags: ['设备', '租赁', '需SN'],
      sla: '剩余 6h',
      status: '拣货中',
      sapStatus: 'Synced',
      category: 'shipment',
      time: '今日 10:00',
    },
  ]);

  // Inventory Data with Types and Safety Stock
  const [inventory, setInventory] = useState<InventoryItem[]>([
    {
      batch: 'B2305',
      product: '免疫试剂 A',
      qty: 500,
      type: '库存商品',
      warehouse: '上海嘉里仓',
      expiry: '2025-06-01',
      status: 'Available',
      safetyStock: 200,
    },
    {
      batch: 'B2306',
      product: '免疫试剂 A',
      qty: 1200,
      type: '库存商品',
      warehouse: '上海嘉里仓',
      expiry: '2025-12-01',
      status: 'Available',
      safetyStock: 200,
    },
    {
      batch: 'B2307',
      product: '清洗液 (Consumable)',
      qty: 300,
      type: '耗材',
      warehouse: '北京外运仓',
      expiry: '2026-01-01',
      status: 'Available',
      safetyStock: 100,
    },
    {
      batch: 'SN-007',
      product: 'Cobas e411 (租赁)',
      qty: 1,
      type: '固定资产',
      warehouse: '瑞金医院(院内库)',
      expiry: '-',
      status: 'In-Use',
      safetyStock: 0,
    },
    {
      batch: 'SN-009',
      product: 'Cobas e801',
      qty: 1,
      type: '固定资产',
      warehouse: '上海重货仓',
      expiry: '-',
      status: 'Available',
      safetyStock: 0,
    },
    {
      batch: 'B2308',
      product: '采样管',
      qty: 45,
      type: '耗材',
      warehouse: '广州分仓',
      expiry: '2025-10-01',
      status: 'Available',
      safetyStock: 100,
    }, // Low Stock
  ]);

  const [reconciliation, setReconciliation] = useState<ReconciliationItem[]>([
    {
      id: 'SO-888',
      product: '血糖试纸',
      sapQty: 100,
      wmsQty: 99,
      diff: -1,
      reason: 'SAP 接口卡住未过账',
    },
    {
      id: 'SO-889',
      product: '采血针',
      sapQty: 5000,
      wmsQty: 5000,
      diff: 0,
      reason: '-',
    },
  ]);

  const stats = {
    pendingShipment: 152,
    urgentOrders: orders.filter((o) => o.category === 'urgent').length,
    interfaceErrors: orders.filter((o) => o.category === 'error').length,
    pendingApproval: orders.filter((o) => o.category === 'approval').length,
  };

  // --- Actions ---

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleLinkage = (orderId: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId
          ? { ...order, sapStatus: 'Linked (Success)' }
          : order
      )
    );
    triggerToast(`订单 ${orderId} 已成功关联 SAP 补单！`);
  };

  const handleRoute = (orderId: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: '已分仓 (空运冷链)' } : order
      )
    );
    triggerToast(`订单 ${orderId} 智能路由计算完成：自动拆单 (试剂走冷链)`);
  };

  const handleFreeze = (batch: string) => {
    setInventory(
      inventory.map((item) =>
        item.batch === batch ? { ...item, status: 'Blocked (QA Hold)' } : item
      )
    );
    triggerToast(`批次 ${batch} 已被 QA 锁定，全仓停止发货！`);
  };

  const handleReconcile = (id: string | number) => {
    setReconciliation(reconciliation.filter((item) => item.id !== id));
    triggerToast(`差异条目 ${id} 已重发接口，账目已平！`);
  };

  const handleExpedite = (orderId: string) => {
    triggerToast(
      `已对订单 ${orderId} 发送最高级催办指令 (SMS/电话通知 3PL 经理)！`
    );
  };

  const handleSwitchCarrier = (orderId: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId
          ? { ...order, status: '已改派 (同城急送)', sla: '重新计算' }
          : order
      )
    );
    triggerToast(`订单 ${orderId} 已拦截并改派为 [同城急送]！`);
  };

  const handleCreateManualOrder = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newOrder: Order = {
      id: `MAN-${Math.floor(Math.random() * 10000)}`,
      source: '人工录入 (Manual)',
      product: formData.get('product') as string,
      qty: formData.get('qty') as string,
      from: '上海嘉里仓 (Default)',
      to: formData.get('customer') as string,
      tags: ['人工单', 'Normal'],
      sla: 'N/A',
      status: '待路由',
      sapStatus: 'Local Only',
      category: 'shipment',
      time: '刚刚',
      batch: '系统自动分配',
    };
    setOrders([newOrder, ...orders]);
    setIsManualModalOpen(false);
    triggerToast(`人工订单 ${newOrder.id} 创建成功！`);
  };

  const handleInterventionSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedOrderForIntervention) return;
    const formData = new FormData(e.currentTarget);
    const newWh = formData.get('warehouse') as string;
    const newBatch = formData.get('batch') as string;

    setOrders(
      orders.map((o) =>
        o.id === selectedOrderForIntervention.id
          ? {
              ...o,
              from: newWh,
              batch: newBatch,
              status: '人工干预 (Intervened)',
              tags: [...o.tags, '已改派'],
            }
          : o
      )
    );

    setIsInterventionModalOpen(false);
    triggerToast(
      `订单 ${selectedOrderForIntervention.id} 干预成功：仓库已变更为 ${newWh}`
    );
  };

  const handleStocktakeSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsStocktakeModalOpen(false);
    triggerToast('盘点指令 (Stocktake Request) 已成功下发至 3PL WMS！');
  };

  const handleTransferSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsTransferModalOpen(false);
    triggerToast('库存调拨单 (Transfer Order) 已生成，等待 3PL 确认。');
  };

  // --- Navigation Handlers ---
  const handleNavToTrackingDetail = (order: Order) => {
    setSelectedTrackingOrder(order);
    setTrackingViewMode('detail');
  };
  const handleBackToTrackingList = () => {
    setTrackingViewMode('list');
    setSelectedTrackingOrder(null);
  };
  const handleKpiClick = (view: string) => {
    setDrillDownView(view);
  };
  const handleBackToDashboard = () => {
    setDrillDownView(null);
  };
  const openInterventionModal = (order: Order) => {
    setSelectedOrderForIntervention(order);
    setIsInterventionModalOpen(true);
  };

  // --- Components ---

  const SidebarItem = ({
    id,
    icon: Icon,
    label,
  }: {
    id: string;
    icon: React.FC<any>;
    label: string;
  }) => (
    <button
      onClick={() => {
        setActiveTab(id);
        setDrillDownView(null);
        if (id === 'tracking') setTrackingViewMode('list');
      }}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
        activeTab === id
          ? 'bg-blue-600 text-white shadow-md'
          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  const KpiCard = ({
    title,
    value,
    icon: Icon,
    color,
    subText,
    onClick,
  }: {
    title: string;
    value: number | string;
    icon: React.FC<any>;
    color: string;
    subText?: string;
    onClick?: () => void;
  }) => (
    <div
      onClick={onClick}
      className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-start justify-between hover:shadow-md hover:border-blue-200 transition-all cursor-pointer group"
    >
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1 group-hover:text-blue-600 transition-colors flex items-center">
          {title}{' '}
          <ChevronRight
            size={14}
            className="opacity-0 group-hover:opacity-100 ml-1 transition-opacity"
          />
        </p>
        <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
        {subText && (
          <p className="text-xs mt-2 font-medium" style={{ color }}>
            {subText}
          </p>
        )}
      </div>
      <div
        className={`p-3 rounded-lg bg-opacity-10`}
        style={{ backgroundColor: color + '20' }}
      >
        <Icon size={24} style={{ color: color }} />
      </div>
    </div>
  );

  const TagBadge = ({ label }: { label: string }) => {
    let colorClass = 'bg-slate-100 text-slate-600';
    if (label.includes('冷链'))
      colorClass = 'bg-cyan-50 text-cyan-600 border border-cyan-100';
    if (label.includes('急救'))
      colorClass = 'bg-red-50 text-red-600 border border-red-100';
    if (
      label.includes('易碎') ||
      label.includes('设备') ||
      label.includes('需SN')
    )
      colorClass = 'bg-amber-50 text-amber-600 border border-amber-100';
    if (label.includes('RMA'))
      colorClass = 'bg-purple-50 text-purple-600 border border-purple-100';
    if (label.includes('人工') || label.includes('干预'))
      colorClass = 'bg-orange-50 text-orange-600 border border-orange-100';
    return (
      <span
        className={`px-2 py-0.5 rounded text-xs font-medium mr-2 flex items-center ${colorClass}`}
      >
        {label.includes('冷链') && <Snowflake size={10} className="mr-1" />}
        {label.includes('易碎') && <Box size={10} className="mr-1" />}
        {label}
      </span>
    );
  };

  const StatusBadge = ({ status }: { status: string }) => {
    let style = 'bg-slate-100 text-slate-600';
    if (
      status.includes('High') ||
      status.includes('超时') ||
      status.includes('失败') ||
      status.includes('Blocked')
    )
      style = 'bg-red-100 text-red-700';
    if (
      status.includes('Linked') ||
      status.includes('Synced') ||
      status === 'Available'
    )
      style = 'bg-green-100 text-green-700';
    if (
      status.includes('Pending') ||
      status.includes('待') ||
      status.includes('拣货中') ||
      status === 'In-Use'
    )
      style = 'bg-amber-100 text-amber-700';
    if (
      status.includes('已分仓') ||
      status.includes('改派') ||
      status.includes('干预')
    )
      style = 'bg-blue-100 text-blue-700';
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${style}`}>
        {status}
      </span>
    );
  };

  // --- Views ---

  // Enhanced Inventory View
  const StockManagementView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 animate-fade-in h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800 flex items-center">
            <ShieldAlert className="mr-2 text-blue-600" size={24} />
            库存管理指挥中心 (Stock Hub)
          </h3>
          <p className="text-sm text-slate-500">
            RFP 4.2: 多类型库存、效期控制、安全库存与盘点调拨
          </p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsTransferModalOpen(true)}
            className="px-3 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 flex items-center"
          >
            <ArrowRightLeft size={16} className="mr-1" /> 库存调拨
          </button>
          <button
            onClick={() => setIsStocktakeModalOpen(true)}
            className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 flex items-center shadow-sm"
          >
            <ClipboardList size={16} className="mr-1" /> 发起盘点
          </button>
        </div>
      </div>

      {/* Stock Filters */}
      <div className="flex space-x-2 mb-4 border-b border-slate-100 pb-4">
        {['全部', '库存商品', '固定资产 (资产)', '寄售库存', '低水位预警'].map(
          (filter, idx) => (
            <button
              key={filter}
              className={`px-4 py-1.5 rounded-full text-sm font-medium ${
                idx === 0
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {filter}
            </button>
          )
        )}
        <div className="ml-auto relative">
          <Search
            className="absolute left-2.5 top-2 text-slate-400"
            size={16}
          />
          <input
            type="text"
            placeholder="搜索批号/产品..."
            className="pl-9 pr-4 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 sticky top-0">
            <tr className="text-slate-500 text-sm font-medium">
              <th className="py-3 pl-4">批次/序列号</th>
              <th className="py-3">产品名称</th>
              <th className="py-3">类型 (Type)</th>
              <th className="py-3">仓库位置</th>
              <th className="py-3">数量 (Qty)</th>
              <th className="py-3">效期 (FEFO)</th>
              <th className="py-3">状态</th>
              <th className="py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inventory.map((item, index) => (
              <tr
                key={index}
                className={`transition-colors hover:bg-slate-50 ${
                  item.qty < (item.safetyStock || 0) &&
                  (item.safetyStock || 0) > 0
                    ? 'bg-red-50'
                    : ''
                }`}
              >
                <td className="py-4 pl-4 font-medium text-slate-700">
                  {item.batch}
                </td>
                <td className="py-4">{item.product}</td>
                <td className="py-4">
                  <span
                    className={`text-xs px-2 py-1 rounded-full font-medium border ${
                      item.type === '固定资产'
                        ? 'bg-purple-50 text-purple-700 border-purple-100'
                        : item.type === '耗材'
                        ? 'bg-gray-50 text-gray-600 border-gray-200'
                        : 'bg-blue-50 text-blue-700 border-blue-100'
                    }`}
                  >
                    {item.type}
                  </span>
                </td>
                <td className="py-4 text-slate-600 flex items-center">
                  {item.warehouse.includes('院内') && (
                    <MapPin size={12} className="mr-1 text-orange-500" />
                  )}
                  {item.warehouse}
                </td>
                <td className="py-4">
                  <div className="flex items-center">
                    <span className="font-bold mr-2">{item.qty}</span>
                    {item.qty < (item.safetyStock || 0) && (
                      <span className="flex items-center text-xs text-red-600 bg-red-100 px-1.5 py-0.5 rounded">
                        <AlertTriangle size={10} className="mr-1" />{' '}
                        低于安全水位 {item.safetyStock}
                      </span>
                    )}
                  </div>
                </td>
                <td className="py-4 text-sm text-slate-600">{item.expiry}</td>
                <td className="py-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="py-4">
                  {item.status === 'Available' ? (
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleFreeze(item.batch)}
                        className="text-red-600 hover:bg-red-50 px-2 py-1 rounded border border-red-200 text-xs flex items-center"
                      >
                        <ShieldAlert size={12} className="mr-1" /> 冻结
                      </button>
                      <button className="text-slate-600 hover:bg-slate-100 px-2 py-1 rounded border border-slate-200 text-xs flex items-center">
                        <Layers size={12} className="mr-1" /> 移库
                      </button>
                    </div>
                  ) : (
                    <span className="text-slate-400 text-xs flex items-center font-medium">
                      <ShieldAlert size={12} className="mr-1" /> 已管控
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ... (Other views like OrderListView, DashboardView, OrderCenterView, ReconciliationView, TrackingModule remain the same as previous)
  const OrderListView = ({ type }: { type: string }) => {
    let title = '';
    let filterCategory = '';
    switch (type) {
      case 'urgent':
        title = 'SLA 紧急预警订单列表';
        filterCategory = 'urgent';
        break;
      case 'error':
        title = '接口异常监控列表';
        filterCategory = 'error';
        break;
      case 'approval':
        title = '待审核任务列表';
        filterCategory = 'approval';
        break;
      case 'shipment':
        title = '今日待发货明细';
        filterCategory = 'shipment';
        break;
      default:
        title = '订单列表';
    }
    const displayOrders =
      filterCategory === 'shipment'
        ? orders
        : orders.filter((o) => o.category === filterCategory);
    return (
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 animate-fade-in h-full flex flex-col">
        <div className="flex items-center mb-6 flex-shrink-0">
          <button
            onClick={handleBackToDashboard}
            className="mr-4 p-2 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div>
            <h3 className="text-lg font-bold text-slate-800">{title}</h3>
            <p className="text-sm text-slate-500">
              共找到 {displayOrders.length} 条相关记录
            </p>
          </div>
        </div>
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200 sticky top-0">
              <tr className="text-slate-500 text-sm font-medium">
                <th className="py-3 pl-4">单号</th>
                <th className="py-3">SKU</th>
                <th className="py-3">物流信息</th>
                <th className="py-3">特性</th>
                <th className="py-3">SLA</th>
                <th className="py-3">状态</th>
                <th className="py-3">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {displayOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-slate-50 transition-colors"
                >
                  <td className="py-4 pl-4 align-top">
                    <div className="font-bold text-slate-800">{order.id}</div>
                    <div className="text-xs text-slate-500 mt-1">
                      {order.source}
                    </div>
                  </td>
                  <td className="py-4 align-top">
                    <div className="font-medium text-slate-700">
                      {order.product}
                    </div>
                    <div className="text-sm text-slate-500">
                      Qty: {order.qty}
                    </div>
                  </td>
                  <td className="py-4 align-top text-sm text-slate-600">
                    <div>From: {order.from}</div>
                    <div>
                      To: <span className="font-medium">{order.to}</span>
                    </div>
                  </td>
                  <td className="py-4 align-top">
                    <div className="flex flex-wrap gap-y-2">
                      {order.tags.map((tag) => (
                        <TagBadge key={tag} label={tag} />
                      ))}
                    </div>
                  </td>
                  <td className="py-4 align-top">
                    <div
                      className={`text-sm font-bold ${
                        order.sla.includes('超时')
                          ? 'text-red-600'
                          : 'text-slate-600'
                      }`}
                    >
                      {order.sla}
                    </div>
                  </td>
                  <td className="py-4 align-top">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="py-4 align-top">
                    {order.sla.includes('超时') && (
                      <button
                        onClick={() => handleExpedite(order.id)}
                        className="text-red-600 border border-red-200 text-xs px-3 py-1 rounded flex items-center mb-2"
                      >
                        <Zap size={12} className="mr-1" /> 催单
                      </button>
                    )}
                    {order.sapStatus === 'Linkage Pending' && (
                      <button
                        onClick={() => handleLinkage(order.id)}
                        className="text-blue-600 border border-blue-200 text-xs px-3 py-1 rounded"
                      >
                        关联 SAP
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };
  const DashboardView = () => (
    <div className="space-y-6 animate-fade-in pb-10">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <KpiCard
          title="今日待发货"
          value={stats.pendingShipment}
          icon={Package}
          color="#3b82f6"
          subText="+12% 较昨日"
          onClick={() => handleKpiClick('shipment')}
        />
        <KpiCard
          title="SLA 紧急预警"
          value={stats.urgentOrders}
          icon={Clock}
          color="#ef4444"
          subText="需在 2h 内处理"
          onClick={() => handleKpiClick('urgent')}
        />
        <KpiCard
          title="接口异常"
          value={stats.interfaceErrors}
          icon={ArrowRightLeft}
          color="#f59e0b"
          subText="SAP/3PL 连接"
          onClick={() => handleKpiClick('error')}
        />
        <KpiCard
          title="待审核任务"
          value={stats.pendingApproval}
          icon={FileText}
          color="#8b5cf6"
          subText="FSE 补单/退货"
          onClick={() => handleKpiClick('approval')}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col h-80">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-bold text-slate-800 flex items-center">
              <TrendingUp className="mr-2 text-blue-600" size={20} /> 订单趋势
            </h3>
          </div>
          <div className="flex-1">
            <OrderTrendChart />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 h-80 overflow-auto">
          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center">
            <BarChart2 className="mr-2 text-blue-600" size={20} /> 仓库负载
          </h3>
          <WarehouseLoad />
        </div>
      </div>
    </div>
  );
  const OrderCenterView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 animate-fade-in h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-800">
            订单中心 (Order Hub)
          </h3>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setIsManualModalOpen(true)}
            className="px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium flex items-center shadow-sm"
          >
            <Plus size={16} className="mr-1" /> 新建人工单
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 sticky top-0">
            <tr className="text-slate-500 text-sm font-medium">
              <th className="py-3 pl-4">单号</th>
              <th className="py-3">SKU</th>
              <th className="py-3">物流信息</th>
              <th className="py-3">特性</th>
              <th className="py-3">批次</th>
              <th className="py-3">状态</th>
              <th className="py-3">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-slate-50 transition-colors"
              >
                <td className="py-4 pl-4 align-top">
                  <div className="font-bold text-slate-800">{order.id}</div>
                  <div className="text-xs text-slate-500 mt-1">
                    {order.source}
                  </div>
                </td>
                <td className="py-4 align-top">
                  <div className="font-medium text-slate-700">
                    {order.product}
                  </div>
                  <div className="text-sm text-slate-500">Qty: {order.qty}</div>
                </td>
                <td className="py-4 align-top text-sm text-slate-600">
                  <div>From: {order.from}</div>
                  <div>
                    To: <span className="font-medium">{order.to}</span>
                  </div>
                </td>
                <td className="py-4 align-top">
                  <div className="flex flex-wrap gap-y-2">
                    {order.tags.map((tag) => (
                      <TagBadge key={tag} label={tag} />
                    ))}
                  </div>
                </td>
                <td className="py-4 align-top text-sm font-mono text-slate-600">
                  {order.batch}
                </td>
                <td className="py-4 align-top">
                  <StatusBadge status={order.status} />
                </td>
                <td className="py-4 align-top">
                  <button
                    onClick={() => openInterventionModal(order)}
                    className="text-slate-600 border border-slate-200 text-xs px-3 py-1 rounded flex items-center hover:bg-slate-100"
                  >
                    <Edit3 size={12} className="mr-1" /> 干预
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
  const TrackingModule = () => {
    if (trackingViewMode === 'list') {
      return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 animate-fade-in h-full flex flex-col">
          <h3 className="text-xl font-bold text-slate-800 mb-6">
            物流追踪 (TMS) - 发货列表
          </h3>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left">
              <thead className="bg-slate-50 sticky top-0">
                <tr className="text-slate-500 text-sm font-medium">
                  <th className="py-3 pl-4">业务单号</th>
                  <th className="py-3">运单号</th>
                  <th className="py-3">承运商</th>
                  <th className="py-3">目的地</th>
                  <th className="py-3">状态</th>
                  <th className="py-3">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders
                  .filter((o) => o.status === '已发货')
                  .map((order) => (
                    <tr
                      key={order.id}
                      className="hover:bg-slate-50 cursor-pointer"
                      onClick={() => handleNavToTrackingDetail(order)}
                    >
                      <td className="py-4 pl-4 font-medium text-blue-600">
                        {order.id}
                      </td>
                      <td className="py-4 text-sm font-mono text-slate-600">
                        {order.trackingNo || 'SF100...'}
                      </td>
                      <td className="py-4 text-sm">顺丰冷运</td>
                      <td className="py-4 text-sm">{order.to}</td>
                      <td className="py-4">
                        <StatusBadge status="运输中" />
                      </td>
                      <td className="py-4">
                        <button className="text-blue-600 hover:underline text-sm font-medium flex items-center">
                          查看轨迹 <ChevronRight size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    } else {
      const order = selectedTrackingOrder || orders[0];
      return (
        <div className="space-y-6 animate-fade-in">
          <button
            onClick={handleBackToTrackingList}
            className="flex items-center text-slate-500 hover:text-slate-800 transition-colors mb-4"
          >
            <ArrowLeft size={18} className="mr-1" /> 返回列表
          </button>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-bold text-slate-800">
                    物流详情: {order.id}
                  </h3>
                  <StatusBadge status="运输中" />
                </div>
                <p className="text-sm text-slate-500">
                  运单号: {order.trackingNo || 'SF100299384'} | 承运商: 顺丰冷运
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-400">预计送达 (ETA)</p>
                <p className="text-xl font-bold text-blue-600">今日 18:00</p>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 space-y-6 border-r border-slate-100 pr-6">
                <h4 className="font-bold text-slate-700 mb-4">运输轨迹</h4>
                <div className="relative pl-4 border-l-2 border-slate-200 space-y-8">
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1 w-4 h-4 bg-slate-300 rounded-full"></div>
                    <p className="text-sm text-slate-400">08:00 AM</p>
                    <p className="font-medium text-slate-600">
                      已揽收 - {order.from}
                    </p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[21px] top-1 w-4 h-4 bg-blue-500 rounded-full ring-4 ring-blue-100"></div>
                    <p className="text-sm text-slate-400">12:30 PM</p>
                    <p className="font-medium text-slate-800">
                      到达 - 成都转运中心
                    </p>
                    <p className="text-xs text-blue-500 mt-1 flex items-center">
                      <Thermometer size={12} className="mr-1" /> 温度正常
                      (4.2°C)
                    </p>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-2">
                <div className="bg-slate-100 rounded-lg h-48 mb-6 flex items-center justify-center relative border border-slate-200">
                  <MapPin className="text-blue-500 absolute top-10 left-1/4" />
                  <MapPin className="text-red-500 absolute bottom-10 right-1/4" />
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-slate-400 font-medium flex items-center">
                    <Truck className="mr-2" /> 实时地图轨迹 API 集成
                  </div>
                </div>
                <h4 className="font-bold text-slate-700 mb-2 flex items-center">
                  <Thermometer className="mr-2 text-blue-500" size={18} />{' '}
                  全程温度监控
                </h4>
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <TempChart />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };
  const ReconciliationView = () => (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center">
            <RefreshCw className="mr-2 text-blue-600" size={20} /> 智能对账引擎
            (Reconciliation)
          </h3>
          <p className="text-sm text-slate-500">
            自动比对 SAP 账面与 3PL 实物库存快照
          </p>
        </div>
        <button className="px-4 py-2 bg-slate-800 text-white text-sm rounded-lg flex items-center hover:bg-slate-700">
          <RefreshCw size={16} className="mr-2 animate-spin-slow" />{' '}
          重新拉取快照
        </button>
      </div>
      <div className="mb-6 grid grid-cols-3 gap-4">
        <div className="p-4 bg-green-50 rounded-lg border border-green-100 text-center">
          <p className="text-sm text-green-700">匹配成功率</p>
          <p className="text-2xl font-bold text-green-800">99.9%</p>
        </div>
        <div className="p-4 bg-red-50 rounded-lg border border-red-100 text-center">
          <p className="text-sm text-red-700">存在差异 (SKU)</p>
          <p className="text-2xl font-bold text-red-800">
            {reconciliation.length}
          </p>
        </div>
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 text-center">
          <p className="text-sm text-blue-700">总库存价值</p>
          <p className="text-2xl font-bold text-blue-800">¥ 1.28 亿</p>
        </div>
      </div>
      {reconciliation.length > 0 ? (
        <div className="border rounded-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr className="text-slate-500 text-sm">
                <th className="py-3 pl-4">单号</th>
                <th className="py-3">产品名称</th>
                <th className="py-3">SAP 账面</th>
                <th className="py-3">3PL 实盘</th>
                <th className="py-3">差异</th>
                <th className="py-3">原因</th>
                <th className="py-3">处理</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {reconciliation.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 bg-red-50">
                  <td className="py-4 pl-4 font-medium text-slate-700">
                    {item.id}
                  </td>
                  <td className="py-4">{item.product}</td>
                  <td className="py-4">{item.sapQty}</td>
                  <td className="py-4">{item.wmsQty}</td>
                  <td className={`py-4 font-bold text-red-500`}>{item.diff}</td>
                  <td className="py-4 text-sm text-red-600 font-medium">
                    {item.reason}
                  </td>
                  <td className="py-4">
                    <button
                      onClick={() => handleReconcile(item.id)}
                      className="text-blue-600 hover:underline text-sm font-medium border border-blue-200 px-3 py-1 rounded bg-white"
                    >
                      平账
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-48 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
          <CheckCircle className="text-green-500 mb-2" size={48} />
          <p className="text-slate-600 font-medium">所有账目已平，无差异！</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800">
      {showToast && (
        <div className="fixed top-5 right-5 bg-slate-800 text-white px-6 py-3 rounded-lg shadow-lg z-50 flex items-center animate-bounce-in">
          <CheckCircle className="mr-2 text-green-400" size={20} />
          {toastMsg}
        </div>
      )}

      {/* Manual Order Modal */}
      {isManualModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl w-96 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">新建人工订单</h3>
              <button
                onClick={() => setIsManualModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateManualOrder}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    客户
                  </label>
                  <input
                    name="customer"
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                    required
                    placeholder="例如: 上海长海医院"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    产品 (SKU)
                  </label>
                  <input
                    name="product"
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                    required
                    placeholder="例如: 试剂盒 A"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    数量
                  </label>
                  <input
                    name="qty"
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                    required
                    placeholder="例如: 10"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsManualModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded text-sm"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 flex items-center"
                >
                  <Save size={14} className="mr-1" /> 创建
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Intervention Modal */}
      {isInterventionModalOpen && selectedOrderForIntervention && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl w-96 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">人工干预</h3>
              <button
                onClick={() => setIsInterventionModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>
            <div className="mb-4 p-3 bg-slate-50 rounded text-sm border border-slate-200">
              <p>
                <strong>单号:</strong> {selectedOrderForIntervention.id}
              </p>
            </div>
            <form onSubmit={handleInterventionSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    改派仓库
                  </label>
                  <select
                    name="warehouse"
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                    defaultValue={selectedOrderForIntervention.from}
                  >
                    <option value="上海嘉里仓">上海嘉里仓</option>
                    <option value="北京分仓">北京分仓</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    锁定批次
                  </label>
                  <input
                    name="batch"
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                    defaultValue={selectedOrderForIntervention.batch}
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsInterventionModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded text-sm"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-orange-500 text-white rounded text-sm hover:bg-orange-600"
                >
                  确认干预
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Stocktake Modal */}
      {isStocktakeModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl w-96 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">
                发起盘点 (Stocktake)
              </h3>
              <button
                onClick={() => setIsStocktakeModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleStocktakeSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    选择仓库
                  </label>
                  <select className="w-full border border-slate-300 rounded p-2 text-sm">
                    <option>上海嘉里仓</option>
                    <option>北京外运仓</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    盘点类型
                  </label>
                  <select className="w-full border border-slate-300 rounded p-2 text-sm">
                    <option>全仓盘点</option>
                    <option>动碰盘点 (Cycle Count)</option>
                  </select>
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsStocktakeModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded text-sm"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                >
                  发送指令
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/* Transfer Modal */}
      {isTransferModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center animate-fade-in">
          <div className="bg-white rounded-xl shadow-xl w-96 p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-800">
                库存调拨 (Transfer)
              </h3>
              <button
                onClick={() => setIsTransferModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleTransferSubmit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    产品 SKU
                  </label>
                  <input
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                    placeholder="e.g. 免疫试剂 A"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      移出仓
                    </label>
                    <select className="w-full border border-slate-300 rounded p-2 text-sm">
                      <option>上海嘉里仓</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-1">
                      移入仓
                    </label>
                    <select className="w-full border border-slate-300 rounded p-2 text-sm">
                      <option>北京外运仓</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-1">
                    调拨数量
                  </label>
                  <input
                    className="w-full border border-slate-300 rounded p-2 text-sm"
                    placeholder="100"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsTransferModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded text-sm"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                >
                  生成调拨单
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-10 shadow-xl">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-2xl font-bold tracking-tight text-blue-400 flex items-center">
            <Truck className="mr-2" size={24} /> SCLCP
          </h1>
          <p className="text-xs text-slate-400 mt-1 ml-8">
            供应链协同中台 v2.0
          </p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            指挥塔 (Control Tower)
          </p>
          <SidebarItem
            id="dashboard"
            icon={LayoutDashboard}
            label="全景仪表盘"
          />
          <SidebarItem id="orders" icon={Package} label="订单中心 (OMS)" />
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 mt-6">
            运营与合规 (Ops & GSP)
          </p>
          <SidebarItem id="inventory" icon={ShieldAlert} label="库存与合规" />
          <SidebarItem id="tracking" icon={MapPin} label="物流追踪 (TMS)" />
          <SidebarItem id="reconciliation" icon={RefreshCw} label="智能对账" />
        </nav>
        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm">
              LC
            </div>
            <div>
              <p className="text-sm font-medium">Logistics Coord.</p>
              <p className="text-xs text-slate-400">RDSL Shanghai</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center">
              {drillDownView ? (
                <div className="flex items-center">
                  <span
                    className="text-slate-400 font-normal mr-2 cursor-pointer hover:underline"
                    onClick={handleBackToDashboard}
                  >
                    全景仪表盘
                  </span>
                  <span className="text-slate-300 mr-2">/</span>详情
                </div>
              ) : (
                <>
                  {activeTab === 'dashboard' && '早上好，协调员'}
                  {activeTab === 'orders' && '订单中心 (Order Hub)'}
                  {activeTab === 'inventory' && '库存合规控制中心'}
                  {activeTab === 'reconciliation' && '智能对账引擎'}
                  {activeTab === 'tracking' && '物流全链路追踪'}
                </>
              )}
            </h2>
            <p className="text-slate-500 text-sm mt-1 flex items-center">
              当前系统状态:{' '}
              <span className="text-green-600 font-medium mx-2 flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-1"></span>{' '}
                正常运行
              </span>
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right mr-4">
              <p className="text-xs text-slate-400">Current Time</p>
              <p className="text-sm font-bold font-mono">09:00 AM</p>
            </div>
            <button className="p-2 bg-white rounded-full text-slate-500 hover:text-blue-600 shadow-sm border border-slate-200 relative">
              <AlertTriangle size={20} />
              {stats.urgentOrders > 0 && (
                <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              )}
            </button>
          </div>
        </header>
        {activeTab === 'dashboard' && !drillDownView && <DashboardView />}
        {activeTab === 'dashboard' && drillDownView && (
          <OrderListView type={drillDownView} />
        )}
        {activeTab === 'orders' && <OrderCenterView />}
        {activeTab === 'inventory' && <StockManagementView />}{' '}
        {/* Replaced InventoryView with StockManagementView */}
        {activeTab === 'reconciliation' && <ReconciliationView />}
        {activeTab === 'tracking' && <TrackingModule />}
      </main>
    </div>
  );
};

export default SCLCPDemo;
