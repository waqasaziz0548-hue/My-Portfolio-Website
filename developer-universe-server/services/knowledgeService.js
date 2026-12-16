import * as profileRepo from '../repositories/profileRepository.js';
import * as projectRepo from '../repositories/projectRepository.js';
import * as settingsRepo from '../repositories/settingsRepository.js';
import skills from '../repositories/skillRepository.js';
import education from '../repositories/educationRepository.js';
import achievements from '../repositories/achievementRepository.js';
import experience from '../repositories/experienceRepository.js';

// Strips "[to be verified]" style placeholders so the AI never treats unverified data as fact.
const fact = (v) => { if (v == null) return ''; const s = String(v instanceof Date ? v.toISOString().slice(0, 10) : v).replace(/\s*\[[^\]]*\]/g, '').trim(); return s; };
const line = (label, v) => (fact(v) ? `${label}: ${fact(v)}` : '');
let cache = { at: 0, text: '' };

export async function buildKnowledge() {
  if (Date.now() - cache.at < 60_000 && cache.text) return cache.text;
  const [p, sk, pr, ed, ac, ex, st] = await Promise.all([profileRepo.get(), skills.list(), projectRepo.all(), education.list(), achievements.list(), experience.list(), settingsRepo.all()]);
  const out = [];
  if (p) out.push('PROFILE', ...[line('Name', p.FullName), line('Title', p.ProfessionalTitle), line('Summary', p.ShortBio), line('About', p.FullBio), line('Location', p.Location), line('University', p.University), line('Degree', p.Degree), line('Email', p.Email), line('LinkedIn', p.LinkedInURL), line('GitHub', p.GitHubURL), line('Website', p.WebsiteURL)].filter(Boolean));
  const career = st.find((s) => s.SettingKey === 'career_objective'); if (fact(career?.SettingValue)) out.push('CAREER OBJECTIVE', fact(career.SettingValue));
  const avail = st.find((s) => s.SettingKey === 'available_for_work'); if (fact(avail?.SettingValue)) out.push(`AVAILABILITY: ${fact(avail.SettingValue)}`);
  if (ed.length) out.push('EDUCATION', ...ed.map((e) => `- ${fact(e.Degree)} ${fact(e.FieldOfStudy)} at ${fact(e.Institution)} ${fact(e.StartDate)}-${fact(e.EndDate)} ${fact(e.Description)} ${fact(e.Grade) ? 'Grade: ' + fact(e.Grade) : ''}`.replace(/\s+/g, ' ').trim()));
  if (sk.length) out.push('SKILLS', ...sk.map((s) => `- ${s.SkillName} (${s.Category})${fact(s.Description) ? ': ' + fact(s.Description) : ''}`));
  if (pr.length) out.push('PROJECTS', ...pr.map((x) => `- ${x.ProjectName} [${x.ProjectStatus}]: ${fact(x.ShortDescription)} Tech: ${fact(x.TechStack)}${fact(x.GitHubURL) ? ' GitHub: ' + fact(x.GitHubURL) : ''}`));
  if (ac.length) out.push('ACHIEVEMENTS', ...ac.map((a) => `- ${a.Title}${fact(a.IssuingOrganization) ? ' (' + fact(a.IssuingOrganization) + ')' : ''} ${fact(a.Description)} ${fact(a.IssueDate)}`.replace(/\s+/g, ' ').trim()));
  if (ex.length) out.push('EXPERIENCE', ...ex.map((x) => `- ${x.Position}${fact(x.Organization) ? ' at ' + fact(x.Organization) : ''}: ${fact(x.Description)}`));
  cache = { at: Date.now(), text: out.join('\n') || 'No verified information has been added yet.' };
  return cache.text;
}
export const clearKnowledgeCache = () => { cache = { at: 0, text: '' }; };
