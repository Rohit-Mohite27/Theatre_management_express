/*
  Warnings:

  - Made the column `movie_id` on table `showtime` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `movievariant` DROP FOREIGN KEY `MovieVariant_movie_id_fkey`;

-- DropForeignKey
ALTER TABLE `showtime` DROP FOREIGN KEY `showtime_movie_id_fkey`;

-- DropForeignKey
ALTER TABLE `showtime` DROP FOREIGN KEY `showtime_movie_variant_id_fkey`;

-- AlterTable
ALTER TABLE `showtime` MODIFY `movie_variant_id` INTEGER NULL,
    MODIFY `movie_id` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `movievariant` ADD CONSTRAINT `movievariant_movie_id_fkey` FOREIGN KEY (`movie_id`) REFERENCES `movie`(`movie_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `showtime` ADD CONSTRAINT `showtime_movie_id_fkey` FOREIGN KEY (`movie_id`) REFERENCES `movie`(`movie_id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `showtime` ADD CONSTRAINT `showtime_movie_variant_id_fkey` FOREIGN KEY (`movie_variant_id`) REFERENCES `movievariant`(`movie_variant_id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `showtime` RENAME INDEX `showtime_movie_id_fkey` TO `showtime_movie_id_idx`;

-- RenameIndex
ALTER TABLE `showtime` RENAME INDEX `showtime_movie_variant_id_fkey` TO `showtime_movie_variant_id_idx`;

-- RenameIndex
ALTER TABLE `showtime` RENAME INDEX `showtime_screen_id_fkey` TO `showtime_screen_id_idx`;
