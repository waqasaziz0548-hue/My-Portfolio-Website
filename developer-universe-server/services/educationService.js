import repo from '../repositories/educationRepository.js';
import { crudService } from './crudService.js';
export default crudService(repo, 'Education');
