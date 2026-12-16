USE DeveloperUniverseDB;


GO
IF OBJECT_ID(N'dbo.Admins', N'U') IS NULL
    CREATE TABLE dbo.Admins (
        AdminId          INT            IDENTITY (1, 1) NOT NULL CONSTRAINT PK_Admins PRIMARY KEY,
        FullName         NVARCHAR (100) NOT NULL,
        Email            NVARCHAR (254) NOT NULL CONSTRAINT UQ_Admins_Email UNIQUE,
        PasswordHash     NVARCHAR (100) NOT NULL,
        Role             NVARCHAR (20)  CONSTRAINT DF_Admins_Role DEFAULT 'Editor' NOT NULL CONSTRAINT CK_Admins_Role CHECK (Role IN ('SuperAdmin', 'Editor')),
        IsActive         BIT            CONSTRAINT DF_Admins_IsActive DEFAULT 1 NOT NULL,
        FailedLoginCount INT            CONSTRAINT DF_Admins_Failed DEFAULT 0 NOT NULL,
        LockedUntil      DATETIME2      NULL,
        CreatedAt        DATETIME2      CONSTRAINT DF_Admins_Created DEFAULT SYSUTCDATETIME() NOT NULL,
        UpdatedAt        DATETIME2      CONSTRAINT DF_Admins_Updated DEFAULT SYSUTCDATETIME() NOT NULL,
        LastLoginAt      DATETIME2      NULL
    );


GO
IF OBJECT_ID(N'dbo.Profile', N'U') IS NULL
    CREATE TABLE dbo.Profile (
        ProfileId         INT            NOT NULL CONSTRAINT PK_Profile PRIMARY KEY CONSTRAINT CK_Profile_Single CHECK (ProfileId = 1),
        FullName          NVARCHAR (100) NOT NULL,
        ProfessionalTitle NVARCHAR (200) NOT NULL,
        ShortBio          NVARCHAR (500) NULL,
        FullBio           NVARCHAR (MAX) NULL,
        Email             NVARCHAR (254) NULL,
        Phone             NVARCHAR (30)  NULL,
        Location          NVARCHAR (100) NULL,
        University        NVARCHAR (200) NULL,
        Degree            NVARCHAR (200) NULL,
        ProfileImage      NVARCHAR (500) NULL,
        ResumePath        NVARCHAR (500) NULL,
        LinkedInURL       NVARCHAR (500) NULL,
        GitHubURL         NVARCHAR (500) NULL,
        WebsiteURL        NVARCHAR (500) NULL,
        UpdatedAt         DATETIME2      CONSTRAINT DF_Profile_Updated DEFAULT SYSUTCDATETIME() NOT NULL
    );


