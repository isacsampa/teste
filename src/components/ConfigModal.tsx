// @ts-nocheck
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Settings, X, RotateCcw, Save, Sparkles } from "lucide-react";
import { AppConfig } from "../types";

interface ConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: AppConfig;
  onSave: (newConfig: AppConfig) => void;
  onReset: () => void;
}

export default function ConfigModal({ isOpen, onClose, config, onSave, onReset }: ConfigModalProps) {
  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newConfig: AppConfig = {
      partnerAName: formData.get("partnerAName") as string,
      partnerBName: formData.get("partnerBName") as string,
      startDate: formData.get("startDate") as string,
      songTitle: formData.get("songTitle") as string,
      songArtist: formData.get("songArtist") as string,
      songUrl: config.songUrl,
      letterText: formData.get("letterText") as string,
      letterSignature: formData.get("letterSignature") as string,
    };
    onSave(newConfig);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-burgundy-dark/40 backdrop-blur-xs z-9999 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl tinted-shadow-lg max-w-lg w-full overflow-hidden border border-rose-blush/60 flex flex-col max-h-[90vh] animate-fade-in-up">
        
        {/* Header Block */}
        <div className="bg-cozy-pink p-6 border-b border-rose-blush/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-burgundy animate-spin" style={{ animationDuration: "12s" }} />
            <div>
              <h3 className="font-serif font-bold text-lg text-burgundy text-left">Personalizar Nosso Espaço</h3>
              <p className="text-xs text-gray-500 text-left">Ajustes salvos offline no seu navegador</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-burgundy p-2 hover:bg-rose-blush/30 rounded-full transition-colors"
            aria-label="Close Settings"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Configuration Form */}
        <form onSubmit={handleSubmit} className="flex-grow p-6 overflow-y-auto space-y-5">
          {/* Couple Names */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest text-left">Seu Nome</label>
              <input 
                type="text" 
                name="partnerAName" 
                defaultValue={config.partnerAName} 
                className="w-full bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy focus:border-burgundy outline-none"
                required
              />
            </div>
            
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest text-left">Parceiro(a)</label>
              <input 
                type="text" 
                name="partnerBName" 
                defaultValue={config.partnerBName} 
                className="w-full bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy focus:border-burgundy outline-none"
                required
              />
            </div>
          </div>

          {/* Relationship Start Date */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] text-gray-500 font-bold uppercase tracking-widest text-left">Data de Início do Relacionamento</label>
            <input 
              type="date" 
              name="startDate" 
              defaultValue={config.startDate} 
              className="w-full bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy focus:border-burgundy outline-none"
              required
            />
            <p className="text-[10px] text-gray-400 text-left">A contagem regressiva calcula o tempo corrido a partir desta data.</p>
          </div>

          {/* Song selection */}
          <div className="border-t border-rose-blush/20 pt-4 space-y-3">
            <h4 className="text-xs font-bold text-burgundy uppercase tracking-wider text-left">Nossa Canção Preferida</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-left">Título da Música</label>
                <input 
                  type="text" 
                  name="songTitle" 
                  defaultValue={config.songTitle} 
                  className="w-full bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy focus:border-burgundy outline-none"
                  required
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-left">Artista / Intérprete</label>
                <input 
                  type="text" 
                  name="songArtist" 
                  defaultValue={config.songArtist} 
                  className="w-full bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy focus:border-burgundy outline-none"
                  required
                />
              </div>
            </div>

            <input type="hidden" name="songUrl" value={config.songUrl} />
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-left">Áudio fixo</label>
              <input 
                type="text"
                value="Link fixo da nossa canção"
                readOnly
                className="w-full bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-gray-500 font-medium cursor-not-allowed"
              />
              <p className="text-[10px] text-gray-400 text-left">A música usada nesta página é fixa e não pode ser alterada pelo modal.</p>
            </div>
          </div>

          {/* Letter section */}
          <div className="border-t border-rose-blush/20 pt-4 space-y-3">
            <h4 className="text-xs font-bold text-burgundy uppercase tracking-wider text-left">Carta Decorativa</h4>
            
            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-left">Conteúdo da Carta (Use quebras de linha duplas para parágrafos)</label>
              <textarea 
                name="letterText" 
                defaultValue={config.letterText} 
                rows={5}
                className="w-full bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy focus:border-burgundy outline-none resize-none"
                required
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-[10px] text-gray-400 font-bold uppercase tracking-widest text-left">Assinatura</label>
              <input 
                type="text" 
                name="letterSignature" 
                defaultValue={config.letterSignature} 
                className="w-full bg-cozy-pink/40 border border-rose-blush/60 rounded-xl px-3 py-2 text-sm text-burgundy font-medium focus:ring-1 focus:ring-burgundy focus:border-burgundy outline-none"
                required
              />
            </div>
          </div>

          {/* Action buttons */}
          <div className="border-t border-rose-blush/20 pt-4 flex gap-3 items-center justify-between">
            <button
              type="button"
              onClick={onReset}
              className="px-4 py-2 bg-gray-50 border border-gray-200 text-xs font-bold text-gray-500 rounded-xl hover:bg-gray-100 hover:text-gray-700 transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Restaurar Padrão
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-burgundy hover:bg-burgundy-light text-xs font-bold text-cream rounded-xl transition-all hover:scale-103 flex items-center gap-1.5 shadow-md shadow-burgundy/10"
            >
              <Save className="w-3.5 h-3.5" />
              Salvar Alterações
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
