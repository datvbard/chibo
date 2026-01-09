'use client';

import { FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { reportTemplates, ReportTemplate } from '@/lib/templates';

interface TemplateSelectorProps {
  onSelect: (template: ReportTemplate) => void;
}

/**
 * Template selector for creating new reports
 */
export function TemplateSelector({ onSelect }: TemplateSelectorProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {reportTemplates.map((template) => (
        <Card
          key={template.id}
          className="cursor-pointer transition-shadow hover:shadow-md"
          onClick={() => onSelect(template)}
        >
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2 text-primary">
                <FileText className="h-5 w-5" />
              </div>
              <CardTitle className="text-base">{template.name}</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription className="line-clamp-2">
              {template.sections.map((s) => s.title).join(' • ')}
            </CardDescription>
            <Button variant="outline" size="sm" className="mt-4 w-full">
              Chọn mẫu này
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
