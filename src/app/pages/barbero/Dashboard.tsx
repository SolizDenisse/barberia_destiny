import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Calendar, Clock, CheckCircle, DollarSign, Users } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { toast } from 'sonner';
import { bookings, Booking } from '../../../data/bookings';
import { barberos } from '../../../data/business';

export default function DashboardBarbero() {
  const { user, effectiveRole } = useAuth();
  const navigate = useNavigate();
  const [misCitas, setMisCitas] = useState<Booking[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (effectiveRole !== 'barbero') {
      navigate(`/dashboard/${user.role}`);
    }
  }, [user, effectiveRole, navigate]);

  useEffect(() => {
    if (user) {
      const barbero = barberos.find(b => b.userId === user.id);
      if (barbero) {
        const citasBarbero = bookings.filter(b => b.barberoId === barbero.id);
        setMisCitas(citasBarbero);
      }
    }
  }, [user]);

  const hoy = new Date().toISOString().split('T')[0];
  const citasHoy = misCitas.filter(c => c.fecha === hoy && (c.estado === 'confirmada' || c.estado === 'pendiente'));
  const citasCompletadas = misCitas.filter(c => c.estado === 'completada');
  const ingresosTotales = citasCompletadas.reduce((sum, c) => sum + c.precio, 0);

  const handleCompletarCita = (citaId: string) => {
    setMisCitas(prev => 
      prev.map(c => c.id === citaId ? { ...c, estado: 'completada' as const } : c)
    );
    toast.success('Cita marcada como completada');
  };

  const getEstadoBadge = (estado: string) => {
    switch (estado) {
      case 'pendiente':
        return <Badge className="bg-yellow-500">Pendiente</Badge>;
      case 'confirmada':
        return <Badge className="bg-blue-500">Confirmada</Badge>;
      case 'completada':
        return <Badge className="bg-green-500">Completada</Badge>;
      default:
        return <Badge>{estado}</Badge>;
    }
  };

  if (!user) return null;

  return (
    <DashboardLayout title="Mi Agenda - Barbero">
      <div className="space-y-6">
        {/* Resumen */}
        <div className="grid md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Citas Hoy</CardTitle>
              <Calendar className="size-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{citasHoy.length}</div>
              <p className="text-xs text-gray-500">Agenda del día</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Servicios Realizados</CardTitle>
              <CheckCircle className="size-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{citasCompletadas.length}</div>
              <p className="text-xs text-gray-500">Total completados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Ingresos Generados</CardTitle>
              <DollarSign className="size-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Bs {ingresosTotales}</div>
              <p className="text-xs text-gray-500">Total acumulado</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Clientes Atendidos</CardTitle>
              <Users className="size-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {new Set(citasCompletadas.map(c => c.clienteId)).size}
              </div>
              <p className="text-xs text-gray-500">Clientes únicos</p>
            </CardContent>
          </Card>
        </div>

        {/* Agenda de Hoy */}
        <Card>
          <CardHeader>
            <CardTitle>Agenda de Hoy</CardTitle>
            <CardDescription>
              {new Date().toLocaleDateString('es-BO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {citasHoy.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No tienes citas programadas para hoy</p>
            ) : (
              <div className="space-y-4">
                {citasHoy.sort((a, b) => a.hora.localeCompare(b.hora)).map(cita => (
                  <Card key={cita.id} className="border-l-4 border-l-cyan-500">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-bold text-cyan-600">{cita.hora}</span>
                            {getEstadoBadge(cita.estado)}
                          </div>
                          <h4 className="font-bold text-lg">{cita.servicioNombre}</h4>
                          <div className="text-sm text-gray-600 space-y-1">
                            <p>Cliente: <span className="font-semibold">{cita.clienteNombre}</span></p>
                            <div className="flex items-center gap-2">
                              <Clock className="size-4" />
                              <span>Duración: {cita.duracion} minutos</span>
                            </div>
                            <p className="text-cyan-600 font-semibold">Precio: Bs {cita.precio}</p>
                          </div>
                        </div>
                        {cita.estado === 'confirmada' && (
                          <Button
                            size="sm"
                            className="bg-green-500 hover:bg-green-600"
                            onClick={() => handleCompletarCita(cita.id)}
                          >
                            <CheckCircle className="mr-2 size-4" />
                            Completar
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Historial Reciente */}
        <Card>
          <CardHeader>
            <CardTitle>Servicios Completados Recientes</CardTitle>
            <CardDescription>Últimos 10 servicios realizados</CardDescription>
          </CardHeader>
          <CardContent>
            {citasCompletadas.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No hay servicios completados aún</p>
            ) : (
              <div className="space-y-3">
                {citasCompletadas
                  .sort((a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime())
                  .slice(0, 10)
                  .map(cita => (
                    <div key={cita.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                      <div>
                        <p className="font-semibold">{cita.clienteNombre}</p>
                        <p className="text-sm text-gray-600">{cita.servicioNombre}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(cita.fecha).toLocaleDateString('es-BO')} - {cita.hora}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-cyan-600">Bs {cita.precio}</p>
                        <Badge className="bg-green-500">Completado</Badge>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
