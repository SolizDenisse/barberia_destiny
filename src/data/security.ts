// MÓDULO DE SEGURIDAD - Datos sensibles de usuarios
// Las contraseñas están hasheadas usando bcrypt (simulado)
// En producción, este archivo estaría en el backend y nunca se expondría al cliente

export type UserRole = 'cliente' | 'barbero' | 'administradora' | 'gerente';

export interface User {
  id: string;
  email: string;
  passwordHash: string; // Simulación de hash bcrypt
  role: UserRole;
  nombre: string;
  telefono: string;
  createdAt: string;
  activo: boolean;
}

// Simulación de contraseñas hasheadas con bcrypt
// Contraseña real: "password123" -> Hash simulado
const SIMULATED_HASH = "$2b$10$abcdefghijklmnopqrstuvwxyz1234567890ABCDEFGHIJKLMNO";

export const users: User[] = [
  // GERENTE
  {
    id: 'usr_gerente_001',
    email: 'gerente@purostyle.bo',
    passwordHash: SIMULATED_HASH,
    role: 'gerente',
    nombre: 'Carlos Mendoza',
    telefono: '+591 70123456',
    createdAt: '2025-01-15T10:00:00',
    activo: true,
  },
  
  // ADMINISTRADORA
  {
    id: 'usr_admin_001',
    email: 'admin@purostyle.bo',
    passwordHash: SIMULATED_HASH,
    role: 'administradora',
    nombre: 'María Rodríguez',
    telefono: '+591 70234567',
    createdAt: '2025-01-20T10:00:00',
    activo: true,
  },
  
  // BARBEROS
  {
    id: 'usr_barbero_001',
    email: 'diego@purostyle.bo',
    passwordHash: SIMULATED_HASH,
    role: 'barbero',
    nombre: 'Diego Vargas',
    telefono: '+591 70345678',
    createdAt: '2025-02-01T10:00:00',
    activo: true,
  },
  {
    id: 'usr_barbero_002',
    email: 'luis@purostyle.bo',
    passwordHash: SIMULATED_HASH,
    role: 'barbero',
    nombre: 'Luis Fernández',
    telefono: '+591 70456789',
    createdAt: '2025-02-01T10:00:00',
    activo: true,
  },
  {
    id: 'usr_barbero_003',
    email: 'javier@purostyle.bo',
    passwordHash: SIMULATED_HASH,
    role: 'barbero',
    nombre: 'Javier Morales',
    telefono: '+591 70567890',
    createdAt: '2025-02-05T10:00:00',
    activo: true,
  },
  {
    id: 'usr_barbero_004',
    email: 'ricardo@purostyle.bo',
    passwordHash: SIMULATED_HASH,
    role: 'barbero',
    nombre: 'Ricardo Flores',
    telefono: '+591 70678901',
    createdAt: '2025-02-10T10:00:00',
    activo: true,
  },
  
  // CLIENTES
  {
    id: 'usr_cliente_001',
    email: 'juan.perez@email.com',
    passwordHash: SIMULATED_HASH,
    role: 'cliente',
    nombre: 'Juan Pérez',
    telefono: '+591 71111111',
    createdAt: '2026-02-15T14:30:00',
    activo: true,
  },
  {
    id: 'usr_cliente_002',
    email: 'miguel.garcia@email.com',
    passwordHash: SIMULATED_HASH,
    role: 'cliente',
    nombre: 'Miguel García',
    telefono: '+591 71222222',
    createdAt: '2026-02-18T09:15:00',
    activo: true,
  },
  {
    id: 'usr_cliente_003',
    email: 'andres.lopez@email.com',
    passwordHash: SIMULATED_HASH,
    role: 'cliente',
    nombre: 'Andrés López',
    telefono: '+591 71333333',
    createdAt: '2026-02-20T16:45:00',
    activo: true,
  },
  {
    id: 'usr_cliente_004',
    email: 'pablo.martinez@email.com',
    passwordHash: SIMULATED_HASH,
    role: 'cliente',
    nombre: 'Pablo Martínez',
    telefono: '+591 71444444',
    createdAt: '2026-02-22T11:20:00',
    activo: true,
  },
  {
    id: 'usr_cliente_005',
    email: 'roberto.silva@email.com',
    passwordHash: SIMULATED_HASH,
    role: 'cliente',
    nombre: 'Roberto Silva',
    telefono: '+591 71555555',
    createdAt: '2026-02-25T13:00:00',
    activo: true,
  },
  {
    id: 'usr_cliente_006',
    email: 'fernando.cruz@email.com',
    passwordHash: SIMULATED_HASH,
    role: 'cliente',
    nombre: 'Fernando Cruz',
    telefono: '+591 71666666',
    createdAt: '2026-03-01T10:30:00',
    activo: true,
  },
  {
    id: 'usr_cliente_007',
    email: 'daniel.rojas@email.com',
    passwordHash: SIMULATED_HASH,
    role: 'cliente',
    nombre: 'Daniel Rojas',
    telefono: '+591 71777777',
    createdAt: '2026-03-02T15:00:00',
    activo: true,
  },
  {
    id: 'usr_cliente_008',
    email: 'sergio.vargas@email.com',
    passwordHash: SIMULATED_HASH,
    role: 'cliente',
    nombre: 'Sergio Vargas',
    telefono: '+591 71888888',
    createdAt: '2026-03-04T12:00:00',
    activo: true,
  },
];

// Función simulada de verificación de contraseña (en producción estaría en el backend)
export function verifyPassword(password: string, hash: string): boolean {
  // Simulación: acepta "password123" para todos los usuarios en esta demo
  return password === 'password123';
}

// Función para obtener usuario por email (sin exponer la contraseña)
export function getUserByEmail(email: string): Omit<User, 'passwordHash'> | null {
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;
  
  const { passwordHash, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

// Función de autenticación simulada
export function authenticateUser(email: string, password: string): Omit<User, 'passwordHash'> | null {
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.activo);
  if (!user) return null;
  
  if (verifyPassword(password, user.passwordHash)) {
    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  
  return null;
}
