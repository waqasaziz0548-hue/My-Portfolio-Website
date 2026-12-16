import repo from '../repositories/achievementRepository.js';
import { crudService } from './crudService.js';
export default crudService(repo, 'Achievement');
