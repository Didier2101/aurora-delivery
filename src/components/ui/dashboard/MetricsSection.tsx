// src/components/ui/dashboard/MetricsSection.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FaUtensils, FaShoppingCart, FaMoneyBillWave, FaChartLine, FaClock, FaUsers } from "react-icons/fa";

interface Metricas {
    totalRestaurantes: number;
    totalOrdenesHoy: number;
    totalIngresosHoy: number;
    crecimientoTotal: number;
    ordenesPendientes: number;
    clientesActivos: number;
}

interface MetricsSectionProps {
    metricas: Metricas;
}

export default function MetricsSection({ metricas }: MetricsSectionProps) {
    const metricCards = [
        {
            titulo: "Restaurantes",
            valor: metricas.totalRestaurantes,
            icono: <FaUtensils className="h-4 w-4" />,
            color: "blue" as const,
            description: "Total registrados"
        },
        {
            titulo: "Órdenes Hoy",
            valor: metricas.totalOrdenesHoy,
            icono: <FaShoppingCart className="h-4 w-4" />,
            color: "green" as const,
            description: "Pedidos del día"
        },
        {
            titulo: "Ingresos Hoy",
            valor: `$${metricas.totalIngresosHoy.toLocaleString()}`,
            icono: <FaMoneyBillWave className="h-4 w-4" />,
            color: "purple" as const,
            description: "Ingresos totales"
        },
        {
            titulo: "Crecimiento",
            valor: `${metricas.crecimientoTotal >= 0 ? '+' : ''}${metricas.crecimientoTotal}%`,
            icono: <FaChartLine className="h-4 w-4" />,
            color: metricas.crecimientoTotal >= 0 ? "green" : "red" as const,
            description: "vs mes anterior",
            trend: metricas.crecimientoTotal >= 0 ? "up" : "down" as const
        },
        {
            titulo: "Pendientes",
            valor: metricas.ordenesPendientes,
            icono: <FaClock className="h-4 w-4" />,
            color: "orange" as const,
            description: "Por procesar"
        },
        {
            titulo: "Clientes Activos",
            valor: metricas.clientesActivos,
            icono: <FaUsers className="h-4 w-4" />,
            color: "indigo" as const,
            description: "Este mes"
        }
    ];

    const colorVariants = {
        blue: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",
        green: "bg-green-500/10 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800",
        purple: "bg-purple-500/10 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800",
        orange: "bg-orange-500/10 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800",
        indigo: "bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800",
        red: "bg-red-500/10 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800"
    };

    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {metricCards.map((metric, index) => (
                <Card key={index} className="relative overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">
                            {metric.titulo}
                        </CardTitle>
                        <div className={`p-1.5 rounded-md ${colorVariants[metric.color as keyof typeof colorVariants]}`}>
                            {metric.icono}
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{metric.valor}</div>
                        <div className="flex items-center gap-1 mt-1">
                            <p className="text-xs text-muted-foreground">
                                {metric.description}
                            </p>
                            {metric.trend && (
                                <Badge
                                    variant={metric.trend === "up" ? "default" : "destructive"}
                                    className="h-4 text-xs"
                                >
                                    {metric.trend === "up" ? "↑" : "↓"}
                                </Badge>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}