import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const sourceDir = 'C:/Users/KSHITU/.gemini/antigravity/brain/3bdf5e68-f3f9-467a-820c-faeed89b2310';
const targetDir = 'C:/Users/KSHITU/Desktop/Antigraviti/Propertyujjain/public/images';

const newImages = [
    { sourcePrefix: 'freeganj_commercial_', targetName: 'freeganj.webp' },
    { sourcePrefix: 'agar_road_residential_', targetName: 'agar-road.webp' },
    { sourcePrefix: 'sethi_nagar_premium_', targetName: 'sethi-nagar.webp' },
    { sourcePrefix: 'nagziri_industrial_', targetName: 'nagziri.webp' },
    { sourcePrefix: 'sanwer_road_growth_', targetName: 'sanwer-road.webp' },
    { sourcePrefix: 'daudkhedi_emerging_', targetName: 'daudkhedi.webp' },
    { sourcePrefix: 'rishi_nagar_vip_', targetName: 'rishi-nagar.webp' },
    { sourcePrefix: 'vasant_vihar_elite_', targetName: 'vasant-vihar.webp' }
];

const allFiles = fs.readdirSync(sourceDir);

async function convertImages() {
    for (const imgdef of newImages) {
        // find the actual file
        const match = allFiles.find(f => f.startsWith(imgdef.sourcePrefix) && f.endsWith('.png'));
        if (match) {
            const sourcePath = path.join(sourceDir, match);
            const targetPath = path.join(targetDir, imgdef.targetName);

            await sharp(sourcePath)
                .webp({ quality: 80 })
                .toFile(targetPath);
            console.log(`Converted ${match} to ${imgdef.targetName}`);
        } else {
            console.log(`Could not find source file for ${imgdef.sourcePrefix}`);
        }
    }
}

convertImages().catch(console.error);
