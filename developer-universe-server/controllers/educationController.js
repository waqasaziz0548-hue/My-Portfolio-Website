import service from '../services/educationService.js';
import { crudController } from './crudController.js';
export default crudController(service, 'Education', 'Education records');
