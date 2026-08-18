-- CreateEnum
CREATE TYPE "Entorno" AS ENUM ('INTEGRACION', 'PRODUCCION');

-- CreateEnum
CREATE TYPE "EstadoTaller" AS ENUM ('PENDIENTE', 'EN_PROCESO', 'TERMINADO', 'ENTREGADO');

-- CreateTable
CREATE TABLE "companies" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "companies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "dgt_settings" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "nifSolicitante" TEXT,
    "cifSolicitante" TEXT,
    "entorno" "Entorno" NOT NULL DEFAULT 'INTEGRACION',
    "baseUrlConsultar" TEXT,
    "baseUrlOperaciones" TEXT,
    "dgtUsuario" TEXT,
    "dgtPasswordEnc" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "dgt_settings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "vehiculos" (
    "id" TEXT NOT NULL,
    "companyId" TEXT NOT NULL,
    "bastidor" TEXT NOT NULL,
    "nive" TEXT NOT NULL,
    "matricula" TEXT,
    "clienteNombre" TEXT,
    "clienteCif" TEXT,
    "fechaEntrada" TIMESTAMP(3) NOT NULL,
    "notas" TEXT,
    "estadoTaller" "EstadoTaller" NOT NULL DEFAULT 'PENDIENTE',
    "createdById" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "vehiculos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "consultas_estado" (
    "id" TEXT NOT NULL,
    "vehiculoId" TEXT NOT NULL,
    "estadoFinanciero" TEXT,
    "errorCodigo" TEXT,
    "errorDescripcion" TEXT,
    "demo" BOOLEAN NOT NULL DEFAULT false,
    "consultadoById" TEXT NOT NULL,
    "consultadoAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "consultas_estado_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anotaciones" (
    "id" TEXT NOT NULL,
    "vehiculoId" TEXT NOT NULL,
    "facturaNumero" TEXT,
    "facturaFecha" TEXT,
    "facturaImporte" TEXT,
    "concesionarioCif" TEXT,
    "concesionarioIdent" TEXT,
    "financieraCif" TEXT,
    "financieraIdent" TEXT,
    "respuesta" JSONB,
    "errorCodigo" TEXT,
    "errorDescripcion" TEXT,
    "demo" BOOLEAN NOT NULL DEFAULT false,
    "realizadoById" TEXT NOT NULL,
    "realizadoAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "anotaciones_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "users_companyId_idx" ON "users"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "dgt_settings_companyId_key" ON "dgt_settings"("companyId");

-- CreateIndex
CREATE INDEX "vehiculos_companyId_idx" ON "vehiculos"("companyId");

-- CreateIndex
CREATE UNIQUE INDEX "vehiculos_companyId_nive_key" ON "vehiculos"("companyId", "nive");

-- CreateIndex
CREATE INDEX "consultas_estado_vehiculoId_idx" ON "consultas_estado"("vehiculoId");

-- CreateIndex
CREATE INDEX "anotaciones_vehiculoId_idx" ON "anotaciones"("vehiculoId");

-- AddForeignKey
ALTER TABLE "users" ADD CONSTRAINT "users_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "dgt_settings" ADD CONSTRAINT "dgt_settings_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vehiculos" ADD CONSTRAINT "vehiculos_companyId_fkey" FOREIGN KEY ("companyId") REFERENCES "companies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "vehiculos" ADD CONSTRAINT "vehiculos_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consultas_estado" ADD CONSTRAINT "consultas_estado_vehiculoId_fkey" FOREIGN KEY ("vehiculoId") REFERENCES "vehiculos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "consultas_estado" ADD CONSTRAINT "consultas_estado_consultadoById_fkey" FOREIGN KEY ("consultadoById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "anotaciones" ADD CONSTRAINT "anotaciones_vehiculoId_fkey" FOREIGN KEY ("vehiculoId") REFERENCES "vehiculos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "anotaciones" ADD CONSTRAINT "anotaciones_realizadoById_fkey" FOREIGN KEY ("realizadoById") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
