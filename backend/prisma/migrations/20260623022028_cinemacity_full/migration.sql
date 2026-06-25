/*
  Warnings:

  - You are about to alter the column `status` on the `booking` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(0))`.
  - You are about to alter the column `fulfillment_type` on the `bookingfood` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(1))`.
  - You are about to alter the column `status` on the `bookingfood` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(2))`.
  - You are about to alter the column `status` on the `payment` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(3))`.
  - You are about to alter the column `status` on the `showseatavailable` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Enum(EnumId(6))`.

*/
-- DropForeignKey
ALTER TABLE `seatlock` DROP FOREIGN KEY `SeatLock_user_id_fkey`;

-- AlterTable
ALTER TABLE `account` ADD COLUMN `refresh_token` TEXT NULL,
    ADD COLUMN `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `booking` ADD COLUMN `expires_at` DATETIME(3) NULL,
    ADD COLUMN `seat_count` INTEGER NOT NULL DEFAULT 1,
    MODIFY `food_total` DECIMAL(10, 2) NOT NULL DEFAULT 0,
    MODIFY `status` ENUM('PENDING', 'LOCKED', 'PAID', 'CONFIRMED', 'CANCELLED', 'REFUNDED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `bookingfood` ADD COLUMN `delivered_at` DATETIME(3) NULL,
    ADD COLUMN `prepared_at` DATETIME(3) NULL,
    ADD COLUMN `staff_id` INTEGER NULL,
    ADD COLUMN `total_price` DECIMAL(10, 2) NULL,
    ADD COLUMN `unit_price` DECIMAL(10, 2) NULL,
    MODIFY `fulfillment_type` ENUM('COUNTER_PICKUP', 'SEAT_DELIVERY') NOT NULL DEFAULT 'COUNTER_PICKUP',
    MODIFY `status` ENUM('PENDING', 'PREPARING', 'READY', 'DELIVERED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `food` ADD COLUMN `deleted_at` DATETIME(3) NULL,
    ADD COLUMN `description` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `movie` ADD COLUMN `deleted_at` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `payment` ADD COLUMN `currency` VARCHAR(191) NOT NULL DEFAULT 'INR',
    ADD COLUMN `gateway_order_id` VARCHAR(191) NULL,
    ADD COLUMN `gateway_signature` TEXT NULL,
    ADD COLUMN `paid_amount` DECIMAL(10, 2) NULL,
    ADD COLUMN `provider` VARCHAR(191) NULL,
    MODIFY `method` VARCHAR(191) NULL,
    MODIFY `status` ENUM('PENDING', 'SUCCESS', 'FAILED', 'REFUNDED') NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE `screen` ADD COLUMN `deleted_at` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `seat` ADD COLUMN `col_no` INTEGER NULL,
    ADD COLUMN `deleted_at` DATETIME(3) NULL,
    ADD COLUMN `is_accessible` BOOLEAN NOT NULL DEFAULT false,
    ADD COLUMN `maintenance_reason` VARCHAR(191) NULL,
    ADD COLUMN `row_no` VARCHAR(191) NULL,
    ADD COLUMN `status` ENUM('AVAILABLE', 'LOCKED', 'BOOKED', 'BLOCKED') NOT NULL DEFAULT 'AVAILABLE';

-- AlterTable
ALTER TABLE `seatlock` ADD COLUMN `account_id` INTEGER NULL,
    ADD COLUMN `status` ENUM('ACTIVE', 'EXPIRED', 'CONFIRMED') NOT NULL DEFAULT 'ACTIVE',
    MODIFY `user_id` INTEGER NULL,
    MODIFY `locked_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3);

-- AlterTable
ALTER TABLE `showseatavailable` MODIFY `status` ENUM('AVAILABLE', 'LOCKED', 'BOOKED', 'BLOCKED') NOT NULL DEFAULT 'AVAILABLE';

-- AlterTable
ALTER TABLE `staff` ADD COLUMN `role_title` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `theatre` ADD COLUMN `deleted_at` DATETIME(3) NULL;

-- AlterTable
ALTER TABLE `ticket` ADD COLUMN `checked_in_at` DATETIME(3) NULL,
    ADD COLUMN `issued_at` DATETIME(3) NULL,
    ADD COLUMN `qr_code` TEXT NULL,
    MODIFY `ticket_no` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `user` MODIFY `phone_no` VARCHAR(191) NULL;

-- CreateIndex
CREATE INDEX `booking_user_id_status_idx` ON `booking`(`user_id`, `status`);

-- CreateIndex
CREATE INDEX `bookingfood_staff_id_idx` ON `bookingfood`(`staff_id`);

-- CreateIndex
CREATE INDEX `payment_booking_id_status_payment_date_idx` ON `payment`(`booking_id`, `status`, `payment_date`);

-- CreateIndex
CREATE INDEX `seatlock_account_id_idx` ON `seatlock`(`account_id`);

-- CreateIndex
CREATE INDEX `seatlock_expires_at_status_idx` ON `seatlock`(`expires_at`, `status`);

-- CreateIndex
CREATE INDEX `showseatavailable_showtime_id_status_idx` ON `showseatavailable`(`showtime_id`, `status`);

-- CreateIndex
CREATE INDEX `showtime_screen_id_start_time_end_time_idx` ON `showtime`(`screen_id`, `start_time`, `end_time`);

-- AddForeignKey
ALTER TABLE `bookingfood` ADD CONSTRAINT `bookingfood_staff_id_fkey` FOREIGN KEY (`staff_id`) REFERENCES `staff`(`staff_id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `seatlock` ADD CONSTRAINT `SeatLock_user_id_fkey` FOREIGN KEY (`user_id`) REFERENCES `user`(`user_id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- RenameIndex
ALTER TABLE `ticket` RENAME INDEX `Ticket_booking_id_fkey` TO `ticket_booking_id_idx`;
