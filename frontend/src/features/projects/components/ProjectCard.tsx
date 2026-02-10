import { Link } from 'react-router-dom';
import { ProjectDto } from '@/shared/types/api.types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Badge } from '@/shared/components/ui/badge';
import { Button } from '@/shared/components/ui/button';
import { Calendar, DollarSign, User, Briefcase } from 'lucide-react';
import { formatCurrency, formatDate } from '@/shared/utils/formatters';

interface ProjectCardProps {
    project: ProjectDto;
}

const statusColors: Record<string, string> = {
    Publicado: 'bg-blue-100 text-blue-800',
    'En Proceso': 'bg-yellow-100 text-yellow-800',
    Completado: 'bg-green-100 text-green-800',
    Cancelado: 'bg-red-100 text-red-800',
};

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                        <CardDescription className="line-clamp-2 mt-1">
                            {project.description}
                        </CardDescription>
                    </div>
                    <Badge className={statusColors[project.projectStatus] || 'bg-gray-100'}>
                        {project.projectStatus}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="space-y-3">
                {/* Presupuesto */}
                <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="w-4 h-4 text-muted-foreground" />
                    <span className="font-semibold text-primary">
                        {formatCurrency(project.budget)}
                    </span>
                </div>

                {/* Fecha límite */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Fecha límite: {formatDate(project.deadlineDate)}</span>
                </div>

                {/* Freelancer asignado */}
                {project.assignedFreelancerName ? (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>Freelancer: {project.assignedFreelancerName}</span>
                    </div>
                ) : (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Briefcase className="w-4 h-4" />
                        <span>{project.applicationCount || 0} propuestas</span>
                    </div>
                )}

                {/* Habilidades */}
                {project.requiredSkills && project.requiredSkills.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                        {project.requiredSkills.slice(0, 3).map((skill) => (
                            <Badge key={skill.skillId} variant="outline" className="text-xs">
                                {skill.skillName}
                            </Badge>
                        ))}
                        {project.requiredSkills.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                                +{project.requiredSkills.length - 3}
                            </Badge>
                        )}
                    </div>
                )}
            </CardContent>

            <CardFooter>
                <Link to={`/client/projects/${project.projectId}`} className="w-full">
                    <Button variant="outline" className="w-full">
                        Ver Detalles
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}
