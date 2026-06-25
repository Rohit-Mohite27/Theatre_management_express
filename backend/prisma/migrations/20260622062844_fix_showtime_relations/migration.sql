/*
  Warnings:

  - You are about to drop the column `movieMovie_id` on the `showtime` table. All the data in the column will be lost.
  - Made the column `rating` on table `movie` required. This step will fail if there are existing NULL values in that column.
  - Made the column `release_date` on table `movie` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `showtime` DROP FOREIGN KEY `Showtime_movie_variant_id_fkey`;

-- DropForeignKey
ALTER TABLE `showtime` DROP FOREIGN KEY `Showtime_screen_id_fkey`;

-- DropForeignKey
ALTER TABLE `showtime` DROP FOREIGN KEY `showtime_movieMovie_id_fkey`;

-- DropIndex
DROP INDEX `showtime_movieMovie_id_fkey` ON `showtime`;

-- AlterTable
ALTER TABLE `movie` MODIFY `rating` DOUBLE NOT NULL,
    MODIFY `release_date` DATETIME(3) NOT NULL;

-- AlterTable
ALTER TABLE `showtime` DROP COLUMN `movieMovie_id`,
    ADD COLUMN `movie_id` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `showtime` ADD CONSTRAINT `showtime_movie_variant_id_fkey` FOREIGN KEY (`movie_variant_id`) REFERENCES `movievariant`(`movie_variant_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `showtime` ADD CONSTRAINT `showtime_screen_id_fkey` FOREIGN KEY (`screen_id`) REFERENCES `screen`(`screen_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `showtime` ADD CONSTRAINT `showtime_movie_id_fkey` FOREIGN KEY (`movie_id`) REFERENCES `movie`(`movie_id`) ON DELETE SET NULL ON UPDATE CASCADE;
