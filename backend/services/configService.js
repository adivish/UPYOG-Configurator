const path = require("path");
const fs = require("fs");
const { loadYaml, saveYaml } = require("./yamlService");

// GET VALUE FROM OBJECT USING PATH
function getValue(obj, pathStr) {
  return pathStr.split(".").reduce((acc, key) => acc?.[key], obj);
}

// SET VALUE USING PATH
function setValue(obj, pathStr, value) {
  const keys = pathStr.split(".");
  let temp = obj;

  keys.forEach((key, index) => {
    if (index === keys.length - 1) {
      temp[key] = value;
    } else {
      if (!temp[key]) temp[key] = {};
      temp = temp[key];
    }
  });
}

// LOAD CONFIG FROM ALL FILES
function loadAllConfigs(repoPath, template) {
  const result = [];

  template.sections.forEach((section) => {
    const fullPath = path.join(repoPath, section.file);

    if (!fs.existsSync(fullPath)) return;

    let fileData = {};
    if (section.type === "yaml") {
      fileData = loadYaml(fullPath);
    }

    const fields = section.fields.map((field) => ({
      label: field.label,
      path: field.path,
      value: getValue(fileData, field.path) || "",
      file: fullPath,
    }));

    const relativePath = fullPath.replace(repoPath, "").replace(/\\/g, "/");

    result.push({
      file: relativePath,
      fullPath: fullPath, // keep real path for saving
      fields,
    });
  });

  return result;
}

// SAVE ALL CHANGES
function saveAllConfigs(fields) {
  const grouped = {};

  // group fields by file
  fields.forEach((f) => {
    if (!grouped[f.file]) grouped[f.file] = [];
    grouped[f.file].push(f);
  });

  Object.keys(grouped).forEach((filePath) => {
    let fileData = loadYaml(filePath);

    grouped[filePath].forEach((field) => {
      setValue(fileData, field.path, field.value);
    });

    saveYaml(filePath, fileData);
  });
}

module.exports = {
  loadAllConfigs,
  saveAllConfigs,
};
