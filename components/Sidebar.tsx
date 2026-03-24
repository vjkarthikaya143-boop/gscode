"use client";

import React from 'react';
import { FolderIcon, ChevronRight, File, FolderOpen, FileCode } from 'lucide-react';

interface FileNode {
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
}

const mockFiles: FileNode[] = [
  { name: 'app', type: 'folder', children: [
    { name: 'layout.tsx', type: 'file' },
    { name: 'page.tsx', type: 'file' },
    { name: 'globals.css', type: 'file' },
  ]},

  { name: 'components', type: 'folder', children: [
    { name: 'GSCodeEditor.tsx', type: 'file' },
    { name: 'Sidebar.tsx', type: 'file' },
    { name: 'ChatPanel.tsx', type: 'file' },
  ]},
  { name: 'package.json', type: 'file' },
  { name: 'tsconfig.json', type: 'file' },
];

export const Sidebar = ({ activeFile, onFileSelect }: { activeFile: string, onFileSelect: (file: string) => void }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center justify-between">
        EXPLORER
        <FolderOpen className="w-3 h-3 cursor-pointer" />
      </div>
      <div className="flex-1 overflow-y-auto px-2">
        {mockFiles.map((item, idx) => (
          <FileItem key={idx} item={item} depth={0} activeFile={activeFile} onFileSelect={onFileSelect} />
        ))}
      </div>
    </div>
  );
};

const FileItem = ({ item, depth, activeFile, onFileSelect }: { item: FileNode, depth: number, activeFile: string, onFileSelect: (file: string) => void }) => {
  const [isOpen, setIsOpen] = React.useState(true);

  return (
    <div>
      <div 
        className={`flex items-center py-1.5 px-2 hover:bg-white/5 rounded-md cursor-pointer group transition-all ${activeFile === item.name ? 'bg-purple-500/10 text-white border border-purple-500/20' : 'text-gray-400'}`}
        style={{ paddingLeft: `${depth * 12 + 8}px` }}
        onClick={() => item.type === 'folder' ? setIsOpen(!isOpen) : onFileSelect(item.name)}
      >
        {item.type === 'folder' ? (
          <>
            <ChevronRight className={`w-3.5 h-3.5 mr-1.5 text-muted-foreground transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} />
            <FolderIcon className={`w-4 h-4 mr-2 ${isOpen ? 'text-purple-400' : 'text-gray-500'}`} />
          </>
        ) : (
          <FileCode className={`w-3.5 h-3.5 mr-2 ml-5 transition-colors ${activeFile === item.name ? 'text-purple-400' : 'text-muted-foreground'}`} />
        )}
        <span className="text-[13px] font-medium transition-colors group-hover:text-white truncate">{item.name}</span>
      </div>
      {item.type === 'folder' && isOpen && (
        <div className="mt-0.5">
          {item.children?.map((child, idx) => (
            <FileItem key={idx} item={child} depth={depth + 1} activeFile={activeFile} onFileSelect={onFileSelect} />
          ))}
        </div>
      )}
    </div>
  );
};

