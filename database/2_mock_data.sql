USE MiniTrelloDB;
GO

-- 1. Önce Sisteme İki Adet Test Kullanıcısı Ekleyelim
INSERT INTO Users (Username, Email, PasswordHash)
VALUES 
('oguzhan', 'oguzhan@minitrello.com', 'Sifre123_Hashlenmis_Gibi_Dusun'),
('ahmet_hoca', 'ahmet@minitrello.com', 'HocaSifre_123');
GO

-- 2. Şimdi Oğuzhan'ın Oluşturduğu Bir Proje Ekleyelim (CreatedBy = 1)
INSERT INTO Projects (ProjectName, Description, CreatedBy)
VALUES 
('Mini Trello Geliştirme', '10 haftalık okul bitirme projesi', 1),
('Kişisel Hedefler', 'Kendi günlük görevlerimi takip ettiğim pano', 1);
GO

-- 3. Son Olarak Bu Projelere Görev (Task) Ekleyelim
INSERT INTO Tasks (ProjectID, Title, Description, Status, AssignedTo)
VALUES 
(1, 'Arayüz Tasarımları', 'Figma veya kod üzerinden Kanban panosu tasarımı yapılacak.', 'Done', 1),
(1, 'Veri Tabanı Kurulumu', 'SQL Server üzerinden tablolar oluşturulacak.', 'In Progress', 1),
(1, 'Backend API Yazımı', 'Next.js veya Node.js ile API endpointleri yazılacak.', 'To Do', NULL),
(2, 'Spora Git', 'Haftada 3 gün spor salonuna gidilecek.', 'To Do', 1);
GO