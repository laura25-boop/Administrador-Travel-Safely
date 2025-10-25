import React, { useState } from 'react';
import { Users, Route, Car, MapPin, UserPlus } from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('rutas');
  const [usuarios, setUsuarios] = useState([
    { id: 1, nombre: 'María González', email: 'maria@example.com', telefono: '3201234567', direccion: 'Calle 45 #12-34' },
    { id: 2, nombre: 'Carlos Ruiz', email: 'carlos@example.com', telefono: '3107654321', direccion: 'Carrera 68 #22-10' }
  ]);

  const [rutas, setRutas] = useState([
    { 
      id: 1, 
      conductor: 'Pedro Martínez', 
      placa: 'ABC-123', 
      capacidad: 4, 
      disponible: 2, 
      destino: '20 de Julio',
      pasajeros: ['Ana López', 'Juan Torres']
    },
    { 
      id: 2, 
      conductor: 'Laura Sánchez', 
      placa: 'XYZ-789', 
      capacidad: 6, 
      disponible: 4, 
      destino: 'Kennedy',
      pasajeros: ['Sofia Ramírez', 'Diego Castro']
    },
    { 
      id: 3, 
      conductor: 'Roberto Díaz', 
      placa: 'DEF-456', 
      capacidad: 5, 
      disponible: 0, 
      destino: '20 de Julio',
      pasajeros: ['Carmen Vega', 'Luis Moreno', 'Patricia Ortiz', 'Miguel Ángel', 'Rosa María']
    }
  ]);

  const [formUsuario, setFormUsuario] = useState({
    nombre: '',
    apellido: '',
    telefono: '',
    correo: '',
    direccion: '',
    contrasena: ''
  });

  const [formRuta, setFormRuta] = useState({
    conductor: '',
    placa: '',
    capacidad: '',
    destino: '20 de Julio'
  });

  const handleRegistrarUsuario = () => {
    if (!formUsuario.nombre || !formUsuario.apellido || !formUsuario.telefono || 
        !formUsuario.correo || !formUsuario.direccion || !formUsuario.contrasena) {
      alert('Por favor complete todos los campos');
      return;
    }
    
    const nuevoUsuario = {
      id: usuarios.length + 1,
      nombre: `${formUsuario.nombre} ${formUsuario.apellido}`,
      email: formUsuario.correo,
      telefono: formUsuario.telefono,
      direccion: formUsuario.direccion
    };
    setUsuarios([...usuarios, nuevoUsuario]);
    setFormUsuario({
      nombre: '',
      apellido: '',
      telefono: '',
      correo: '',
      direccion: '',
      contrasena: ''
    });
    alert('Usuario registrado exitosamente');
  };

  const handleAsignarRuta = () => {
    if (!formRuta.conductor || !formRuta.placa || !formRuta.capacidad) {
      alert('Por favor complete todos los campos');
      return;
    }
    
    const nuevaRuta = {
      id: rutas.length + 1,
      conductor: formRuta.conductor,
      placa: formRuta.placa,
      capacidad: parseInt(formRuta.capacidad),
      disponible: parseInt(formRuta.capacidad),
      destino: formRuta.destino,
      pasajeros: []
    };
    setRutas([...rutas, nuevaRuta]);
    setFormRuta({
      conductor: '',
      placa: '',
      capacidad: '',
      destino: '20 de Julio'
    });
    alert('Ruta asignada exitosamente');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-black text-white py-6 px-8 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="bg-white rounded-lg p-2">
            <div className="text-black font-bold text-2xl">MY</div>
          </div>
          <div>
            <h1 className="text-2xl font-bold">Panel de Administrador</h1>
            <p className="text-gray-300 text-sm">Travel Safely - Gestión Empresarial</p>
          </div>
        </div>
      </div>

      <div className="bg-white shadow-md">
        <div className="flex px-8">
          <button
            onClick={() => setActiveTab('rutas')}
            className={`flex items-center gap-2 px-6 py-4 font-semibold border-b-2 transition-colors ${
              activeTab === 'rutas'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            <Route size={20} />
            Rutas Disponibles
          </button>
          <button
            onClick={() => setActiveTab('asignar')}
            className={`flex items-center gap-2 px-6 py-4 font-semibold border-b-2 transition-colors ${
              activeTab === 'asignar'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            <Car size={20} />
            Asignar Ruta
          </button>
          <button
            onClick={() => setActiveTab('registrar')}
            className={`flex items-center gap-2 px-6 py-4 font-semibold border-b-2 transition-colors ${
              activeTab === 'registrar'
                ? 'border-black text-black'
                : 'border-transparent text-gray-500 hover:text-black'
            }`}
          >
            <UserPlus size={20} />
            Registrar Usuario
          </button>
        </div>
      </div>

      <div className="p-8">
        {activeTab === 'rutas' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Rutas Disponibles</h2>
              <div className="flex gap-4">
                <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200">
                  <span className="text-sm text-gray-600">Total Rutas: </span>
                  <span className="font-bold text-black">{rutas.length}</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rutas.map((ruta) => (
                <div key={ruta.id} className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-gray-200 hover:border-black transition-all">
                  <div className={`p-4 ${ruta.disponible > 0 ? 'bg-black' : 'bg-gray-600'}`}>
                    <div className="flex items-center justify-between text-white">
                      <div className="flex items-center gap-2">
                        <MapPin size={20} />
                        <span className="font-bold">{ruta.destino}</span>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        ruta.disponible > 0 ? 'bg-white text-black' : 'bg-gray-400 text-gray-700'
                      }`}>
                        {ruta.disponible > 0 ? 'Disponible' : 'Completo'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-5 space-y-3">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Users size={18} className="text-black" />
                      <span className="font-semibold">Conductor:</span>
                      <span>{ruta.conductor}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-gray-700">
                      <Car size={18} className="text-black" />
                      <span className="font-semibold">Placa:</span>
                      <span className="font-mono">{ruta.placa}</span>
                    </div>
                    
                    <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-black">{ruta.capacidad}</div>
                        <div className="text-xs text-gray-500">Capacidad</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-2xl font-bold ${ruta.disponible > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {ruta.disponible}
                        </div>
                        <div className="text-xs text-gray-500">Disponibles</div>
                      </div>
                    </div>

                    {ruta.pasajeros.length > 0 && (
                      <div className="pt-3 border-t border-gray-200">
                        <div className="text-sm font-semibold text-gray-700 mb-2">Pasajeros:</div>
                        <div className="space-y-1">
                          {ruta.pasajeros.map((pasajero, idx) => (
                            <div key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                              <div className="w-2 h-2 bg-black rounded-full"></div>
                              {pasajero}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'asignar' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-gray-200">
              <div className="text-center mb-8">
                <div className="inline-block bg-black text-white p-4 rounded-lg mb-4">
                  <Car size={40} />
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Asignar Nueva Ruta</h2>
                <p className="text-gray-500 mt-2">Complete la información del vehículo y conductor</p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre del Conductor*
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Juan Carlos"
                    value={formRuta.conductor}
                    onChange={(e) => setFormRuta({...formRuta, conductor: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Placa del Vehículo*
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. ABC-123"
                    value={formRuta.placa}
                    onChange={(e) => setFormRuta({...formRuta, placa: e.target.value.toUpperCase()})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Capacidad de Pasajeros*
                  </label>
                  <input
                    type="number"
                    placeholder="Ej. 4"
                    min="1"
                    max="20"
                    value={formRuta.capacidad}
                    onChange={(e) => setFormRuta({...formRuta, capacidad: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Destino*
                  </label>
                  <select
                    value={formRuta.destino}
                    onChange={(e) => setFormRuta({...formRuta, destino: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-black focus:outline-none"
                  >
                    <option value="20 de Julio">20 de Julio</option>
                    <option value="Kennedy">Kennedy</option>
                  </select>
                </div>

                <button
                  onClick={handleAsignarRuta}
                  className="w-full bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors mt-6"
                >
                  ASIGNAR RUTA
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'registrar' && (
          <div className="max-w-2xl mx-auto">
            <div className="bg-black rounded-lg shadow-lg p-8">
              <div className="text-center mb-8">
                <div className="inline-block bg-white rounded-lg p-3 mb-4">
                  <div className="text-black font-bold text-3xl">MY</div>
                </div>
                <h2 className="text-2xl font-bold text-white">Formulario de Registro</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Nombres*
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Juan Carlos"
                    value={formUsuario.nombre}
                    onChange={(e) => setFormUsuario({...formUsuario, nombre: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-600 rounded-lg bg-white focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Apellidos*
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Pérez García"
                    value={formUsuario.apellido}
                    onChange={(e) => setFormUsuario({...formUsuario, apellido: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-600 rounded-lg bg-white focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Teléfono*
                  </label>
                  <input
                    type="tel"
                    placeholder="Ej. 3124567890"
                    value={formUsuario.telefono}
                    onChange={(e) => setFormUsuario({...formUsuario, telefono: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-600 rounded-lg bg-white focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Correo*
                  </label>
                  <input
                    type="email"
                    placeholder="Ej. juan@example.com"
                    value={formUsuario.correo}
                    onChange={(e) => setFormUsuario({...formUsuario, correo: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-600 rounded-lg bg-white focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Dirección*
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Calle 45 #10-21"
                    value={formUsuario.direccion}
                    onChange={(e) => setFormUsuario({...formUsuario, direccion: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-600 rounded-lg bg-white focus:border-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-300 mb-2">
                    Contraseña*
                  </label>
                  <input
                    type="password"
                    placeholder="Mínimo 6 caracteres"
                    value={formUsuario.contrasena}
                    onChange={(e) => setFormUsuario({...formUsuario, contrasena: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-gray-600 rounded-lg bg-white focus:border-white focus:outline-none"
                  />
                </div>

                <button
                  onClick={handleRegistrarUsuario}
                  className="w-full bg-white text-black py-4 rounded-lg font-bold text-lg hover:bg-gray-200 transition-colors mt-6"
                >
                  REGISTRAR
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}