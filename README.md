# eCOC Carrocerias Yecla

Web interna para que Carrocerias Yecla gestione las tarjetas electrónicas eITV/eCOC
que la DGT empezará a notificar a partir de noviembre para los camiones que llegan al
taller sin completar.

Permite:

- Dar de alta cada vehículo (bastidor, NIVE, matrícula, cliente) y llevar su estado
  dentro del taller.
- **Consultar el estado financiero** de la tarjeta (`/consultar/estado` de la DGT).
- **Anotar factura y custodios** (`/operaciones/anotar` de la DGT) y ver el detalle
  completo que devuelve la DGT (custodios, datos técnicos, histórico...).
- Guardar el histórico de todas las consultas y anotaciones por vehículo.

## Modo demo

Mientras en **Ajustes DGT** no se configuren el usuario/contraseña y las URLs base que
entregue la DGT, la app funciona en modo demo: las consultas y anotaciones se simulan
con datos de ejemplo (mismo formato que devolvería la DGT real), para poder probar el
flujo completo desde ya. En cuanto lleguen las credenciales, basta con rellenarlas en
`/ajustes` — no hace falta tocar código ni redesplegar.

## Stack

Next.js 16 + Prisma 7 (`@prisma/adapter-pg`) + Postgres + Tailwind v4. Auth propia con
JWT en cookie (sin roles, cualquier usuario de la empresa tiene el mismo acceso). Mismo
patrón que `cyecla` (mismo autor/infra).

## Desarrollo

```bash
cp .env.example .env   # rellenar DATABASE_URL/SESSION_SECRET
npm install
npx prisma migrate dev
npm run dev
```

Primer arranque: visita `/setup` para crear la empresa y el primer usuario.
