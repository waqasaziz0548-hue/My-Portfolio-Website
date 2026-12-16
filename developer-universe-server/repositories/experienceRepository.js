import { crudRepository } from './crudRepository.js';
export default crudRepository({ table: 'Experience', idCol: 'ExperienceId', columns: ['Position', 'Organization', 'Description', 'StartDate', 'EndDate', 'IsCurrent', 'DisplayOrder'], orderBy: 'DisplayOrder, StartDate DESC' });
