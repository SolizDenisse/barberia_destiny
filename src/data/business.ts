// MÓDULO DE DATOS DEL NEGOCIO
// Catálogo de servicios, productos, horarios y barberos

export interface Servicio {
  id: string;
  nombre: string;
  descripcion: string;
  duracion: number; // en minutos
  precio: number; // en Bolivianos
  activo: boolean;
}

export interface Producto {
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  categoria: string;
  imagen?: string;
  activo: boolean;
}

export interface Barbero {
  id: string;
  userId: string; // Referencia al usuario en security.ts
  nombre: string;
  especialidad: string;
  experiencia: string;
  foto?: string;
  diasTrabajo: number[]; // 0=Domingo, 1=Lunes, ..., 6=Sábado
  horarioInicio: string; // formato HH:MM
  horarioFin: string; // formato HH:MM
  activo: boolean;
}

export interface HorarioBarberia {
  dia: number; // 0=Domingo, 1=Lunes, ..., 6=Sábado
  abierto: boolean;
  horaInicio: string;
  horaFin: string;
}

// Servicios disponibles
export const servicios: Servicio[] = [
  {
    id: 'srv_001',
    nombre: 'Corte Clásico',
    descripcion: 'Corte tradicional con tijera y máquina, incluye lavado',
    duracion: 30,
    precio: 40,
    activo: true,
  },
  {
    id: 'srv_002',
    nombre: 'Corte + Barba',
    descripcion: 'Corte completo más arreglo y perfilado de barba',
    duracion: 45,
    precio: 60,
    activo: true,
  },
  {
    id: 'srv_003',
    nombre: 'Barba Premium',
    descripcion: 'Afeitado con navaja, toalla caliente y aceites esenciales',
    duracion: 30,
    precio: 35,
    activo: true,
  },
  {
    id: 'srv_004',
    nombre: 'Corte Premium',
    descripcion: 'Corte personalizado, lavado con tratamiento capilar y styling',
    duracion: 60,
    precio: 80,
    activo: true,
  },
  {
    id: 'srv_005',
    nombre: 'Diseño de Barba',
    descripcion: 'Perfilado artístico y diseño personalizado de barba',
    duracion: 40,
    precio: 50,
    activo: true,
  },
  {
    id: 'srv_006',
    nombre: 'Corte Niño',
    descripcion: 'Corte especial para niños hasta 12 años',
    duracion: 25,
    precio: 30,
    activo: true,
  },
  {
    id: 'srv_007',
    nombre: 'Tintura Masculina',
    descripcion: 'Aplicación de tinte para cabello o barba',
    duracion: 90,
    precio: 100,
    activo: true,
  },
];

// Productos disponibles
export const productos: Producto[] = [
  {
    id: 'prd_001',
    nombre: 'Gel Fijador Fuerte',
    descripcion: 'Gel de alta fijación para todo tipo de cabello. Efecto húmedo.',
    precio: 45,
    stock: 24,
    categoria: 'styling',
    activo: true,
  },
  {
    id: 'prd_002',
    nombre: 'Cera Capilar Mate',
    descripcion: 'Cera modeladora con acabado mate natural. Fijación media.',
    precio: 55,
    stock: 18,
    categoria: 'styling',
    activo: true,
  },
  {
    id: 'prd_003',
    nombre: 'Shampoo Profesional',
    descripcion: 'Shampoo anticaída con proteínas y vitaminas. 500ml',
    precio: 70,
    stock: 15,
    categoria: 'cuidado',
    activo: true,
  },
  {
    id: 'prd_004',
    nombre: 'Aceite para Barba',
    descripcion: 'Aceite nutritivo con esencias naturales. Suaviza y perfuma.',
    precio: 60,
    stock: 20,
    categoria: 'barba',
    activo: true,
  },
  {
    id: 'prd_005',
    nombre: 'Pomada Brillante',
    descripcion: 'Pomada con acabado brillante estilo vintage. Alta fijación.',
    precio: 50,
    stock: 22,
    categoria: 'styling',
    activo: true,
  },
  {
    id: 'prd_006',
    nombre: 'Bálsamo para Barba',
    descripcion: 'Bálsamo hidratante y acondicionador para barba. 100ml',
    precio: 65,
    stock: 12,
    categoria: 'barba',
    activo: true,
  },
  {
    id: 'prd_007',
    nombre: 'Spray Texturizador',
    descripcion: 'Spray para volumen y textura natural. Efecto mate duradero.',
    precio: 58,
    stock: 16,
    categoria: 'styling',
    activo: true,
  },
  {
    id: 'prd_008',
    nombre: 'Acondicionador Premium',
    descripcion: 'Acondicionador fortificante con aceite de argán. 500ml',
    precio: 75,
    stock: 14,
    categoria: 'cuidado',
    activo: true,
  },
  {
    id: 'prd_009',
    nombre: 'Cepillo para Barba',
    descripcion: 'Cepillo de cerdas naturales para barba. Ideal para styling.',
    precio: 40,
    stock: 8,
    categoria: 'barba',
    activo: true,
  },
  {
    id: 'prd_010',
    nombre: 'Arcilla Moldeadora',
    descripcion: 'Arcilla de alta fijación para looks definidos. Acabado mate.',
    precio: 62,
    stock: 19,
    categoria: 'styling',
    activo: true,
  },
  {
    id: 'prd_011',
    nombre: 'Tónico Capilar',
    descripcion: 'Tónico revitalizante anticaída con extractos naturales. 200ml',
    precio: 85,
    stock: 10,
    categoria: 'cuidado',
    activo: true,
  },
];

