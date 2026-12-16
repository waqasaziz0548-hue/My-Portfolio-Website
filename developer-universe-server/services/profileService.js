import { ApiError } from '../utils/ApiError.js';
import { toApi, toDb } from '../models/mapper.js';
import * as repo from '../repositories/profileRepository.js';
export async function get() { const p = await repo.get(); if (!p) throw new ApiError(404, 'Profile has not been set up yet'); const { ResumePath, ...rest } = p; return { ...toApi(rest), hasResume: Boolean(ResumePath) }; }
export async function socialLinks() { const p = await get(); return { linkedin: p.linkedinUrl, github: p.githubUrl, website: p.websiteUrl, email: p.email }; }
export async function update(data) { const row = await repo.upsert(toDb(data)); const { ResumePath, ...rest } = row; return { ...toApi(rest), hasResume: Boolean(ResumePath) }; }
