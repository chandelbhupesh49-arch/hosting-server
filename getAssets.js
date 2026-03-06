import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const PDF_NAME_KEYWORDS = ["supplier", "mdc", "ul", "campusplastics","marketing"];
const SPECIALCHEM_KEYWORD = "specialchem";

// Combine all keywords into one array
const ALL_KEYWORDS = [...PDF_NAME_KEYWORDS, SPECIALCHEM_KEYWORD];

// Phrases to exclude (case-insensitive)
// const EXCLUDE_PHRASES = ["oem campusplastics"];
// const EXCLUDE_REGEX = /oem[\s\-_]*campusplastics/i;
const EXCLUDE_REGEX = /oem[\s\-_]*campusplastics?/i;

export async function getAssets() {
  const storagepath = path.resolve(process.cwd(), "storage");
  const result = {};

  try {
    // Read all items in the storage directory
    const items = await readdir(storagepath);

    // Process each item
    for (const item of items) {
      const itemPath = path.join(storagepath, item);
      const itemStat = await stat(itemPath);

      // Only process directories (subfolders)
      if (itemStat.isDirectory()) {
        // Read files in the subfolder
        const files = await readdir(itemPath);

        // Filter files that contain any keyword (case-insensitive),
        // but exclude ones containing any banned phrase.
        const matchingFiles = files.filter((fileName) => {
          const name = fileName.toLowerCase();

          // exclude if it contains any banned phrase
          // if (EXCLUDE_PHRASES.some((p) => name.includes(p.toLowerCase())))
          //   return false;
            if (EXCLUDE_REGEX.test(fileName)) return false; 

          // otherwise match keywords
          return ALL_KEYWORDS.some((k) => name.includes(k.toLowerCase()));
        });

        // Add to result object if there are matching files
        if (matchingFiles.length > 0) {
          result[item] = matchingFiles;
        }
      }
    }

    console.log(`-------result--------`, result);
    return result;
  } catch (error) {
    console.error("Error reading storage directory:", error);
    throw error;
  }
}
