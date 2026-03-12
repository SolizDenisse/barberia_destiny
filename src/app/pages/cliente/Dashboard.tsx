import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Calendar, Clock, User, Scissors, X, Plus, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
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
import { bookings, Booking, horariosBloquedos } from '../../../data/bookings';
import { barberos, servicios } from '../../../data/business';

export default function DashboardCliente() {
  const { user, effectiveRole } = useAuth();
  const navigate = useNavigate();

  // Verificar autenticación y rol
  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    if (effectiveRole !== 'cliente') {
      navigate(`/dashboard/${user.role}`);
    }
  }, [user, effectiveRole, navigate]);

  // Estado de las reservas del cliente
  const [misReservas, setMisReservas] = useState<Booking[]>([]);

  // Estado del formulario de nueva reserva
  const [nuevaReserva, setNuevaReserva] = useState({
    barberoId: '',
    servicioId: '',
    fecha: '',
    hora: '',
  });

  const [dialogAbierto, setDialogAbierto] = useState(false);

  useEffect(() => {
    if (user) {
      // Filtrar reservas del cliente actual
      const reservasCliente = bookings.filter(b => b.clienteId === user.id);
      setMisReservas(reservasCliente);
    }
  }, [user]);

  const reservasFuturas = misReservas.filter(r => {
    const fechaReserva = new Date(r.fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    return fechaReserva >= hoy && (r.estado === 'pendiente' || r.estado === 'confirmada');
  });

  const reservasCompletadas = misReservas.filter(r => r.estado === 'completada');
  const reservasCanceladas = misReservas.filter(r => r.estado === 'cancelada');

  const handleCancelarReserva = (reservaId: string) => {
    // En producción, esto haría una petición al backend
    toast.success('Reserva cancelada exitosamente');
    // Actualizar localmente
    setMisReservas(prev => 
      prev.map(r => r.id === reservaId ? { ...r, estado: 'cancelada' as const } : r)
    );
  };

  const handleCrearReserva = () => {
    if (!nuevaReserva.barberoId || !nuevaReserva.servicioId || !nuevaReserva.fecha || !nuevaReserva.hora) {
      toast.error('Por favor completa todos los campos');
      return;
    }

    const barbero = barberos.find(b => b.id === nuevaReserva.barberoId);
    const servicio = servicios.find(s => s.id === nuevaReserva.servicioId);

    if (!barbero || !servicio) {
      toast.error('Error al crear la reserva');
      return;
    }

    // Verificar disponibilidad del barbero
    const disponibilidad = verificarDisponibilidadBarbero(nuevaReserva.barberoId, nuevaReserva.fecha, nuevaReserva.hora);
    if (!disponibilidad.disponible) {
      toast.error(`No disponible: ${disponibilidad.motivo}`);
      return;
    }

    const nuevaReservaCompleta: Booking = {
      id: `bkg_${Date.now()}`,
      clienteId: user!.id,
      clienteNombre: user!.nombre,
      barberoId: barbero.id,
      barberoNombre: barbero.nombre,
      servicioId: servicio.id,
      servicioNombre: servicio.nombre,
      fecha: nuevaReserva.fecha,
      hora: nuevaReserva.hora,
      duracion: servicio.duracion,
      precio: servicio.precio,
      estado: 'pendiente',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setMisReservas(prev => [...prev, nuevaReservaCompleta]);
    setDialogAbierto(false);
    setNuevaReserva({ barberoId: '', servicioId: '', fecha: '', hora: '' });
    toast.success('¡Reserva creada exitosamente! Espera la confirmación.');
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

  // Función para verificar disponibilidad del barbero
  const verificarDisponibilidadBarbero = (barberoId: string, fecha: string, hora: string): { disponible: boolean; motivo?: string } => {
    if (!fecha || !hora) return { disponible: true };

    const fechaObj = new Date(fecha);
    const diaSemana = fechaObj.getDay();
    
    const barbero = barberos.find(b => b.id === barberoId);
    if (!barbero) return { disponible: false, motivo: 'Barbero no encontrado' };

    // Verificar si trabaja ese día
    if (!barbero.diasTrabajo.includes(diaSemana)) {
      const dias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
      return { disponible: false, motivo: `No trabaja los ${dias[diaSemana]}s` };
    }

    // Verificar horario de trabajo
    const [horaNum, minNum] = hora.split(':').map(Number);
    const horaMinutos = horaNum * 60 + minNum;
    const [horaInicioNum, minInicioNum] = barbero.horarioInicio.split(':').map(Number);
    const horaInicioMinutos = horaInicioNum * 60 + minInicioNum;
    const [horaFinNum, minFinNum] = barbero.horarioFin.split(':').map(Number);
    const horaFinMinutos = horaFinNum * 60 + minFinNum;

    if (horaMinutos < horaInicioMinutos || horaMinutos >= horaFinMinutos) {
      return { disponible: false, motivo: `Fuera de horario (${barbero.horarioInicio} - ${barbero.horarioFin})` };
    }

    // Verificar horarios bloqueados
    const bloqueado = horariosBloquedos.find(bloqueo => 
      bloqueo.barberoId === barberoId && 
      bloqueo.fecha === fecha
    );

    if (bloqueado) {
      const [horaIniBlqNum, minIniBlqNum] = bloqueado.horaInicio.split(':').map(Number);
      const horaInicioBloqueoMin = horaIniBlqNum * 60 + minIniBlqNum;
      const [horaFinBlqNum, minFinBlqNum] = bloqueado.horaFin.split(':').map(Number);
      const horaFinBloqueoMin = horaFinBlqNum * 60 + minFinBlqNum;

      if (horaMinutos >= horaInicioBloqueoMin && horaMinutos < horaFinBloqueoMin) {
        return { disponible: false, motivo: bloqueado.motivo };
      }
    }

    // Verificar citas confirmadas
    const citaConfirmada = bookings.find(cita => 
      cita.barberoId === barberoId &&
      cita.fecha === fecha &&
      cita.hora === hora &&
      (cita.estado === 'confirmada' || cita.estado === 'pendiente')
    );

    if (citaConfirmada) {
      return { disponible: false, motivo: 'Ocupado con otra cita' };
    }

    return { disponible: true };
  };

  // Generar horarios disponibles
  const horariosDisponibles = [];
  for (let hora = 9; hora <= 19; hora++) {
    for (let minuto = 0; minuto < 60; minuto += 30) {
      const horaStr = `${hora.toString().padStart(2, '0')}:${minuto.toString().padStart(2, '0')}`;
      horariosDisponibles.push(horaStr);
    }
  }

  if (!user) {
    return null;
  }

  return (
    <DashboardLayout title="Mi Dashboard">
      <div className="space-y-6">
        {/* Resumen */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Próximas Citas</CardTitle>
              <Calendar className="size-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reservasFuturas.length}</div>
              <p className="text-xs text-gray-500">Citas agendadas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Servicios Realizados</CardTitle>
              <CheckCircle className="size-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reservasCompletadas.length}</div>
              <p className="text-xs text-gray-500">Cortes completados</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Gastado</CardTitle>
              <Scissors className="size-4 text-cyan-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                Bs {reservasCompletadas.reduce((sum, r) => sum + r.precio, 0)}
              </div>
              <p className="text-xs text-gray-500">En servicios</p>
            </CardContent>
          </Card>
        </div>

        {/* Acción Rápida */}
        <Card className="border-2 border-cyan-400">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold mb-1">¿Listo para tu próximo corte?</h3>
                <p className="text-gray-600">Agenda tu cita con nuestros barberos profesionales</p>
              </div>
              <Dialog open={dialogAbierto} onOpenChange={setDialogAbierto}>
                <DialogTrigger asChild>
                  <Button className="bg-cyan-500 hover:bg-cyan-600 text-black">
                    <Plus className="mr-2 size-4" />
                    Nueva Reserva
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Nueva Reserva</DialogTitle>
                    <DialogDescription>
                      Elige tu barbero, servicio, fecha y hora preferida
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Barbero</Label>
                      <Select value={nuevaReserva.barberoId} onValueChange={(value) => setNuevaReserva({...nuevaReserva, barberoId: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un barbero" />
                        </SelectTrigger>
                        <SelectContent>
                          {barberos.filter(b => b.activo).map(barbero => (
                            <SelectItem key={barbero.id} value={barbero.id}>
                              {barbero.nombre} - {barbero.especialidad}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Servicio</Label>
                      <Select value={nuevaReserva.servicioId} onValueChange={(value) => setNuevaReserva({...nuevaReserva, servicioId: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona un servicio" />
                        </SelectTrigger>
                        <SelectContent>
                          {servicios.filter(s => s.activo).map(servicio => (
                            <SelectItem key={servicio.id} value={servicio.id}>
                              {servicio.nombre} - Bs {servicio.precio} ({servicio.duracion} min)
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Fecha</Label>
                      <Input
                        type="date"
                        min={new Date().toISOString().split('T')[0]}
                        value={nuevaReserva.fecha}
                        onChange={(e) => setNuevaReserva({...nuevaReserva, fecha: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Hora</Label>
                      <Select value={nuevaReserva.hora} onValueChange={(value) => setNuevaReserva({...nuevaReserva, hora: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecciona una hora" />
                        </SelectTrigger>
                        <SelectContent>
                          {horariosDisponibles.map(hora => {
                            const disponibilidad = verificarDisponibilidadBarbero(nuevaReserva.barberoId, nuevaReserva.fecha, hora);
                            return (
                              <SelectItem key={hora} value={hora} disabled={!disponibilidad.disponible}>
                                <div className="flex items-center justify-between gap-2">
                                  <span>{hora}</span>
                                  {!disponibilidad.disponible && (
                                    <span className="text-xs text-red-500">({disponibilidad.motivo})</span>
                                  )}
                                </div>
                              </SelectItem>
                            );
                          })}
                        </SelectContent>
                      </Select>
                      {nuevaReserva.barberoId && nuevaReserva.fecha && (
                        <div className="mt-2 p-3 bg-cyan-50 rounded border border-cyan-200">
                          <p className="text-xs text-cyan-800 font-semibold flex items-center gap-1">
                            <AlertCircle className="size-3" />
                            Info de disponibilidad
                          </p>
                          <p className="text-xs text-gray-600 mt-1">
                            Los horarios marcados muestran: Días libres, Permisos, Descansos o Citas confirmadas
                          </p>
                        </div>
                      )}
                    </div>

                    <Button onClick={handleCrearReserva} className="w-full bg-cyan-500 hover:bg-cyan-600 text-black">
                      Confirmar Reserva
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        {/* Mis Reservas */}
        <Card>
          <CardHeader>
            <CardTitle>Mis Reservas</CardTitle>
            <CardDescription>Gestiona tus citas pasadas y futuras</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="futuras">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="futuras">Próximas ({reservasFuturas.length})</TabsTrigger>
                <TabsTrigger value="completadas">Completadas ({reservasCompletadas.length})</TabsTrigger>
                <TabsTrigger value="canceladas">Canceladas ({reservasCanceladas.length})</TabsTrigger>
              </TabsList>

              <TabsContent value="futuras" className="space-y-4 mt-4">
                {reservasFuturas.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No tienes reservas próximas</p>
                ) : (
                  reservasFuturas.map(reserva => (
                    <Card key={reserva.id} className="border-l-4 border-l-cyan-500">
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-lg">{reserva.servicioNombre}</h4>
                              {getEstadoBadge(reserva.estado)}
                            </div>
                            <div className="space-y-1 text-sm text-gray-600">
                              <div className="flex items-center gap-2">
                                <User className="size-4" />
                                <span>Barbero: {reserva.barberoNombre}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Calendar className="size-4" />
                                <span>{new Date(reserva.fecha).toLocaleDateString('es-BO', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Clock className="size-4" />
                                <span>{reserva.hora} ({reserva.duracion} min)</span>
                              </div>
                              <div className="font-semibold text-cyan-600">
                                Precio: Bs {reserva.precio}
                              </div>
                            </div>
                          </div>
                          {reserva.estado !== 'cancelada' && (
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-red-400 text-red-400 hover:bg-red-400 hover:text-white"
                              onClick={() => handleCancelarReserva(reserva.id)}
                            >
                              <X className="size-4 mr-1" />
                              Cancelar
                            </Button>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              <TabsContent value="completadas" className="space-y-4 mt-4">
                {reservasCompletadas.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No tienes servicios completados</p>
                ) : (
                  reservasCompletadas.map(reserva => (
                    <Card key={reserva.id} className="border-l-4 border-l-green-500">
                      <CardContent className="pt-6">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-lg">{reserva.servicioNombre}</h4>
                            {getEstadoBadge(reserva.estado)}
                          </div>
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <User className="size-4" />
                              <span>Barbero: {reserva.barberoNombre}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="size-4" />
                              <span>{new Date(reserva.fecha).toLocaleDateString('es-BO')}</span>
                            </div>
                            <div className="font-semibold text-green-600">
                              Pagado: Bs {reserva.precio}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              <TabsContent value="canceladas" className="space-y-4 mt-4">
                {reservasCanceladas.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">No tienes reservas canceladas</p>
                ) : (
                  reservasCanceladas.map(reserva => (
                    <Card key={reserva.id} className="border-l-4 border-l-red-500 opacity-60">
                      <CardContent className="pt-6">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-lg">{reserva.servicioNombre}</h4>
                            {getEstadoBadge(reserva.estado)}
                          </div>
                          <div className="space-y-1 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Calendar className="size-4" />
                              <span>{new Date(reserva.fecha).toLocaleDateString('es-BO')}</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}