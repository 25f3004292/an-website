import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
mkdirSync('dist/work',{recursive:true});
const html=readFileSync('dist/index.html','utf8').replace('Ekohra — A better place on the web.','Our Work — Ekohra').replace('Ekohra designs and builds thoughtful websites for portfolios and businesses. Websites from ₹6,999.','Explore curated websites, interface sections and visual backgrounds. Filter by category, color and style to find your design direction.');
writeFileSync('dist/work/index.html',html);
mkdirSync('dist/contact',{recursive:true});
const contact=readFileSync('dist/index.html','utf8').replace('Ekohra — A better place on the web.','Contact — Ekohra').replace('Ekohra designs and builds thoughtful websites for portfolios and businesses. Websites from ₹6,999.','Start a conversation with Ekohra about your website design and development.');
writeFileSync('dist/contact/index.html',contact);

mkdirSync('dist/services',{recursive:true});
const services=readFileSync('dist/index.html','utf8').replace('Ekohra — A better place on the web.','Our Services — Ekohra').replace('Ekohra designs and builds thoughtful websites for portfolios and businesses. Websites from ₹6,999.','Website development for portfolios and businesses. Launch from ₹6,999, Grow from ₹13,999.');
writeFileSync('dist/services/index.html',services);
