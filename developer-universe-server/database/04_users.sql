
USE DeveloperUniverseDB;
GO

IF OBJECT_ID(N'dbo.Users', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.Users
    (
        UserId INT IDENTITY(1,1) NOT NULL
            CONSTRAINT PK_Users PRIMARY KEY,

        FullName NVARCHAR(100) NOT NULL,

        Email NVARCHAR(254) NOT NULL
            CONSTRAINT UQ_Users_Email UNIQUE,

        PasswordHash NVARCHAR(100) NOT NULL,

        Phone NVARCHAR(30) NULL,

        Bio NVARCHAR(500) NULL,

        ProfileImage NVARCHAR(500) NULL,

        IsActive BIT NOT NULL
            CONSTRAINT DF_Users_IsActive DEFAULT 1,

        FailedLoginCount INT NOT NULL
            CONSTRAINT DF_Users_Failed DEFAULT 0,

        LockedUntil DATETIME2 NULL,

        CreatedAt DATETIME2 NOT NULL
            CONSTRAINT DF_Users_Created DEFAULT SYSUTCDATETIME(),

        UpdatedAt DATETIME2 NOT NULL
            CONSTRAINT DF_Users_Updated DEFAULT SYSUTCDATETIME(),

        LastLoginAt DATETIME2 NULL
    );

    CREATE INDEX IX_Users_IsActive
        ON dbo.Users(IsActive);

    CREATE INDEX IX_Users_CreatedAt
        ON dbo.Users(CreatedAt DESC);
END;
GO

PRINT 'Users table created successfully.';
GO
