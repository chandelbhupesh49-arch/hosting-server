import {readdir, stat} from "node:fs/promises"
import path from "node:path";

const PDF_NAME_KEYWORDS = ["supplier", "mdc", "ul", "oem campusplastics"];
const SPECIALCHEM_KEYWORD = "specialchem";

// Combine all keywords into one array
const ALL_KEYWORDS = [...PDF_NAME_KEYWORDS, SPECIALCHEM_KEYWORD];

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
                
                // Filter files that contain any of the keywords (case-insensitive)
                const matchingFiles = files.filter(fileName => {
                    const fileNameLower = fileName.toLowerCase();
                    return ALL_KEYWORDS.some(keyword => 
                        fileNameLower.includes(keyword.toLowerCase())
                    );
                });
                
                // Add to result object if there are matching files
                if (matchingFiles.length > 0) {
                    result[item] = matchingFiles;
                }
            }
        }
        console.log(`-------result--------`,result);
        return result;
    } catch (error) {
        console.error("Error reading storage directory:", error);
        throw error;
    }
}