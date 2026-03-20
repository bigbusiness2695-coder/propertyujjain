import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const sourceDir = 'C:/Users/KSHITU/.gemini/antigravity/brain/3bdf5e68-f3f9-467a-820c-faeed89b2310';
const targetDir = 'C:/Users/KSHITU/Desktop/Antigraviti/Propertyujjain/public/images';

const newImages = [
    { sourcePrefix: 'archetype_premium_residential_', targetName: 'archetype-premium.webp' },
    { sourcePrefix: 'archetype_vip_township_', targetName: 'archetype-vip.webp' },
    { sourcePrefix: 'archetype_commercial_hub_', targetName: 'archetype-commercial.webp' },
    { sourcePrefix: 'archetype_highway_corridor_', targetName: 'archetype-highway.webp' },
    { sourcePrefix: 'archetype_affordable_growth_', targetName: 'archetype-affordable.webp' },
    { sourcePrefix: 'archetype_outskirts_periphery_', targetName: 'archetype-outskirts.webp' }
];

const allFiles = fs.readdirSync(sourceDir);

async function convertImages() {
    for (const imgdef of newImages) {
        const match = allFiles.find(f => f.startsWith(imgdef.sourcePrefix) && f.endsWith('.png'));
        if (match) {
            const sourcePath = path.join(sourceDir, match);
            const targetPath = path.join(targetDir, imgdef.targetName);
            await sharp(sourcePath).webp({ quality: 80 }).toFile(targetPath);
            console.log(`Converted ${match} to ${imgdef.targetName}`);
        }
    }
}

convertImages().catch(console.error);
