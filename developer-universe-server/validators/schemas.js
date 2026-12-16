
import { z } from './common.js';
import { oneLine, clean } from '../utils/sanitize.js';

const str = (max, min = 1) => z.string().trim().min(min).max(max);
const opt = (max) => z.string().trim().max(max).nullable().optional();
const url = z.string().trim().max(500).url().refine((u) => /^https?:\/\//i.test(u), 'Must be an http(s) URL').nullable().optional();
const date = z.union([z.null(), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD').transform((s) => new Date(`${s}T00:00:00Z`))]).optional();
const bool = z.boolean();
const order = z.number().int().min(0).max(100000);
const partial = (s) => s.partial().strict();

export const loginSchema = z.object({ email: z.string().trim().toLowerCase().email().max(254), password: z.string().min(1).max(200) }).strict();
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z.string().min(10, 'At least 10 characters').max(100).regex(/[A-Za-z]/, 'Must contain a letter').regex(/\d/, 'Must contain a digit'),
}).strict();

export const profileUpdate = partial(z.object({
  fullName: str(100), professionalTitle: str(200), shortBio: opt(500), fullBio: opt(10000), email: z.string().trim().email().max(254).nullable().optional(),
  phone: opt(30), location: opt(100), university: opt(200), degree: opt(200), profileImage: url, linkedinUrl: url, githubUrl: url, websiteUrl: url,
}));

const skill = z.object({ skillName: str(100), category: str(50), description: opt(500), proficiencyLevel: z.number().int().min(0).max(100).nullable().optional(), iconName: opt(50), displayOrder: order.optional(), isVisible: bool.optional() }).strict();
export const skillCreate = skill; export const skillUpdate = partial(skill);

const education = z.object({ institution: str(200), degree: str(200), fieldOfStudy: opt(200), startDate: date, endDate: date, description: opt(1000), grade: opt(50), displayOrder: order.optional() }).strict();
export const educationCreate = education; export const educationUpdate = partial(education);

const achievement = z.object({ title: str(200), issuingOrganization: opt(200), description: opt(1000), issueDate: date, credentialUrl: url, category: opt(50), isVisible: bool.optional() }).strict();
export const achievementCreate = achievement; export const achievementUpdate = partial(achievement);

const experience = z.object({ position: str(150), organization: str(200), description: opt(1000), startDate: date, endDate: date, isCurrent: bool.optional(), displayOrder: order.optional() }).strict();
export const experienceCreate = experience; export const experienceUpdate = partial(experience);

const project = z.object({
  projectName: str(150), slug: z.string().trim().max(160).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Lowercase letters, digits and hyphens only').optional(),
  shortDescription: str(500), fullDescription: opt(20000), problemStatement: opt(20000), solution: opt(20000),
  techStack: z.array(str(40)).max(20).optional(), category: opt(50), githubUrl: url, liveDemoUrl: url, videoUrl: url,
  projectStatus: z.enum(['Completed', 'InProgress', 'Concept', 'Archived']).optional(), isFeatured: bool.optional(), displayOrder: order.optional(),
}).strict();
export const projectCreate = project; export const projectUpdate = partial(project);
export const projectQuery = z.object({
  page: z.coerce.number().int().min(1).optional(), limit: z.coerce.number().int().min(1).max(50).optional(),
  search: z.string().trim().max(100).optional(), category: z.string().trim().max(50).optional(), tech: z.string().trim().max(40).optional(),
  status: z.enum(['Completed', 'InProgress', 'Concept', 'Archived']).optional(), featured: z.enum(['true', 'false']).optional(),
});
export const imageCaption = z.object({ caption: opt(200) });

export const contactSchema = z.object({
  name: z.string().transform(oneLine).pipe(z.string().min(2, 'Name is too short').max(100)),
  email: z.string().trim().toLowerCase().email('Invalid email').max(254),
  subject: z.string().transform(oneLine).pipe(z.string().min(2, 'Subject is too short').max(200)),
  message: z.string().transform(clean).pipe(z.string().min(10, 'Message must be at least 10 characters').max(4000)),
  website: z.string().max(200).optional(), // honeypot: real users never see or fill this field
}).strict();
export const messageQuery = z.object({
  page: z.coerce.number().int().min(1).optional(), limit: z.coerce.number().int().min(1).max(50).optional(),
  status: z.enum(['New', 'Read', 'Replied', 'Archived', 'Spam']).optional(), search: z.string().trim().max(100).optional(),
});
export const messageStatus = z.object({ status: z.enum(['New', 'Read', 'Replied', 'Archived', 'Spam']) }).strict();

export const messageReply = z.object({
  reply: z.string().trim()
    .min(2, 'Reply must contain at least 2 characters')
    .max(5000, 'Reply cannot exceed 5000 characters'),
}).strict();

export const chatSchema = z.object({ message: z.string().transform(clean).pipe(z.string().min(1, 'Message is required').max(500, 'Message must be 500 characters or fewer')), sessionId: z.string().max(64).optional() }).strict();
export const pageView = z.object({
  path: z.string().trim().min(1).max(200).regex(/^\//, 'Must start with /').transform((p) => p.split(/[?#]/)[0] || '/'),
  referrer: z.string().trim().max(500).optional(),
}).strict();

export const SETTING_KEYS = ['site_tagline', 'career_objective', 'available_for_work'];
export const settingsUpdate = z.object(Object.fromEntries(SETTING_KEYS.map((k) => [k, z.string().trim().max(1000).optional()]))).strict();

export const userRegisterSchema = z.object({
  fullName: str(100, 2),
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string()
    .min(10, 'Password must be at least 10 characters')
    .max(100)
    .regex(/[A-Za-z]/, 'Password must contain a letter')
    .regex(/\d/, 'Password must contain a digit'),
}).strict();

export const userProfileUpdateSchema = z.object({
  fullName: str(100, 2).optional(),
  phone: opt(30),
  bio: opt(500),
}).strict();