GO
IF OBJECT_ID(N'dbo.Skills', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.Skills (
            SkillId          INT            IDENTITY (1, 1) NOT NULL CONSTRAINT PK_Skills PRIMARY KEY,
            SkillName        NVARCHAR (100) NOT NULL,
            Category         NVARCHAR (50)  NOT NULL,
            Description      NVARCHAR (500) NULL,
            ProficiencyLevel TINYINT        NULL CONSTRAINT CK_Skills_Level CHECK (ProficiencyLevel BETWEEN 0 AND 100),
            IconName         NVARCHAR (50)  NULL,
            DisplayOrder     INT            CONSTRAINT DF_Skills_Order DEFAULT 0 NOT NULL,
            IsVisible        BIT            CONSTRAINT DF_Skills_Visible DEFAULT 1 NOT NULL,
            CreatedAt        DATETIME2      CONSTRAINT DF_Skills_Created DEFAULT SYSUTCDATETIME() NOT NULL,
            CONSTRAINT UQ_Skills_Name UNIQUE (SkillName)
        );
        CREATE INDEX IX_Skills_Visible_Order
            ON dbo.Skills(IsVisible, DisplayOrder);
    END


GO
IF OBJECT_ID(N'dbo.Projects', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.Projects (
            ProjectId        INT            IDENTITY (1, 1) NOT NULL CONSTRAINT PK_Projects PRIMARY KEY,
            ProjectName      NVARCHAR (150) NOT NULL,
            Slug             NVARCHAR (160) NOT NULL CONSTRAINT UQ_Projects_Slug UNIQUE,
            ShortDescription NVARCHAR (500) NOT NULL,
            FullDescription  NVARCHAR (MAX) NULL,
            ProblemStatement NVARCHAR (MAX) NULL,
            Solution         NVARCHAR (MAX) NULL,
            TechStack        NVARCHAR (500) NULL, -- comma separated
            Category         NVARCHAR (50)  NULL,
            ThumbnailPath    NVARCHAR (500) NULL,
            GitHubURL        NVARCHAR (500) NULL,
            LiveDemoURL      NVARCHAR (500) NULL,
            VideoURL         NVARCHAR (500) NULL,
            ProjectStatus    NVARCHAR (20)  CONSTRAINT DF_Projects_Status DEFAULT 'InProgress' NOT NULL CONSTRAINT CK_Projects_Status CHECK (ProjectStatus IN ('Completed', 'InProgress', 'Concept', 'Archived')),
            IsFeatured       BIT            CONSTRAINT DF_Projects_Featured DEFAULT 0 NOT NULL,
            DisplayOrder     INT            CONSTRAINT DF_Projects_Order DEFAULT 0 NOT NULL,
            CreatedAt        DATETIME2      CONSTRAINT DF_Projects_Created DEFAULT SYSUTCDATETIME() NOT NULL,
            UpdatedAt        DATETIME2      CONSTRAINT DF_Projects_Updated DEFAULT SYSUTCDATETIME() NOT NULL
        );
        CREATE INDEX IX_Projects_Featured_Order
            ON dbo.Projects(IsFeatured, DisplayOrder);
        CREATE INDEX IX_Projects_Category
            ON dbo.Projects(Category);
    END


GO
IF OBJECT_ID(N'dbo.ProjectImages', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.ProjectImages (
            ImageId      INT            IDENTITY (1, 1) NOT NULL CONSTRAINT PK_ProjectImages PRIMARY KEY,
            ProjectId    INT            NOT NULL CONSTRAINT FK_ProjectImages_Projects FOREIGN KEY REFERENCES dbo.Projects (ProjectId) ON DELETE CASCADE,
            ImagePath    NVARCHAR (500) NOT NULL,
            Caption      NVARCHAR (200) NULL,
            DisplayOrder INT            CONSTRAINT DF_ProjectImages_Order DEFAULT 0 NOT NULL
        );
        CREATE INDEX IX_ProjectImages_Project
            ON dbo.ProjectImages(ProjectId, DisplayOrder);
    END


GO
IF OBJECT_ID(N'dbo.Education', N'U') IS NULL
    CREATE TABLE dbo.Education (
        EducationId  INT             IDENTITY (1, 1) NOT NULL CONSTRAINT PK_Education PRIMARY KEY,
        Institution  NVARCHAR (200)  NOT NULL,
        Degree       NVARCHAR (200)  NOT NULL,
        FieldOfStudy NVARCHAR (200)  NULL,
        StartDate    DATE            NULL,
        EndDate      DATE            NULL,
        Description  NVARCHAR (1000) NULL,
        Grade        NVARCHAR (50)   NULL,
        DisplayOrder INT             CONSTRAINT DF_Education_Order DEFAULT 0 NOT NULL,
        CONSTRAINT CK_Education_Dates CHECK (EndDate IS NULL
                                             OR StartDate IS NULL
                                             OR EndDate >= StartDate)
    );


GO
IF OBJECT_ID(N'dbo.Achievements', N'U') IS NULL
    CREATE TABLE dbo.Achievements (
        AchievementId       INT             IDENTITY (1, 1) NOT NULL CONSTRAINT PK_Achievements PRIMARY KEY,
        Title               NVARCHAR (200)  NOT NULL,
        IssuingOrganization NVARCHAR (200)  NULL,
        Description         NVARCHAR (1000) NULL,
        IssueDate           DATE            NULL,
        CertificatePath     NVARCHAR (500)  NULL,
        CredentialURL       NVARCHAR (500)  NULL,
        Category            NVARCHAR (50)   NULL,
        IsVisible           BIT             CONSTRAINT DF_Achievements_Visible DEFAULT 1 NOT NULL
    );


GO
IF OBJECT_ID(N'dbo.Experience', N'U') IS NULL
    CREATE TABLE dbo.Experience (
        ExperienceId INT             IDENTITY (1, 1) NOT NULL CONSTRAINT PK_Experience PRIMARY KEY,
        Position     NVARCHAR (150)  NOT NULL,
        Organization NVARCHAR (200)  NOT NULL,
        Description  NVARCHAR (1000) NULL,
        StartDate    DATE            NULL,
        EndDate      DATE            NULL,
        IsCurrent    BIT             CONSTRAINT DF_Experience_Current DEFAULT 0 NOT NULL,
        DisplayOrder INT             CONSTRAINT DF_Experience_Order DEFAULT 0 NOT NULL,
        CONSTRAINT CK_Experience_Dates CHECK (EndDate IS NULL
                                              OR StartDate IS NULL
                                              OR EndDate >= StartDate)
    );


GO
IF OBJECT_ID(N'dbo.ContactMessages', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.ContactMessages (
            MessageId INT             IDENTITY (1, 1) NOT NULL CONSTRAINT PK_ContactMessages PRIMARY KEY,
            FullName  NVARCHAR (100)  NOT NULL,
            Email     NVARCHAR (254)  NOT NULL,
            Subject   NVARCHAR (200)  NOT NULL,
            Message   NVARCHAR (4000) NOT NULL,
            Status    NVARCHAR (20)   CONSTRAINT DF_Contact_Status DEFAULT 'New' NOT NULL CONSTRAINT CK_Contact_Status CHECK (Status IN ('New', 'Read', 'Replied', 'Archived', 'Spam')),
            CreatedAt DATETIME2       CONSTRAINT DF_Contact_Created DEFAULT SYSUTCDATETIME() NOT NULL,
            RepliedAt DATETIME2       NULL
        );
        CREATE INDEX IX_Contact_Status_Created
            ON dbo.ContactMessages(Status, CreatedAt DESC);
        CREATE INDEX IX_Contact_Email_Created
            ON dbo.ContactMessages(Email, CreatedAt DESC);
    END


GO
IF OBJECT_ID(N'dbo.AIConversations', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.AIConversations (
            ConversationId    INT           IDENTITY (1, 1) NOT NULL CONSTRAINT PK_AIConversations PRIMARY KEY,
            SessionId         NVARCHAR (64) NOT NULL CONSTRAINT UQ_AIConv_Session UNIQUE,
            VisitorIdentifier NVARCHAR (64) NULL, -- salted hash, never a raw IP
            CreatedAt         DATETIME2     CONSTRAINT DF_AIConv_Created DEFAULT SYSUTCDATETIME() NOT NULL,
            LastActivityAt    DATETIME2     CONSTRAINT DF_AIConv_Last DEFAULT SYSUTCDATETIME() NOT NULL
        );
        CREATE INDEX IX_AIConv_LastActivity
            ON dbo.AIConversations(LastActivityAt);
    END


GO
IF OBJECT_ID(N'dbo.AIMessages', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.AIMessages (
            MessageId      BIGINT          IDENTITY (1, 1) NOT NULL CONSTRAINT PK_AIMessages PRIMARY KEY,
            ConversationId INT             NOT NULL CONSTRAINT FK_AIMessages_Conv FOREIGN KEY REFERENCES dbo.AIConversations (ConversationId) ON DELETE CASCADE,
            SenderType     NVARCHAR (10)   NOT NULL CONSTRAINT CK_AIMessages_Sender CHECK (SenderType IN ('user', 'assistant')),
            MessageContent NVARCHAR (4000) NOT NULL,
            CreatedAt      DATETIME2       CONSTRAINT DF_AIMessages_Created DEFAULT SYSUTCDATETIME() NOT NULL
        );
        CREATE INDEX IX_AIMessages_Conv_Created
            ON dbo.AIMessages(ConversationId, CreatedAt);
    END


GO
IF OBJECT_ID(N'dbo.SiteSettings', N'U') IS NULL
    CREATE TABLE dbo.SiteSettings (
        SettingId    INT            IDENTITY (1, 1) NOT NULL CONSTRAINT PK_SiteSettings PRIMARY KEY,
        SettingKey   NVARCHAR (100) NOT NULL CONSTRAINT UQ_SiteSettings_Key UNIQUE,
        SettingValue NVARCHAR (MAX) NULL,
        UpdatedAt    DATETIME2      CONSTRAINT DF_SiteSettings_Updated DEFAULT SYSUTCDATETIME() NOT NULL
    );


GO
IF OBJECT_ID(N'dbo.VisitorAnalytics', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.VisitorAnalytics (
            -- no IP address and no user agent are stored
            AnalyticsId BIGINT         IDENTITY (1, 1) NOT NULL CONSTRAINT PK_VisitorAnalytics PRIMARY KEY,
            PagePath    NVARCHAR (200) NOT NULL,
            Referrer    NVARCHAR (200) NULL, -- hostname only
            DeviceType  NVARCHAR (20)  NOT NULL CONSTRAINT CK_Analytics_Device CHECK (DeviceType IN ('desktop', 'mobile', 'tablet', 'other')),
            VisitedAt   DATETIME2      CONSTRAINT DF_Analytics_Visited DEFAULT SYSUTCDATETIME() NOT NULL
        );
        CREATE INDEX IX_Analytics_VisitedAt
            ON dbo.VisitorAnalytics(VisitedAt);
        CREATE INDEX IX_Analytics_Path
            ON dbo.VisitorAnalytics(PagePath);
    END


GO
IF OBJECT_ID(N'dbo.AuditLogs', N'U') IS NULL
    BEGIN
        CREATE TABLE dbo.AuditLogs (
            AuditId    BIGINT         IDENTITY (1, 1) NOT NULL CONSTRAINT PK_AuditLogs PRIMARY KEY,
            AdminId    INT            NULL CONSTRAINT FK_Audit_Admin FOREIGN KEY REFERENCES dbo.Admins (AdminId) ON DELETE SET NULL,
            Action     NVARCHAR (50)  NOT NULL,
            EntityType NVARCHAR (50)  NOT NULL,
            EntityId   NVARCHAR (50)  NULL,
            Details    NVARCHAR (500) NULL,
            CreatedAt  DATETIME2      CONSTRAINT DF_Audit_Created DEFAULT SYSUTCDATETIME() NOT NULL
        );
        CREATE INDEX IX_Audit_Created
            ON dbo.AuditLogs(CreatedAt DESC);
    END