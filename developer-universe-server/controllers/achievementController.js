import service from '../services/achievementService.js';
import { crudController } from './crudController.js';
export default crudController(service, 'Achievement', 'Achievements');
