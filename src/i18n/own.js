// One UI's own words in the other languages, for startLang({ own }): a file
// per language, loaded with the app's. Apart from index.js, so an app without
// languages, or one built into a single file, carries none of them.
export const own = (lang) => import(`./own/${lang}.json`);
export default own;
