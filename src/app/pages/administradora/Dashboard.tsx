import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Calendar, CheckCircle, XCircle, ShoppingBag, Users, DollarSign } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Label } from '../../components/ui/label';
import { Input } from '../../components/ui/input';
import { toast } from 'sonner';
import { bookings, Booking } from '../../../data/bookings';
import { productos, servicios } from '../../../data/business';
import { ventas, Venta } from '../../../data/sales';

export default function DashboardAdministradora() {
  const { user, effectiveRole } = useAuth();
  const navigate = useNavigate();
  const [todasReservas, setTodasReservas] = useState<Booking[]>(bookings);
  const [todasVentas, setTodasVentas] = useState<Venta[]>(ventas);
  const [dialogVenta, setDialogVenta] = useState(false);
  const [nuevaVenta, setNuevaVenta] = useState({
    productoId: '',
    cantidad: 1,
    clienteNombre: '',
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (effectiveRole !== 'administradora') {
      navigate(`/dashboard/${user.role}`);
    }
  }, [user, effectiveRole, navigate]);

  const reservasPendientes = todasReservas.filter(r => r.estado === 'pendiente');
  const reservasHoy = todasReservas.filter(r => {
    const hoy = new Date().toISOString().split('T')[0];
    return r.fecha === hoy && (r.estado === 'confirmada' || r.estado === 'pendiente');
  });

  const handleConfirmarReserva = (reservaId: string) => {
    setTodasReservas(prev =>
      prev.map(r => r.id === reservaId ? { ...r, estado: 'confirmada' as const } : r)
    );
    toast.success('Reserva confirmada exitosamente');
  };

  const handleCancelarReserva = (reservaId: string) => {
    setTodasReservas(prev =>
      prev.map(r => r.id === reservaId ? { ...r, estado: 'cancelada' as const } : r)
    );
    toast.success('Reserva cancelada');
  };

  const handleRegistrarVenta = () => {
    if (!nuevaVenta.productoId) {
      toast.error('Selecciona un producto');
      return;
    }

    const producto = productos.find(p => p.id === nuevaVenta.productoId);
    if (!producto) return;

    const venta: Venta = {
      id: `vnt_${Date.now()}`,
      productoId: producto.id,
      productoNombre: producto.nombre,
      cantidad: nuevaVenta.cantidad,
      precioUnitario: producto.precio,
      precioTotal: producto.precio * nuevaVenta.cantidad,
      clienteNombre: nuevaVenta.clienteNombre || undefined,
      fecha: new Date().toISOString().split('T')[0],
      hora: new Date().toTimeString().split(' ')[0].substring(0, 5),
      vendidoPor: user!.id,
      vendidoPorNombre: user!.nombre,
    };

    setTodasVentas(prev => [...prev, venta]);
    setDialogVenta(false);
    setNuevaVenta({ productoId: '', cantidad: 1, clienteNombre: '' });
    toast.success('Venta registrada exitosamente');
  };

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'pendiente':
        return <Badge className="bg-yellow-500">Pendiente</Badge>;
      case 'confirmada':
        return <Badge className="bg-blue-500">Confirmada</Badge>;
      case 'completada':
        return <Badge className="bg-green-500">Completada</Badge>;
      case 'cancelada':
        return <Badge className="bg-red-500">Cancelada</Badge>;
      default:
        return <Badge>{estado}</Badge>;
    }
  };

  const ingresosTotales = todasReservas
    .filter(r => r.estado === 'completada')
    .reduce((sum, r) => sum + r.precio, 0);

  const ventasTotales = todasVentas.reduce((sum, v) => sum + v.precioTotal, 0);

  if (!user) return null;

  return (
    <DashboardLayout title="Panel Administrativo">
      <div className="space-y-6">
        {/* Resumen */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Reservas Hoy</CardTitle>
              <Calendar className="size-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reservasHoy.length}</div>
              <p className="text-xs text-gray-500">Citas programadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Pendientes</CardTitle>
              <Users className="size-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reservasPendientes.length}</div>
              <p className="text-xs text-gray-500">Por confirmar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Ingresos Servicios</CardTitle>
              <DollarSign className="size-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Bs {ingresosTotales}</div>
              <p className="text-xs text-gray-500">Servicios completados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Ventas Productos</CardTitle>
              <ShoppingBag className="size-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Bs {ventasTotales}</div>
              <p className="text-xs text-gray-500">Total vendido</p>
            </CardContent>
          </Card>
        </div>

        {/* Reservas Pendientes */}
        {reservasPendientes.length > 0 && (
          <Card className="border-2 border-yellow-400">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="size-5" />
                Reservas Pendientes de Confirmación
              </CardTitle>
              <CardDescription>Confirma o cancela estas reservas</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {reservasPendientes.map(reserva => (
                  <Card key={reserva.id} className="border-l-4 border-l-yellow-500">
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1 flex-1">
                          <h4 className="font-bold">{reserva.servicioNombre}</h4>
                          <p className="text-sm text-gray-600">Cliente: {reserva.clienteNombre}</p>
                          <p className="text-sm text-gray-600">Barbero: {reserva.barberoNombre}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(reserva.fecha).toLocaleDateString('es-BO')} - {reserva.hora}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            className="bg-green-500 hover:bg-green-600"
                            onClick={() => handleConfirmarReserva(reserva.id)}
                          >
                            <CheckCircle className="mr-1 size-4" />
                            Confirmar
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-red-400 text-red-400 hover:bg-red-400 hover:text-white"
                            onClick={() => handleCancelarReserva(reserva.id)}
                          >
                            <XCircle className="mr-1 size-4" />
                            Cancelar
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tabs Principal */}
        <Tabs defaultValue="reservas">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="reservas">Gestión de Reservas</TabsTrigger>
            <TabsTrigger value="ventas">Ventas de Productos</TabsTrigger>
          </TabsList>

          <TabsContent value="reservas" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Todas las Reservas</CardTitle>
                <CardDescription>Vista completa del calendario de citas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todasReservas
                    .filter(r => {
                      const fechaReserva = new Date(r.fecha);
                      const hoy = new Date();
                      hoy.setHours(0, 0, 0, 0);
                      return fechaReserva >= hoy || r.estado === 'completada';
                    })
                    .sort((a, b) => {
                      const dateCompare = a.fecha.localeCompare(b.fecha);
                      if (dateCompare !== 0) return dateCompare;
                      return a.hora.localeCompare(b.hora);
                    })
                    .slice(0, 15)
                    .map(reserva => (
                      <div key={reserva.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold">{reserva.clienteNombre}</span>
                            {getEstadoBadge(reserva.estado)}
                          </div>
                          <p className="text-sm text-gray-600">{reserva.servicioNombre} - {reserva.barberoNombre}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(reserva.fecha).toLocaleDateString('es-BO')} - {reserva.hora}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-cyan-600">Bs {reserva.precio}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ventas" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Registro de Ventas</CardTitle>
                    <CardDescription>Gestiona las ventas de productos</CardDescription>
                  </div>
                  <Dialog open={dialogVenta} onOpenChange={setDialogVenta}>
                    <DialogTrigger asChild>
                      <Button className="bg-cyan-500 hover:bg-cyan-600 text-black">
                        <ShoppingBag className="mr-2 size-4" />
                        Nueva Venta
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Registrar Venta</DialogTitle>
                        <DialogDescription>
                          Registra la venta de un producto
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label>Producto</Label>
                          <Select value={nuevaVenta.productoId} onValueChange={(value) => setNuevaVenta({...nuevaVenta, productoId: value})}>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona un producto" />
                            </SelectTrigger>
                            <SelectContent>
                              {productos.filter(p => p.activo).map(producto => (
                                <SelectItem key={producto.id} value={producto.id}>
                                  {producto.nombre} - Bs {producto.precio} (Stock: {producto.stock})
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label>Cantidad</Label>
                          <Input
                            type="number"
                            min="1"
                            value={nuevaVenta.cantidad}
                            onChange={(e) => setNuevaVenta({...nuevaVenta, cantidad: parseInt(e.target.value) || 1})}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Cliente (Opcional)</Label>
                          <Input
                            placeholder="Nombre del cliente"
                            value={nuevaVenta.clienteNombre}
                            onChange={(e) => setNuevaVenta({...nuevaVenta, clienteNombre: e.target.value})}
                          />
                        </div>

                        {nuevaVenta.productoId && (
                          <div className="p-4 bg-cyan-50 rounded-lg">
                            <p className="font-semibold">Total: Bs {(productos.find(p => p.id === nuevaVenta.productoId)?.precio || 0) * nuevaVenta.cantidad}</p>
                          </div>
                        )}

                        <Button onClick={handleRegistrarVenta} className="w-full bg-cyan-500 hover:bg-cyan-600 text-black">
                          Registrar Venta
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {todasVentas
                    .sort((a, b) => {
                      const dateCompare = b.fecha.localeCompare(a.fecha);
                      if (dateCompare !== 0) return dateCompare;
                      return b.hora.localeCompare(a.hora);
                    })
                    .slice(0, 15)
                    .map(venta => (
                      <div key={venta.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                        <div className="flex-1">
                          <p className="font-semibold">{venta.productoNombre}</p>
                          <p className="text-sm text-gray-600">
                            Cantidad: {venta.cantidad} x Bs {venta.precioUnitario}
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(venta.fecha).toLocaleDateString('es-BO')} - {venta.hora}
                          </p>
                          {venta.clienteNombre && (
                            <p className="text-xs text-gray-500">Cliente: {venta.clienteNombre}</p>
                          )}
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-green-600">Bs {venta.precioTotal}</p>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
