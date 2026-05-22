import { useState } from "react";

function App() {
  const [repoPath, setRepoPath] = useState("");
  const [config, setConfig] = useState([]);

  // LOAD
  const loadConfig = async () => {
    const res = await fetch("http://localhost:5000/api/config/load", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ repoPath }),
    });

    const result = await res.json();

    if (result.success) {
      setConfig(result.data);
    }
  };

  // SAVE
  // SAVE CONFIG
  const saveConfig = async () => {
    try {
      // ✅ Flatten fields and attach actual full path
      const flatFields = config.flatMap((section) =>
        section.fields.map((field) => ({
          label: field.label,
          path: field.path,
          value: field.value,
          file: section.fullPath, // ✅ IMPORTANT (real file path for backend)
        })),
      );

      const res = await fetch("http://localhost:5000/api/config/save", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          data: flatFields,
        }),
      });

      const result = await res.json();

      if (result.success) {
        alert("Saved Successfully");
      } else {
        alert("Error: " + result.error);
      }
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-semibold mb-6">UPYOG Configurator</h1>

      <input
        type="text"
        placeholder="Enter Repo Path"
        className="border p-2 w-full mb-4"
        value={repoPath}
        onChange={(e) => setRepoPath(e.target.value)}
      />

      <button
        onClick={loadConfig}
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Load Config
      </button>

      {config.map((section, idx) => (
        <div key={idx} className="mt-6 border p-4 rounded-lg shadow-sm">
          <h2 className="text-sm text-gray-500 mb-4">{section.file}</h2>

          {section.fields.map((field, i) => (
            <div key={i} className="mb-4">
              <label className="text-sm text-gray-700 block mb-1">
                {field.label}
              </label>

              <input
                className="border border-gray-300 p-2 w-full rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={field.value || ""}
                onChange={(e) => {
                  const updated = [...config];
                  updated[idx].fields[i].value = e.target.value;
                  setConfig(updated);
                }}
              />
            </div>
          ))}
        </div>
      ))}

      {config.length > 0 && (
        <button
          onClick={saveConfig}
          className="bg-green-500 text-white px-4 py-2 rounded mt-6"
        >
          Save All
        </button>
      )}
    </div>
  );
}

export default App;
