import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, DollarSign, Users, Scissors, Eye, ShoppingBag } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';
import { bookings } from '../../../data/bookings';
import { ventas } from '../../../data/sales';
import { barberos, servicios } from '../../../data/business';
import { users, UserRole } from '../../../data/security';

export default function DashboardGerente() {
  const { user, effectiveRole, setPreviewMode, previewMode } = useAuth();
  const navigate = useNavigate();
  const [modoVista, setModoVista] = useState<UserRole | ''>('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    // Solo el gerente real puede acceder, no en modo previsualización
    if (user.role !== 'gerente') {
      navigate(`/dashboard/${user.role}`);
    }
  }, [user, navigate]);

  // Calcular estadísticas
  const serviciosCompletados = bookings.filter(b => b.estado === 'completada');
  const ingresosPorServicios = serviciosCompletados.reduce((sum, b) => sum + b.precio, 0);
  const ingresosPorProductos = ventas.reduce((sum, v) => sum + v.precioTotal, 0);
  const ingresesTotales = ingresosPorServicios + ingresosPorProductos;
  const clientesUnicos = new Set(serviciosCompletados.map(b => b.clienteId)).size;

  // Rendimiento por barbero
  const rendimientoBarberos = barberos.map(barbero => {
    const citasBarbero = serviciosCompletados.filter(b => b.barberoId === barbero.id);
    const ingresosGenerados = citasBarbero.reduce((sum, b) => sum + b.precio, 0);
    return {
      nombre: barbero.nombre,
      servicios: citasBarbero.length,
      ingresos: ingresosGenerados,
    };
  });

  // Servicios más solicitados
  const serviciosMasSolicitados = servicios.map(servicio => {
    const cantidad = serviciosCompletados.filter(b => b.servicioId === servicio.id).length;
    return {
      nombre: servicio.nombre,
      cantidad,
      ingresos: cantidad * servicio.precio,
    };
  }).sort((a, b) => b.cantidad - a.cantidad);

  // Productos más vendidos
  const productosMasVendidos = ventas.reduce((acc, venta) => {
    const existing = acc.find(p => p.nombre === venta.productoNombre);
    if (existing) {
      existing.cantidad += venta.cantidad;
      existing.ingresos += venta.precioTotal;
    } else {
      acc.push({
        nombre: venta.productoNombre,
        cantidad: venta.cantidad,
        ingresos: venta.precioTotal,
      });
    }
    return acc;
  }, [] as Array<{ nombre: string; cantidad: number; ingresos: number }>)
  .sort((a, b) => b.cantidad - a.cantidad);

  // Distribución de ingresos
  const distribucionIngresos = [
    { name: 'Servicios', value: ingresosPorServicios, color: '#06b6d4' },
    { name: 'Productos', value: ingresosPorProductos, color: '#10b981' },
  ];

  // Horarios con mayor demanda (por hora del día)
  const demandaPorHora = serviciosCompletados.reduce((acc, booking) => {
    const hora = parseInt(booking.hora.split(':')[0]);
    const existing = acc.find(h => h.hora === hora);
    if (existing) {
      existing.cantidad += 1;
    } else {
      acc.push({ hora, cantidad: 1 });
    }
    return acc;
  }, [] as Array<{ hora: number; cantidad: number }>)
  .sort((a, b) => a.hora - b.hora)
  .map(item => ({
    hora: `${item.hora}:00`,
    cantidad: item.cantidad,
  }));

  const handleCambiarVista = () => {
    if (modoVista && modoVista !== '') {
      setPreviewMode(modoVista as UserRole);
      toast.success(`Modo previsualización activado: ${modoVista}`);
      navigate(`/dashboard/${modoVista}`);
    }
  };

  const handleDesactivarVista = () => {
    setPreviewMode(null);
    setModoVista('');
    toast.info('Modo previsualización desactivado');
  };

  if (!user) return null;

  return (
    <DashboardLayout title="Panel Gerencial">
      <div className="space-y-6">
        {/* Modo Previsualización */}
        {previewMode && (
          <Card className="border-2 border-yellow-400 bg-yellow-50">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Eye className="size-6 text-yellow-600" />
                  <div>
                    <h3 className="font-bold">Modo Previsualización Activo</h3>
                    <p className="text-sm text-gray-600">
                      Estás viendo la interfaz como: <Badge className="bg-yellow-500">{previewMode}</Badge>
                    </p>
                  </div>
                </div>
                <Button onClick={handleDesactivarVista} variant="outline" className="border-yellow-600 text-yellow-600">
                  Desactivar Vista
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Control de Previsualización */}
        {!previewMode && (
          <Card className="border-2 border-purple-400">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="size-5" />
                Modo Previsualización
              </CardTitle>
              <CardDescription>
                Visualiza la plataforma desde la perspectiva de otros roles para verificar permisos y accesos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <Select value={modoVista} onValueChange={setModoVista}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona un rol para previsualizar" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cliente">Ver como Cliente</SelectItem>
                      <SelectItem value="barbero">Ver como Barbero</SelectItem>
                      <SelectItem value="administradora">Ver como Administradora</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleCambiarVista}
                  disabled={!modoVista}
                  className="bg-purple-500 hover:bg-purple-600"
                >
                  <Eye className="mr-2 size-4" />
                  Activar Vista
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* KPIs Principales */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Ingresos Totales</CardTitle>
              <DollarSign className="size-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Bs {ingresesTotales.toLocaleString()}</div>
              <p className="text-xs text-gray-500">Servicios + Productos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Servicios Realizados</CardTitle>
              <Scissors className="size-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{serviciosCompletados.length}</div>
              <p className="text-xs text-gray-500">Total completados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Clientes Atendidos</CardTitle>
              <Users className="size-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{clientesUnicos}</div>
              <p className="text-xs text-gray-500">Clientes únicos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Ventas Productos</CardTitle>
              <ShoppingBag className="size-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{ventas.length}</div>
              <p className="text-xs text-gray-500">Transacciones</p>
            </CardContent>
          </Card>
        </div>

        {/* Distribución de Ingresos */}
        <Card>
          <CardHeader>
            <CardTitle>Distribución de Ingresos</CardTitle>
            <CardDescription>Ingresos por servicios vs productos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={distribucionIngresos}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {distribucionIngresos.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `Bs ${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                <div className="p-4 bg-cyan-50 rounded-lg">
                  <p className="text-sm text-gray-600">Ingresos por Servicios</p>
                  <p className="text-2xl font-bold text-cyan-600">Bs {ingresosPorServicios.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">{((ingresosPorServicios / ingresesTotales) * 100).toFixed(1)}% del total</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-sm text-gray-600">Ingresos por Productos</p>
                  <p className="text-2xl font-bold text-green-600">Bs {ingresosPorProductos.toLocaleString()}</p>
                  <p className="text-xs text-gray-500">{((ingresosPorProductos / ingresesTotales) * 100).toFixed(1)}% del total</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs de Reportes */}
        <Tabs defaultValue="barberos">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="barberos">Barberos</TabsTrigger>
            <TabsTrigger value="servicios">Servicios</TabsTrigger>
            <TabsTrigger value="productos">Productos</TabsTrigger>
            <TabsTrigger value="horarios">Horarios</TabsTrigger>
          </TabsList>

          <TabsContent value="barberos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Rendimiento por Barbero</CardTitle>
                <CardDescription>Servicios realizados e ingresos generados</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={rendimientoBarberos}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="nombre" />
                      <YAxis yAxisId="left" />
                      <YAxis yAxisId="right" orientation="right" />
                      <Tooltip />
                      <Legend />
                      <Bar yAxisId="left" dataKey="servicios" fill="#06b6d4" name="Servicios" />
                      <Bar yAxisId="right" dataKey="ingresos" fill="#10b981" name="Ingresos (Bs)" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="servicios" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Servicios Más Solicitados</CardTitle>
                <CardDescription>Ranking de servicios por demanda</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {serviciosMasSolicitados.map((servicio, index) => (
                    <div key={servicio.nombre} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Badge className="bg-cyan-500 text-lg px-3">#{index + 1}</Badge>
                        <div>
                          <p className="font-semibold">{servicio.nombre}</p>
                          <p className="text-sm text-gray-600">{servicio.cantidad} servicios realizados</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">Bs {servicio.ingresos.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Ingresos generados</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="productos" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Productos Más Vendidos</CardTitle>
                <CardDescription>Ranking de productos por unidades vendidas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {productosMasVendidos.map((producto, index) => (
                    <div key={producto.nombre} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <Badge className="bg-purple-500 text-lg px-3">#{index + 1}</Badge>
                        <div>
                          <p className="font-semibold">{producto.nombre}</p>
                          <p className="text-sm text-gray-600">{producto.cantidad} unidades vendidas</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-600">Bs {producto.ingresos.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">Ingresos generados</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="horarios" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Demanda por Horario</CardTitle>
                <CardDescription>Distribución de citas durante el día</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={demandaPorHora}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="hora" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="cantidad" fill="#06b6d4" name="Citas" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Gestión de Usuarios */}
        <Card>
          <CardHeader>
            <CardTitle>Usuarios del Sistema</CardTitle>
            <CardDescription>Gestión de accesos y roles</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {users.filter(u => u.activo).map(usuario => (
                <div key={usuario.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-semibold">{usuario.nombre}</p>
                    <p className="text-sm text-gray-600">{usuario.email}</p>
                  </div>
                  <Badge className={
                    usuario.role === 'gerente' ? 'bg-purple-500' :
                    usuario.role === 'administradora' ? 'bg-pink-500' :
                    usuario.role === 'barbero' ? 'bg-blue-500' :
                    'bg-green-500'
                  }>
                    {usuario.role}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}