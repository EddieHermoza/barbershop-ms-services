/*
  Warnings:

  - Made the column `img` on table `Service` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Service" ALTER COLUMN "img" SET NOT NULL,
ALTER COLUMN "img" SET DEFAULT 'PENDIENTE',
ALTER COLUMN "isActive" SET DEFAULT true;
