import { PrismaClient, Status, Priority } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const catApp = await prisma.category.upsert({
    where: { code: "KAT-01" },
    update: {},
    create: { code: "KAT-01", name: "Aplikasi", color: "indigo", desc: "Sistem ERP, web portal, dan aplikasi mobile." },
  });
  const catCloud = await prisma.category.upsert({
    where: { code: "KAT-02" },
    update: {},
    create: { code: "KAT-02", name: "Cloud & Server", color: "blue", desc: "Migrasi cloud, virtualisasi, dan backup." },
  });
  const catSec = await prisma.category.upsert({
    where: { code: "KAT-03" },
    update: {},
    create: { code: "KAT-03", name: "Keamanan Siber", color: "rose", desc: "Audit ISO 27001, pentest, dan firewall." },
  });
  const catNet = await prisma.category.upsert({
    where: { code: "KAT-04" },
    update: {},
    create: { code: "KAT-04", name: "Jaringan", color: "emerald", desc: "Fiber optic, core switch, dan SD-WAN." },
  });

  const divDev = await prisma.division.upsert({
    where: { code: "DIV-01" },
    update: {},
    create: { code: "DIV-01", name: "Software Development", head: "Andi Wijaya", desc: "Pengembangan aplikasi ERP, web, dan mobile." },
  });
  const divInfra = await prisma.division.upsert({
    where: { code: "DIV-02" },
    update: {},
    create: { code: "DIV-02", name: "IT Infrastructure", head: "Rina Kusuma", desc: "Pengelolaan server, cloud, dan data center." },
  });
  const divSec = await prisma.division.upsert({
    where: { code: "DIV-03" },
    update: {},
    create: { code: "DIV-03", name: "Network & Security", head: "Siti Rahma", desc: "Jaringan fiber optic, firewall, dan keamanan siber." },
  });

  const picAndi = await prisma.pic.upsert({
    where: { code: "PIC-01" },
    update: {},
    create: { code: "PIC-01", name: "Andi Wijaya", email: "andi.wijaya@perusahaan.co.id", phone: "0812-3456-7801", role: "Lead Software Engineer", status: "Aktif", divisionId: divDev.id },
  });
  const picRina = await prisma.pic.upsert({
    where: { code: "PIC-02" },
    update: {},
    create: { code: "PIC-02", name: "Rina Kusuma", email: "rina.kusuma@perusahaan.co.id", phone: "0812-3456-7802", role: "Cloud Architect", status: "Aktif", divisionId: divInfra.id },
  });
  const picSiti = await prisma.pic.upsert({
    where: { code: "PIC-03" },
    update: {},
    create: { code: "PIC-03", name: "Siti Rahma", email: "siti.rahma@perusahaan.co.id", phone: "0812-3456-7804", role: "Cyber Security Analyst", status: "Aktif", divisionId: divSec.id },
  });

  const p1 = await prisma.project.findUnique({ where: { code: "PRJ-001" } });
  if (!p1) {
    await prisma.project.create({
      data: {
        code: "PRJ-001",
        name: "Implementasi ERP Modul Keuangan",
        description: "Integrasi modul akuntansi, pajak, dan pelaporan keuangan otomatis antar cabang.",
        startDate: new Date("2026-01-10"),
        endDate: new Date("2026-06-30"),
        status: Status.IN_PROGRESS,
        priority: Priority.HIGH,
        categoryId: catApp.id,
        divisionId: divDev.id,
        activities: {
          create: [
            { title: "Analisis Kebutuhan Modul", picId: picAndi.id, startDate: new Date("2026-01-10"), dueDate: new Date("2026-02-15"), progress: 100, status: Status.COMPLETED, priority: Priority.MEDIUM },
            { title: "Konfigurasi ERP & Jurnal", picId: picAndi.id, startDate: new Date("2026-02-16"), dueDate: new Date("2026-04-30"), progress: 80, status: Status.IN_PROGRESS, priority: Priority.HIGH },
            { title: "UAT & Migrasi Data", picId: picAndi.id, startDate: new Date("2026-05-01"), dueDate: new Date("2026-06-30"), progress: 45, status: Status.REVIEW, priority: Priority.HIGH },
          ],
        },
      },
    });
  }

  const p2 = await prisma.project.findUnique({ where: { code: "PRJ-002" } });
  if (!p2) {
    await prisma.project.create({
      data: {
        code: "PRJ-002",
        name: "Migrasi Server On-Premise ke Cloud",
        description: "Pemindahan 12 virtual server produksi ke arsitektur cloud hybrid.",
        startDate: new Date("2026-02-01"),
        endDate: new Date("2026-05-15"),
        status: Status.REVIEW,
        priority: Priority.CRITICAL,
        categoryId: catCloud.id,
        divisionId: divInfra.id,
        activities: {
          create: [
            { title: "Assessment Server Eksisting", picId: picRina.id, startDate: new Date("2026-02-01"), dueDate: new Date("2026-02-28"), progress: 100, status: Status.COMPLETED, priority: Priority.MEDIUM },
            { title: "Setup VPC & Firewall", picId: picSiti.id, startDate: new Date("2026-03-01"), dueDate: new Date("2026-04-15"), progress: 90, status: Status.REVIEW, priority: Priority.HIGH },
            { title: "Final Failover Test", picId: picRina.id, startDate: new Date("2026-04-16"), dueDate: new Date("2026-05-15"), progress: 80, status: Status.IN_PROGRESS, priority: Priority.CRITICAL },
          ],
        },
      },
    });
  }

  const p3 = await prisma.project.findUnique({ where: { code: "PRJ-003" } });
  if (!p3) {
    await prisma.project.create({
      data: {
        code: "PRJ-003",
        name: "Audit Keamanan Siber ISO 27001",
        description: "Audit kepatuhan keamanan informasi dan pengujian kerentanan.",
        startDate: new Date("2026-01-15"),
        endDate: new Date("2026-04-30"),
        status: Status.ON_HOLD,
        priority: Priority.HIGH,
        categoryId: catSec.id,
        divisionId: divSec.id,
        activities: {
          create: [
            { title: "Inventarisasi Aset Kritis", picId: picSiti.id, startDate: new Date("2026-01-15"), dueDate: new Date("2026-02-20"), progress: 100, status: Status.COMPLETED, priority: Priority.HIGH },
            { title: "Penetration Testing & Remidiasi", picId: picSiti.id, startDate: new Date("2026-03-01"), dueDate: new Date("2026-04-30"), progress: 30, status: Status.ON_HOLD, priority: Priority.CRITICAL },
          ],
        },
      },
    });
  }

  const p4 = await prisma.project.findUnique({ where: { code: "PRJ-004" } });
  if (!p4) {
    await prisma.project.create({
      data: {
        code: "PRJ-004",
        name: "Upgrade Jaringan Fiber Optic Cabang",
        description: "Peningkatan backbone fiber optic menjadi 10 Gbps di 5 kantor cabang.",
        startDate: new Date("2026-01-05"),
        endDate: new Date("2026-03-20"),
        status: Status.COMPLETED,
        priority: Priority.MEDIUM,
        categoryId: catNet.id,
        divisionId: divInfra.id,
        activities: {
          create: [
            { title: "Instalasi Switch & Testing Bandwidth", picId: picRina.id, startDate: new Date("2026-01-05"), dueDate: new Date("2026-03-20"), progress: 100, status: Status.COMPLETED, priority: Priority.MEDIUM },
          ],
        },
      },
    });
  }

  console.log("Seed ICTPro v2 selesai.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
