const fs = require("fs");
const YAML = require("yaml");

const loadYaml = (filePath) => {
  const file = fs.readFileSync(filePath, "utf8");
  return YAML.parse(file);
};

const saveYaml = (filePath, data) => {
  const yamlString = YAML.stringify(data);
  fs.writeFileSync(filePath, yamlString);
};

module.exports = {
  loadYaml,
  saveYaml,
};