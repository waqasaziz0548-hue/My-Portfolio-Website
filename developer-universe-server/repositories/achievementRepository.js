import { crudRepository } from './crudRepository.js';
export default crudRepository({ table: 'Achievements', idCol: 'AchievementId', columns: ['Title', 'IssuingOrganization', 'Description', 'IssueDate', 'CertificatePath', 'CredentialURL', 'Category', 'IsVisible'], orderBy: 'IssueDate DESC, AchievementId DESC', visibleCol: 'IsVisible' });
