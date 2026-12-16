import { crudRepository } from './crudRepository.js';
export default crudRepository({ table: 'Skills', idCol: 'SkillId', columns: ['SkillName', 'Category', 'Description', 'ProficiencyLevel', 'IconName', 'DisplayOrder', 'IsVisible'], orderBy: 'DisplayOrder, SkillName', visibleCol: 'IsVisible' });
