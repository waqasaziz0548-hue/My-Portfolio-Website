import service from '../services/experienceService.js';
import { crudController } from './crudController.js';
export default crudController(service, 'Experience', 'Experience records');
