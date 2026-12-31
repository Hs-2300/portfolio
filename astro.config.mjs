import {defineConfig} from 'astro/config';
const [owner,repo]=(process.env.GITHUB_REPOSITORY || 'Hs-2300/portfolio').split('/');
export default defineConfig({site:`https://${owner}.github.io`,base:repo.toLowerCase()===`${owner.toLowerCase()}.github.io`?'/':`/${repo}`,trailingSlash:'always',server:{port:4321},vite:{server:{strictPort:true},preview:{strictPort:true}}});
