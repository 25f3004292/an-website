import {readFileSync,writeFileSync} from 'node:fs';
import {feature} from 'topojson-client';
import {geoContains} from 'd3';
const atlas=JSON.parse(readFileSync('node_modules/world-atlas/land-110m.json','utf8'));
const land=feature(atlas,atlas.objects.land);
let dots='';
for(let lat=-55;lat<80;lat+=2.6)for(let lng=-177;lng<180;lng+=2.6){if(geoContains(land,[lng,lat]))dots+=`<circle cx="${((lng+180)*800/360).toFixed(1)}" cy="${((90-lat)*400/180).toFixed(1)}" r="1.05"/>`;}
writeFileSync('public/services-world-map.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 400"><g fill="#80956d" opacity=".65">${dots}</g></svg>`);
