-- 1. Veri Tabanını Oluşturma ve Kullanma
CREATE DATABASE MiniTrelloDB;
GO

USE MiniTrelloDB;
GO

-- 2. KULLANICILAR (Users) Tablosu
CREATE TABLE Users (
    UserID INT IDENTITY(1,1) PRIMARY KEY, -- Otomatik artan ID (Birincil Anahtar)
    Username NVARCHAR(50) NOT NULL,       -- Kullanıcı Adı
    Email NVARCHAR(100) UNIQUE NOT NULL,  -- E-posta (Benzersiz olmalı)
    PasswordHash NVARCHAR(255) NOT NULL,  -- Şifre (Güvenlik için hashlenmiş tutulur)
    CreatedAt DATETIME DEFAULT GETDATE()  -- Kayıt olma tarihi (Otomatik şu anki zamanı alır)
);
GO

-- 3. PROJELER (Projects) Tablosu
CREATE TABLE Projects (
    ProjectID INT IDENTITY(1,1) PRIMARY KEY,
    ProjectName NVARCHAR(100) NOT NULL,
    Description NVARCHAR(500),
    CreatedBy INT NOT NULL,               -- Projeyi oluşturan kişinin ID'si
    CreatedAt DATETIME DEFAULT GETDATE(),
    
    -- Yabancı Anahtar (Foreign Key): Bu projenin sahibi kim? Users tablosuna bağlıyoruz.
    CONSTRAINT FK_Projects_Users FOREIGN KEY (CreatedBy) REFERENCES Users(UserID)
);
GO

-- 4. GÖREVLER (Tasks) Tablosu
CREATE TABLE Tasks (
    TaskID INT IDENTITY(1,1) PRIMARY KEY,
    ProjectID INT NOT NULL,               -- Bu görev hangi projeye ait?
    Title NVARCHAR(200) NOT NULL,         -- Görev Başlığı
    Description NVARCHAR(MAX),            -- Görev Detayı/Açıklaması
    Status NVARCHAR(50) DEFAULT 'To Do',  -- Durumu (To Do, In Progress, Done)
    AssignedTo INT,                       -- Görev kime atandı? (Boş bırakılabilir - NULL)
    CreatedAt DATETIME DEFAULT GETDATE(),
    DueDate DATETIME,                     -- Son teslim tarihi
    
    -- Yabancı Anahtarlar:
    CONSTRAINT FK_Tasks_Projects FOREIGN KEY (ProjectID) REFERENCES Projects(ProjectID),
    CONSTRAINT FK_Tasks_Users FOREIGN KEY (AssignedTo) REFERENCES Users(UserID)
);
GO