/*
  Warnings:

  - You are about to drop the column `duration_minutes` on the `movie` table. All the data in the column will be lost.
  - You are about to alter the column `rating` on the `movie` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Double`.
  - Added the required column `duration` to the `movie` table without a default value. This is not possible if the table is not empty.
  - Added the required column `language` to the `movie` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `movie` DROP COLUMN `duration_minutes`,
    ADD COLUMN `description` VARCHAR(191) NULL,
    ADD COLUMN `duration` INTEGER NOT NULL,
    ADD COLUMN `language` VARCHAR(191) NOT NULL,
    ADD COLUMN `poster_url` VARCHAR(191) NULL,
    ADD COLUMN `release_date` DATETIME(3) NULL,
    MODIFY `rating` DOUBLE NULL;

-- AlterTable
ALTER TABLE `showtime` ADD COLUMN `movieMovie_id` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `showtime` ADD CONSTRAINT `showtime_movieMovie_id_fkey` FOREIGN KEY (`movieMovie_id`) REFERENCES `movie`(`movie_id`) ON DELETE SET NULL ON UPDATE CASCADE;
