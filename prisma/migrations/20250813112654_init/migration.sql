-- CreateTable
CREATE TABLE "public"."UdyamRegistration" (
    "id" SERIAL NOT NULL,
    "aadhaarNumber" TEXT NOT NULL,
    "aadhaarName" TEXT NOT NULL,
    "organisationType" TEXT NOT NULL,
    "panNumber" TEXT NOT NULL,
    "panName" TEXT NOT NULL,
    "dateOfBirth" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "UdyamRegistration_pkey" PRIMARY KEY ("id")
);
