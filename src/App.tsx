import { useState } from "react";
import { scanDomain } from "./utils/scanDomain";
import { getHistory, clearHistory } from "./utils/history";

export default function App() {
  const [domain, setDomain] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState(getHistory());

  async function handleScan() {
    if (!domain.trim()) return;

    try {
      setLoading(true);
      setResult(null);

      const res = await scanDomain(domain);

      setResult(res);
      setHistory(getHistory()); // refresh history after scan
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-6 flex justify-center">
      <div className="w-[850px]">

        {/* HEADER */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-red-500">
            EvilURL Shield
          </h1>
          <p className="text-gray-400">
            Security Operations Center • Domain Threat Analyzer
          </p>
        </div>

        {/* INPUT */}
        <div className="flex gap-2 mb-6">
          <input
            className="flex-1 p-3 bg-zinc-900 border border-zinc-700 rounded"
            placeholder="Enter domain (e.g. inѕtagram.com)"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
          />

          <button
            onClick={handleScan}
            disabled={loading}
            className="bg-red-600 px-6 rounded hover:bg-red-700 disabled:opacity-50"
          >
            {loading ? "SCANNING..." : "SCAN"}
          </button>
        </div>

        {/* LOADING */}
        {loading && (
          <div className="text-gray-400 mb-4">
            Analyzing domain intelligence...
          </div>
        )}

        {/* RESULTS */}
        {result && (
          <div className="space-y-4">

            {/* THREAT HEADER */}
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              <h2 className="text-2xl font-bold">
                Threat Level: {result.level}
              </h2>
              <p className="text-gray-400">
                Risk Score: {result.score}/100
              </p>
            </div>

            {/* INDICATORS */}
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              <h3 className="font-bold mb-3">Threat Indicators</h3>

              {result.indicators.length === 0 ? (
                <p className="text-green-400">No threats detected</p>
              ) : (
                result.indicators.map((i: string, idx: number) => (
                  <p key={idx} className="text-yellow-400">
                    ⚠ {i}
                  </p>
                ))
              )}
            </div>

            {/* UNICODE */}
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              <h3 className="font-bold mb-3">Unicode Analysis</h3>

              {result.unicodeChars.length === 0 ? (
                <p className="text-green-400">No Unicode detected</p>
              ) : (
                result.unicodeChars.map((c: string, i: number) => (
                  <p key={i} className="text-red-400">
                    {c}
                  </p>
                ))
              )}
            </div>

            {/* AI EXPLANATION */}
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              <h3 className="font-bold mb-2">AI Security Explanation</h3>

              <p className="text-gray-300 mb-3">
                {result.explanation.summary}
              </p>

              <div className="space-y-2">
                {result.explanation.reasons.map((r: string, i: number) => (
                  <p key={i} className="text-yellow-400">
                    • {r}
                  </p>
                ))}
              </div>
            </div>

            {/* PUNYCODE */}
            <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
              <h3 className="font-bold mb-3">Punycode Representation</h3>
              <p className="text-blue-400 break-all">
                {result.punycode}
              </p>
            </div>
          </div>
        )}

        {/* HISTORY */}
        <div className="mt-10 p-6 bg-zinc-900 border border-zinc-800 rounded-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold">Scan History</h3>

            <button
              onClick={() => {
                clearHistory();
                setHistory([]);
              }}
              className="text-red-400 text-sm"
            >
              Clear
            </button>
          </div>

          {history.length === 0 ? (
            <p className="text-gray-400">No scan history yet</p>
          ) : (
            <div className="space-y-2">
              {history.map((item: any, i: number) => (
                <div
                  key={i}
                  className="p-3 bg-black border border-zinc-800 rounded"
                >
                  <div className="flex justify-between">
                    <span>{item.domain}</span>
                    <span>{item.level}</span>
                  </div>

                  <p className="text-gray-500 text-sm">
                    Score: {item.score} •{" "}
                    {new Date(item.time).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}