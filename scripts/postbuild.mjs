import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
mkdirSync('dist/work',{recursive:true});
const html=readFileSync('dist/index.html','utf8').replace('Ekohra — A better place on the web.','Our Work — Ekohra').replace('Ekohra designs, builds and manages thoughtful websites for growing businesses.','Explore curated websites, interface sections and visual backgrounds. Filter by category, color and style to find your design direction.');
writeFileSync('dist/work/index.html',html);
mkdirSync('dist/contact',{recursive:true});
const contact=readFileSync('dist/index.html','utf8').replace('Ekohra — A better place on the web.','Contact — Ekohra').replace('Ekohra designs, builds and manages thoughtful websites for growing businesses.','Start a conversation with Ekohra about your website design, development, or ongoing website care.');
writeFileSync('dist/contact/index.html',contact);

mkdirSync('dist/services',{recursive:true});
const services=readFileSync('dist/index.html','utf8').replace('Ekohra — A better place on the web.','Our Services — Ekohra').replace('Ekohra designs, builds and manages thoughtful websites for growing businesses.','Website development and ongoing website management for businesses worldwide. Explore the right service for your next chapter.');
writeFileSync('dist/services/index.html',services);
