"use client";

import ConfigSection from "@/src/components/ui/sections/ConfigSection";
import DashboardHeader from "@/src/components/ui/sections/DashboardHeader";
import { ThemeToggle } from "@/src/components/ui/ThemeToggle";
import { useState } from "react";
import {
    FaPalette,
    FaBell,
    FaShieldAlt,
    FaDatabase,
    FaLanguage,
    FaSave,
    FaUndo
} from "react-icons/fa";


export default function ConfiguracionSistema() {
    const [configuraciones, setConfiguraciones] = useState({
        // Apariencia
        tema: "system",
        densidad: "comfortable",
        // Notificaciones
        notificacionesEmail: true,
        notificacionesPush: true,
        notificacionesOrdenes: true,
        notificacionesReportes: false,
        // Seguridad
        autenticacionDosFactores: false,
        timeoutSesion: 30,
        // Datos
        autoBackup: true,
        retencionDatos: 365,
        // Idioma
        idioma: "es",
        formatoFecha: "dd/mm/yyyy",
        zonaHoraria: "America/Bogota"
    });

    const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

    const handleConfigChange = (key: string, value: any) => {
        setConfiguraciones(prev => ({
            ...prev,
            [key]: value
        }));
    };

    const guardarConfiguracion = () => {
        // Aquí iría la lógica para guardar en la base de datos
        localStorage.setItem('configuracion-sistema', JSON.stringify(configuraciones));
        setMostrarConfirmacion(true);
        setTimeout(() => setMostrarConfirmacion(false), 3000);
    };

    const restaurarPorDefecto = () => {
        setConfiguraciones({
            tema: "system",
            densidad: "comfortable",
            notificacionesEmail: true,
            notificacionesPush: true,
            notificacionesOrdenes: true,
            notificacionesReportes: false,
            autenticacionDosFactores: false,
            timeoutSesion: 30,
            autoBackup: true,
            retencionDatos: 365,
            idioma: "es",
            formatoFecha: "dd/mm/yyyy",
            zonaHoraria: "America/Bogota"
        });
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <DashboardHeader
                title="Configuración del Sistema ⚙️"
                subtitle="Personaliza la apariencia y comportamiento de tu panel de control"
                icon={FaPalette}
            />

            <div className="px-4">
                {/* Mensaje de confirmación */}
                {mostrarConfirmacion && (
                    <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-2xl p-4">
                        <div className="flex items-center gap-3">
                            <FaSave className="text-green-600 dark:text-green-400" />
                            <span className="text-green-800 dark:text-green-300 font-medium">
                                Configuración guardada exitosamente
                            </span>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Columna izquierda */}
                    <div className="space-y-8">
                        {/* Apariencia */}
                        <ConfigSection
                            titulo="Apariencia"
                            descripcion="Personaliza el look and feel de tu panel de control"
                            icono={FaPalette}
                        >
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-3">
                                        Tema de color
                                    </label>
                                    <ThemeToggle />
                                    <p className="text-sm text-gray-500 dark:text-zinc-500 mt-2">
                                        Elige entre modo claro, oscuro o seguir la configuración de tu sistema
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-3">
                                        Densidad de la interfaz
                                    </label>
                                    <div className="flex gap-3">
                                        {['compacto', 'comfortable', 'espaciado'].map((densidad) => (
                                            <button
                                                key={densidad}
                                                onClick={() => handleConfigChange('densidad', densidad)}
                                                className={`px-4 py-2 rounded-xl border transition ${configuraciones.densidad === densidad
                                                    ? 'bg-primary text-white border-primary'
                                                    : 'border-gray-300 dark:border-zinc-600 text-foreground hover:bg-gray-50 dark:hover:bg-zinc-800'
                                                    }`}
                                            >
                                                {densidad.charAt(0).toUpperCase() + densidad.slice(1)}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </ConfigSection>

                        {/* Idioma y Regional */}
                        <ConfigSection
                            titulo="Idioma y Regional"
                            descripcion="Configura el idioma, formato de fecha y zona horaria"
                            icono={FaLanguage}
                        >
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">
                                        Idioma
                                    </label>
                                    <select
                                        value={configuraciones.idioma}
                                        onChange={(e) => handleConfigChange('idioma', e.target.value)}
                                        className="w-full p-3 border border-gray-300 dark:border-zinc-600 rounded-xl bg-white dark:bg-zinc-800 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="es">Español</option>
                                        <option value="en">English</option>
                                        <option value="pt">Português</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">
                                        Formato de fecha
                                    </label>
                                    <select
                                        value={configuraciones.formatoFecha}
                                        onChange={(e) => handleConfigChange('formatoFecha', e.target.value)}
                                        className="w-full p-3 border border-gray-300 dark:border-zinc-600 rounded-xl bg-white dark:bg-zinc-800 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="dd/mm/yyyy">DD/MM/AAAA</option>
                                        <option value="mm/dd/yyyy">MM/DD/AAAA</option>
                                        <option value="yyyy-mm-dd">AAAA-MM-DD</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">
                                        Zona horaria
                                    </label>
                                    <select
                                        value={configuraciones.zonaHoraria}
                                        onChange={(e) => handleConfigChange('zonaHoraria', e.target.value)}
                                        className="w-full p-3 border border-gray-300 dark:border-zinc-600 rounded-xl bg-white dark:bg-zinc-800 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                    >
                                        <option value="America/Bogota">Bogotá (UTC-5)</option>
                                        <option value="America/Mexico_City">Ciudad de México (UTC-6)</option>
                                        <option value="America/Argentina/Buenos_Aires">Buenos Aires (UTC-3)</option>
                                        <option value="America/Lima">Lima (UTC-5)</option>
                                    </select>
                                </div>
                            </div>
                        </ConfigSection>
                    </div>

                    {/* Columna derecha */}
                    <div className="space-y-8">
                        {/* Notificaciones */}
                        <ConfigSection
                            titulo="Notificaciones"
                            descripcion="Controla cómo y cuándo recibir notificaciones"
                            icono={FaBell}
                        >
                            <div className="space-y-4">
                                {[
                                    { key: 'notificacionesEmail', label: 'Notificaciones por correo electrónico' },
                                    { key: 'notificacionesPush', label: 'Notificaciones push en el navegador' },
                                    { key: 'notificacionesOrdenes', label: 'Alertas de nuevas órdenes' },
                                    { key: 'notificacionesReportes', label: 'Reportes diarios automáticos' }
                                ].map((notif) => (
                                    <div key={notif.key} className="flex items-center justify-between">
                                        <span className="text-foreground font-medium">{notif.label}</span>
                                        <button
                                            onClick={() => handleConfigChange(notif.key, !configuraciones[notif.key as keyof typeof configuraciones])}
                                            className={`w-12 h-6 rounded-full transition ${configuraciones[notif.key as keyof typeof configuraciones]
                                                ? 'bg-primary'
                                                : 'bg-gray-300 dark:bg-zinc-600'
                                                }`}
                                        >
                                            <div className={`w-4 h-4 rounded-full bg-white transition transform ${configuraciones[notif.key as keyof typeof configuraciones]
                                                ? 'translate-x-7'
                                                : 'translate-x-1'
                                                }`} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </ConfigSection>

                        {/* Seguridad */}
                        <ConfigSection
                            titulo="Seguridad"
                            descripcion="Configuración de seguridad y privacidad de tu cuenta"
                            icono={FaShieldAlt}
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-foreground font-medium block">
                                            Autenticación de dos factores
                                        </span>
                                        <span className="text-sm text-gray-500 dark:text-zinc-500">
                                            Añade una capa extra de seguridad a tu cuenta
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => handleConfigChange('autenticacionDosFactores', !configuraciones.autenticacionDosFactores)}
                                        className={`w-12 h-6 rounded-full transition ${configuraciones.autenticacionDosFactores
                                            ? 'bg-primary'
                                            : 'bg-gray-300 dark:bg-zinc-600'
                                            }`}
                                    >
                                        <div className={`w-4 h-4 rounded-full bg-white transition transform ${configuraciones.autenticacionDosFactores
                                            ? 'translate-x-7'
                                            : 'translate-x-1'
                                            }`} />
                                    </button>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">
                                        Tiempo de espera de sesión (minutos)
                                    </label>
                                    <input
                                        type="number"
                                        value={configuraciones.timeoutSesion}
                                        onChange={(e) => handleConfigChange('timeoutSesion', parseInt(e.target.value))}
                                        className="w-full p-3 border border-gray-300 dark:border-zinc-600 rounded-xl bg-white dark:bg-zinc-800 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                        min="5"
                                        max="240"
                                    />
                                </div>
                            </div>
                        </ConfigSection>

                        {/* Datos y Backup */}
                        <ConfigSection
                            titulo="Datos y Backup"
                            descripcion="Gestiona tus datos y configuraciones de respaldo"
                            icono={FaDatabase}
                        >
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-foreground font-medium block">
                                            Backup automático
                                        </span>
                                        <span className="text-sm text-gray-500 dark:text-zinc-500">
                                            Respaldo diario automático de tus datos
                                        </span>
                                    </div>
                                    <button
                                        onClick={() => handleConfigChange('autoBackup', !configuraciones.autoBackup)}
                                        className={`w-12 h-6 rounded-full transition ${configuraciones.autoBackup
                                            ? 'bg-primary'
                                            : 'bg-gray-300 dark:bg-zinc-600'
                                            }`}
                                    >
                                        <div className={`w-4 h-4 rounded-full bg-white transition transform ${configuraciones.autoBackup
                                            ? 'translate-x-7'
                                            : 'translate-x-1'
                                            }`} />
                                    </button>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-foreground mb-2">
                                        Retención de datos (días)
                                    </label>
                                    <input
                                        type="number"
                                        value={configuraciones.retencionDatos}
                                        onChange={(e) => handleConfigChange('retencionDatos', parseInt(e.target.value))}
                                        className="w-full p-3 border border-gray-300 dark:border-zinc-600 rounded-xl bg-white dark:bg-zinc-800 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                                        min="30"
                                        max="730"
                                    />
                                </div>
                            </div>
                        </ConfigSection>
                    </div>
                </div>

                {/* Botones de acción */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-zinc-700">
                    <button
                        onClick={restaurarPorDefecto}
                        className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-zinc-600 text-foreground rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-800 transition"
                    >
                        <FaUndo />
                        Restaurar por defecto
                    </button>

                    <button
                        onClick={guardarConfiguracion}
                        className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-xl hover:bg-primary-700 transition"
                    >
                        <FaSave />
                        Guardar configuración
                    </button>
                </div>
            </div>
        </div>
    );
}