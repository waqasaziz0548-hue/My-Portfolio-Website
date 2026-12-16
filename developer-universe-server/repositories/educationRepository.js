import { crudRepository } from './crudRepository.js';
export default crudRepository({ table: 'Education', idCol: 'EducationId', columns: ['Institution', 'Degree', 'FieldOfStudy', 'StartDate', 'EndDate', 'Description', 'Grade', 'DisplayOrder'], orderBy: 'DisplayOrder, StartDate DESC' });
