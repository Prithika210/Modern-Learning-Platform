
import { useState } from "react";
import Editor from "@monaco-editor/react";
import {
  Play,
  RotateCcw,
  Trash2,
  Terminal,
  Code2
} from "lucide-react";

const starterCode = {
  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello LearnSphere!");
    }
}`,
  python: `print("Hello LearnSphere!")`,
  c: `#include <stdio.h>

int main() {
    printf("Hello LearnSphere!");
    return 0;
}`,
  cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello LearnSphere!";
    return 0;
}`,
  javascript: `console.log("Hello LearnSphere!");`
};

function Compiler() {
  const [language, setLanguage] = useState("java");
  const [code, setCode] = useState(starterCode.java);
  const [customInput, setCustomInput] = useState("");
  const [output, setOutput] = useState(
    "Your program output will appear here."
  );

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
    setCode(starterCode[newLanguage]);
    setOutput("Language changed. Click Run Code to execute your program.");
  };

  const runCode = () => {
    setOutput(
      "Compiler service is not connected yet. Execution requires the secure compiler API."
    );
  };

  const resetCode = () => {
    setCode(starterCode[language]);
    setCustomInput("");
    setOutput("Code has been reset.");
  };

  return (
    <div className="space-y-5">

      <div className="flex justify-between items-center flex-wrap gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Online Compiler
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Write and edit your programs.
          </p>
        </div>

        <div className="flex items-center gap-2 text-blue-600">
          <Code2 size={22} />
          <span className="font-semibold">Code Editor</span>
        </div>
      </div>

      <div className="flex justify-between items-center flex-wrap gap-3">

        <select
          value={language}
          onChange={(e) => changeLanguage(e.target.value)}
          className="border border-slate-300 rounded-lg px-4 py-2"
        >
          <option value="java">Java</option>
          <option value="python">Python</option>
          <option value="c">C</option>
          <option value="cpp">C++</option>
          <option value="javascript">JavaScript</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={resetCode}
            className="flex items-center gap-2 border px-3 py-2 rounded-lg"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            onClick={runCode}
            className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            <Play size={16} />
            Run Code
          </button>
        </div>
      </div>

      <div className="border border-slate-300 rounded-xl overflow-hidden">

        <div className="bg-slate-800 text-white px-4 py-3 flex justify-between">
          <span>
            {language === "cpp" ? "main.cpp" :
             language === "javascript" ? "main.js" :
             language === "python" ? "main.py" :
             language === "c" ? "main.c" : "Main.java"}
          </span>

          <span className="text-xs text-slate-300">
            {language.toUpperCase()}
          </span>
        </div>

        <Editor
          height="400px"
          language={language}
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            automaticLayout: true,
            scrollBeyondLastLine: false,
            wordWrap: "on",
            padding: { top: 15 }
          }}
        />

      </div>

      <div>
        <h3 className="font-semibold text-slate-800 mb-2">
          Custom Input
        </h3>

        <textarea
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Enter your program input here..."
          className="w-full h-24 border border-slate-300 rounded-xl p-3"
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
            <Terminal size={19} />
            <h3 className="font-semibold text-slate-800">Output</h3>
          </div>

          <button
            onClick={() => setOutput("")}
            className="flex items-center gap-2 text-sm text-red-600"
          >
            <Trash2 size={16} />
            Clear Output
          </button>
        </div>

        <div className="bg-slate-900 text-green-400 rounded-xl p-4 min-h-28 whitespace-pre-wrap font-mono text-sm">
          {output || "No output yet."}
        </div>
      </div>

    </div>
  );
}

export default Compiler;

