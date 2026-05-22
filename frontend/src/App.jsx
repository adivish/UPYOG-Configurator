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
  const saveConfig = async () => {
    const flatFields = config.flatMap((section) => section.fields);

    await fetch("http://localhost:5000/api/config/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: flatFields,
      }),
    });

    alert("Saved Successfully");
  };

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        UPYOG Configurator
      </h1>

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
        <div key={idx} className="mt-6">
          <h2 className="font-bold mb-2">{section.file}</h2>

          {section.fields.map((field, i) => (
            <div key={i} className="mb-3">
              <label className="block mb-1">
                {field.label}
              </label>

              <input
                className="border p-2 w-full"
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