// Barberos del equipo
export const barberos: Barbero[] = [
  {
    id: 'brb_001',
    userId: 'usr_barbero_001',
    nombre: 'Diego Vargas',
    especialidad: 'Cortes Modernos y Fade',
    experiencia: '8 años de experiencia',
    diasTrabajo: [1, 2, 3, 4, 5, 6], // Lunes a Sábado
    horarioInicio: '09:00',
    horarioFin: '20:00',
    activo: true,
  },
  {
    id: 'brb_002',
    userId: 'usr_barbero_002',
    nombre: 'Luis Fernández',
    especialidad: 'Barbas y Afeitado Clásico',
    experiencia: '10 años de experiencia',
    diasTrabajo: [1, 2, 3, 5, 6], // Lunes a Miércoles, Viernes y Sábado (no trabaja jueves)
    horarioInicio: '10:00',
    horarioFin: '19:00',
    activo: true,
  },
  {
    id: 'brb_003',
    userId: 'usr_barbero_003',
    nombre: 'Javier Morales',
    especialidad: 'Diseño y Estilo Personalizado',
    experiencia: '6 años de experiencia',
    diasTrabajo: [2, 3, 4, 5, 6], // Martes a Sábado (no trabaja lunes)
    horarioInicio: '09:00',
    horarioFin: '18:00',
    activo: true,
  },
  {
    id: 'brb_004',
    userId: 'usr_barbero_004',
    nombre: 'Ricardo Flores',
    especialidad: 'Cortes Clásicos y Niños',
    experiencia: '5 años de experiencia',
    diasTrabajo: [1, 3, 4, 5, 6], // Lunes, Miércoles a Sábado (no trabaja martes)
    horarioInicio: '11:00',
    horarioFin: '20:00',
    activo: true,
  },
];

// Horarios de atención de la barbería
export const horariosBarberia: HorarioBarberia[] = [
  { dia: 0, abierto: false, horaInicio: '00:00', horaFin: '00:00' }, // Domingo - CERRADO
  { dia: 1, abierto: true, horaInicio: '09:00', horaFin: '20:00' }, // Lunes
  { dia: 2, abierto: true, horaInicio: '09:00', horaFin: '20:00' }, // Martes
  { dia: 3, abierto: true, horaInicio: '09:00', horaFin: '20:00' }, // Miércoles
  { dia: 4, abierto: true, horaInicio: '09:00', horaFin: '20:00' }, // Jueves
  { dia: 5, abierto: true, horaInicio: '09:00', horaFin: '20:00' }, // Viernes
  { dia: 6, abierto: true, horaInicio: '09:00', horaFin: '20:00' }, // Sábado
];

// Información de la barbería
export const infoBarberia = {
  nombre: 'Puro$tyle',
  eslogan: 'Tu estilo, nuestra pasión',
  direccion: 'Av. Heroínas 1234, Cochabamba, Bolivia',
  telefono: '+591 4 4123456',
  whatsapp: '+591 75907468',
  email: 'contacto@purostyle.bo',
  horarioTexto: 'Lunes a Sábado: 09:00 - 20:00',
  redesSociales: {
    facebook: 'https://facebook.com/purostylebo',
    instagram: 'https://instagram.com/purostylebo',
  },
};

// Promociones actuales
export interface Promocion {
  id: string;
  titulo: string;
  descripcion: string;
  descuento: number; // porcentaje
  validoHasta: string;
  activo: boolean;
}

export const promociones: Promocion[] = [
  {
    id: 'prm_001',
    titulo: '20% OFF Corte + Barba',
    descripcion: 'Lleva el combo completo con descuento especial',
    descuento: 20,
    validoHasta: '2026-03-31',
    activo: true,
  },
  {
    id: 'prm_002',
    titulo: 'Productos con 15% descuento',
    descripcion: 'En la compra de 2 o más productos de cuidado',
    descuento: 15,
    validoHasta: '2026-03-25',
    activo: true,
  },
];