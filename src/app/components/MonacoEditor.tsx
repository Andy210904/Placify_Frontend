"use client";
import React from 'react';
import Editor from '@monaco-editor/react';
import './monaco-editor.css';

interface MonacoEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
}

const languageTemplates: Record<string, string> = {
  c: `#include <stdio.h>

int main() {
    // Your code here
    printf("Hello, World!\\n");
    return 0;
}`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    // Your code here
    cout << "Hello, World!" << endl;
    return 0;
}`,
  java: `public class Solution {
    public static void main(String[] args) {
        // Your code here
        System.out.println("Hello, World!");
    }
}`,
  python: `def solution():
    # Your code here
    print("Hello, World!")

solution()`,
  javascript: `function solution() {
    // Your code here
    console.log("Hello, World!");
}

solution();`,
  go: `package main

import "fmt"

func main() {
    // Your code here
    fmt.Println("Hello, World!")
}`,
  rust: `fn main() {
    // Your code here
    println!("Hello, World!");
}`
};

const MonacoEditor: React.FC<MonacoEditorProps> = ({ value, onChange, language }) => {
  const getMonacoLanguage = (lang: string): string => {
    const languageMap: Record<string, string> = {
      c: 'c',
      cpp: 'cpp',
      java: 'java',
      python: 'python',
      javascript: 'javascript',
      go: 'go',
      rust: 'rust'
    };
    return languageMap[lang] || 'plaintext';
  };

  const handleEditorChange = (newValue: string | undefined) => {
    onChange(newValue || '');
  };

  return (
    <div className="monaco-editor-container">
      <Editor
        height="500px"
        language={getMonacoLanguage(language)}
        value={value || languageTemplates[language] || ''}
        theme="vs-dark"
        onChange={handleEditorChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          lineNumbers: 'on',
          roundedSelection: false,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          insertSpaces: true,
          wordWrap: 'on',
          contextmenu: true,
          mouseWheelZoom: true,
          cursorStyle: 'line',
          lineHeight: 21,
          letterSpacing: 0.5,
          padding: { top: 16, bottom: 16 },
          folding: true,
          foldingHighlight: true,
          foldingImportsByDefault: false,
          showFoldingControls: 'mouseover',
          smoothScrolling: true,
          cursorBlinking: 'blink',
          cursorSmoothCaretAnimation: 'on',
          renderWhitespace: 'selection',
          renderControlCharacters: false,
          fontLigatures: true,
          fontFamily: "'Fira Code', 'Monaco', 'Menlo', 'Ubuntu Mono', monospace",
        }}
        loading={
          <div className="flex items-center justify-center h-full">
            <div className="text-green-400">Loading editor...</div>
          </div>
        }
      />
    </div>
  );
};

export default MonacoEditor;