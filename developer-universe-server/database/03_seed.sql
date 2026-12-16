USE DeveloperUniverseDB;
GO
-- Only verified facts are seeded. Anything in [square brackets] is a placeholder to replace
-- through the admin API. No grades, employers, dates or links have been invented.

IF NOT EXISTS (SELECT 1 FROM dbo.Profile WHERE ProfileId = 1)
INSERT INTO dbo.Profile (ProfileId, FullName, ProfessionalTitle, ShortBio, University, Degree, LinkedInURL, Location)
VALUES (1, N'Waqas Aziz', N'Software Engineering Student | Frontend Developer | Python Developer',
  N'Software Engineering student at UET Lahore building interactive web experiences and practical software.',
  N'University of Engineering and Technology (UET), Lahore, Pakistan', N'BS Software Engineering',
  N'https://www.linkedin.com/in/waqas-web-developer/', N'Lahore, Pakistan');
GO

INSERT INTO dbo.Skills (SkillName, Category, Description, IconName, DisplayOrder)
SELECT v.n, v.c, v.d, v.i, v.o FROM (VALUES
 (N'Python', N'Languages', N'Scripting and problem solving.', N'python', 1),
 (N'JavaScript (ES6+)', N'Languages', N'Modern JavaScript for interactive interfaces.', N'js', 2),
 (N'HTML & CSS', N'Frontend', N'Semantic, responsive and accessible layouts.', N'html', 3),
 (N'React', N'Frontend', N'Component-driven single page applications.', N'react', 4),
 (N'Three.js / React Three Fiber', N'Frontend', N'Real-time 3D scenes on the web.', N'three', 5),
 (N'Framer Motion & GSAP', N'Frontend', N'UI transitions and timeline animation.', N'motion', 6),
 (N'Node.js & Express', N'Backend', N'REST APIs for web projects.', N'node', 7),
 (N'SQL Server', N'Backend', N'Relational schema design and queries.', N'database', 8),
 (N'Git & GitHub', N'Tools', N'Version control and collaboration.', N'git', 9),
 (N'Data Structures & Algorithms', N'Foundations', N'Core degree coursework.', N'algo', 10)
) AS v(n,c,d,i,o)
WHERE NOT EXISTS (SELECT 1 FROM dbo.Skills s WHERE s.SkillName = v.n);
GO

INSERT INTO dbo.Projects (ProjectName, Slug, ShortDescription, FullDescription, TechStack, Category, ProjectStatus, IsFeatured, DisplayOrder)
SELECT v.n, v.s, v.sd, v.fd, v.t, v.c, v.st, v.f, v.o FROM (VALUES
 (N'StudyPilot AI', N'studypilot-ai', N'An AI-assisted study companion concept for students.',
  N'Explores how an AI assistant can help students plan study sessions and understand course material.', N'AI,Education,Web', N'AI', N'Concept', 1, 1),
 (N'AI-Powered Student Academics Management System', N'academic-management-system', N'A student academics platform with a personal study assistant.',
  N'Semester project covering requirements specification and system design for managing academic records with an AI study assistant.', N'SRS,Database,AI', N'Academic', N'InProgress', 1, 2),
 (N'Smart Banking Management System', N'smart-banking-system', N'A banking management application built as a course project.',
  N'Models accounts and transactions to practise structured programming and data handling.', N'Python,Database', N'Academic', N'Completed', 1, 3),
 (N'Hostel Management System', N'hostel-management-system', N'A system for managing hostel residents and rooms.',
  N'Covers residents, room allocation and records.', N'Python,Database', N'Academic', N'Completed', 0, 4)
) AS v(n,s,sd,fd,t,c,st,f,o)
WHERE NOT EXISTS (SELECT 1 FROM dbo.Projects p WHERE p.Slug = v.s);
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Education WHERE Institution LIKE N'University of Engineering and Technology%')
INSERT INTO dbo.Education (Institution, Degree, FieldOfStudy, Description, DisplayOrder)
VALUES (N'University of Engineering and Technology (UET), Lahore', N'BS', N'Software Engineering',
        N'Currently enrolled (started 2025). [Exact start date and grade to be verified]', 1);
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Achievements WHERE Title = N'Kaggle Python Certificate')
INSERT INTO dbo.Achievements (Title, IssuingOrganization, Description, Category)
VALUES (N'Kaggle Python Certificate', N'Kaggle', N'Completed the Kaggle Python course certification. [Issue date and credential link to be added]', N'Certification');
GO

IF NOT EXISTS (SELECT 1 FROM dbo.Experience WHERE Position = N'Math and English Tutor')
INSERT INTO dbo.Experience (Position, Organization, Description, DisplayOrder)
VALUES (N'Math and English Tutor', N'[Organization to be verified]', N'Approximately 1.5 years of tutoring Math and English. [Dates to be verified]', 1);
GO

INSERT INTO dbo.SiteSettings (SettingKey, SettingValue)
SELECT v.k, v.v FROM (VALUES
 (N'site_tagline', N'Exploring Technology. Building the Future.'),
 (N'career_objective', N'[To be added by the owner]'),
 (N'available_for_work', N'[To be verified]')
) AS v(k,v)
WHERE NOT EXISTS (SELECT 1 FROM dbo.SiteSettings s WHERE s.SettingKey = v.k);
GO
