import React from 'react';
import { Handle, Position } from 'reactflow';
import { Circle, Play, X, Bell, CreditCard, Package, CheckCircle2 } from 'lucide-react';

const baseNodeStyle = "flex items-center justify-center p-2 rounded shadow-md";

interface NodeProps {
  data: {
    label: string;
    metadata?: {
      startEvent?: {
        date?: string;
        input?: string;
      };
      completeEvent?: {
        date?: string;
        output?: string;
      };
      execution?: {
        status?: string;
        startAt?: string;
        endAt?: string;
      };
    };
  };
}

const getActivityIcon = (label: string) => {
  switch (label) {
    case 'NotifyActivity':
      return <Bell size={16} className="text-blue-500" />;
    case 'ProcessPaymentActivity':
      return <CreditCard size={16} className="text-blue-500" />;
    case 'UpdateInventoryActivity':
      return <Package size={16} className="text-blue-500" />;
    case 'VerifyInventoryActivity':
      return <CheckCircle2 size={16} className="text-blue-500" />;
    default:
      return <Circle size={16} className="text-blue-500" />;
  }
};

const formatDate = (dateStr?: string) => {
  if (!dateStr) return '';
  return new Date(dateStr).toLocaleTimeString();
};

const formatJson = (jsonStr?: string) => {
  if (!jsonStr) return '';
  try {
    const obj = JSON.parse(jsonStr);
    return JSON.stringify(obj, null, 2);
  } catch {
    return jsonStr;
  }
};

export function Activity({ data }: NodeProps) {
  const icon = getActivityIcon(data.label);
  const startTime = formatDate(data.metadata?.startEvent?.date);
  const endTime = formatDate(data.metadata?.completeEvent?.date);
  const input = formatJson(data.metadata?.startEvent?.input);
  const output = formatJson(data.metadata?.completeEvent?.output);

  return (
    <div className="group relative">
      <Handle type="target" position={Position.Top} />
      <div className={`${baseNodeStyle} bg-blue-100 border-2 border-blue-500 min-w-[200px]`}>
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-sm font-medium">{data.label}</span>
        </div>
      </div>
      
      {/* Tooltip */}
      <div className="absolute hidden group-hover:block z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-80 -translate-x-1/2 left-1/2 mt-2">
        <div className="text-xs space-y-2">
          {startTime && <p>Start: {startTime}</p>}
          {endTime && <p>End: {endTime}</p>}
          {input && (
            <div>
              <p className="font-semibold">Input:</p>
              <pre className="bg-gray-50 p-2 rounded text-xs overflow-x-auto">{input}</pre>
            </div>
          )}
          {output && (
            <div>
              <p className="font-semibold">Output:</p>
              <pre className="bg-gray-50 p-2 rounded text-xs overflow-x-auto">{output}</pre>
            </div>
          )}
        </div>
      </div>
      
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function Condition({ data }: NodeProps) {
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} />
      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function Start({ data }: NodeProps) {
  const input = formatJson(data.metadata?.startEvent?.input);
  
  return (
    <div className="group relative">
      <div className={`${baseNodeStyle} bg-green-100 border-2 border-green-500`}>
        <div className="flex items-center gap-2">
          <Play size={16} className="text-green-500" />
          <span className="text-sm font-medium">{data.label}</span>
        </div>
      </div>
      
      {input && (
        <div className="absolute hidden group-hover:block z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-80 -translate-x-1/2 left-1/2 mt-2">
          <div className="text-xs">
            <p className="font-semibold">Input:</p>
            <pre className="bg-gray-50 p-2 rounded text-xs overflow-x-auto">{input}</pre>
          </div>
        </div>
      )}
      
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}

export function End({ data }: NodeProps) {
  const status = data.metadata?.execution?.status;
  const startAt = formatDate(data.metadata?.execution?.startAt);
  const endAt = formatDate(data.metadata?.execution?.endAt);
  
  return (
    <div className="group relative">
      <Handle type="target" position={Position.Top} />
      <div className={`${baseNodeStyle} bg-red-100 border-2 border-red-500`}>
        <div className="flex items-center gap-2">
          <X size={16} className="text-red-500" />
          <span className="text-sm font-medium">{data.label}</span>
        </div>
      </div>
      
      {status && (
        <div className="absolute hidden group-hover:block z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-4 w-80 -translate-x-1/2 left-1/2 mt-2">
          <div className="text-xs space-y-2">
            <p>Status: <span className="font-semibold">{status}</span></p>
            {startAt && <p>Start: {startAt}</p>}
            {endAt && <p>End: {endAt}</p>}
          </div>
        </div>
      )}
    </div>
  );
}