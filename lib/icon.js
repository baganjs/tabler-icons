import fs from "node:fs";
import path from "node:path";
import { utils } from "./utils.js";

/**
 * @param {"outline"|"filled"} type
 */
const baseIcons = async (type) => {
  const files = utils.globeIcons(type);
  const result = [];
  for (const file of files) {
    const fileName = path.basename(file).split(".")[0].trim();
    const fileContent = await utils.readFile(file);
    const { data, content } = utils.matter(fileContent);
    result.push({
      name: `ti-${fileName}`,
      content,
      data,
    });
  }
  return result;
};

/**
 * @param {"outline"|"filled"} type
 */
const writeBaseIcons = async (type) => {
  const filePath = utils.resolvePath(`src/assets/${type}.yml`);
  const iconsArray = await baseIcons(type);
  const result = [];
  for (const obj of iconsArray) {
    const yml = utils.yamlSingleObject(obj.content, obj.name);
    result.push(yml);
  }
  const yaml = `${utils.bannerText}\n${result.join("\n")}`;
  await utils.writeFile(filePath, yaml);
};

export { writeBaseIcons };
