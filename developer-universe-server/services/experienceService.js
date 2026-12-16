import repo from '../repositories/experienceRepository.js';
import { crudService } from './crudService.js';
export default crudService(repo, 'Experience');
