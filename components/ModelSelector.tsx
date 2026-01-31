
import React from 'react';
import { MODELS } from '../constants';
import { ModelType } from '../types';

interface Props {
  selectedModel: ModelType;
  onSelect: (model: ModelType) => void;
}

export const ModelSelector: React.FC<Props> = ({ selectedModel, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2 p-4 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10 border-b border-slate-800">
      {MODELS.map((model) => (
        <button
          key={model.id}
          onClick={() => onSelect(model.id)}
          className={`flex-1 min-w-[140px] p-3 rounded-xl border transition-all duration-200 text-left ${
            selectedModel === model.id
              ? 'bg-slate-800 border-blue-500/50 shadow-lg shadow-blue-500/10'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{model.icon}</span>
            <span className={`font-semibold text-sm ${model.color}`}>{model.name}</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight line-clamp-2">
            {model.description}
          </p>
        </button>
      ))}
    </div>
  );
};
