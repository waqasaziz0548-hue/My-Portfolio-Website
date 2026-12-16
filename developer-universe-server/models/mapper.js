// Maps SQL Server PascalCase columns <-> camelCase API fields.
const OVERRIDES = { GitHubURL: 'githubUrl', LinkedInURL: 'linkedinUrl', WebsiteURL: 'websiteUrl', LiveDemoURL: 'liveDemoUrl', VideoURL: 'videoUrl', CredentialURL: 'credentialUrl' };
const REVERSE = Object.fromEntries(Object.entries(OVERRIDES).map(([k, v]) => [v, k]));
const camel = (k) => OVERRIDES[k] || k[0].toLowerCase() + k.slice(1);
const pascal = (k) => REVERSE[k] || k[0].toUpperCase() + k.slice(1);
export const toApi = (row) => (row ? Object.fromEntries(Object.entries(row).map(([k, v]) => [camel(k), v])) : row);
export const toApiList = (rows = []) => rows.map(toApi);
export const toDb = (obj) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [pascal(k), v]));
