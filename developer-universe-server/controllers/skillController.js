import service from '../services/skillService.js';
import { crudController } from './crudController.js';
export default crudController(service, 'Skill', 'Skills');
