-- DropForeignKey
ALTER TABLE `screen` DROP FOREIGN KEY `Screen_theatre_id_fkey`;

-- AddForeignKey
ALTER TABLE `Screen` ADD CONSTRAINT `Screen_theatre_id_fkey` FOREIGN KEY (`theatre_id`) REFERENCES `Theatre`(`theatre_id`) ON DELETE CASCADE ON UPDATE CASCADE;
