import repo from '../repositories/skillRepository.js';
import { crudService } from './crudService.js';
export default crudService(repo, 'Skill');
